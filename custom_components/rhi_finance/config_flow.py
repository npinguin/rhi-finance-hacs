"""Native setup and scoped live configuration; no second persistence writer."""
import json
from datetime import date
from uuid import uuid4
import probatio as vol
import yaml
from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.config_entries import ConfigEntryState
from homeassistant.helpers.selector import TextSelector, TextSelectorConfig
from .frontend import OPTION
from . import DOMAIN
from .ha_runtime import _json
from .ledger import counter_configuration
from .model import finance_condition


class _StrictYamlLoader(yaml.SafeLoader):
    """Reuse the existing Multimedia duplicate-key and safe-loader pattern."""
    def construct_mapping(self, node, deep=False):
        result = {}
        for key_node, value_node in node.value:
            key = self.construct_object(key_node, deep=deep)
            if not isinstance(key, str) or key in result:
                raise ValueError("Duplicate or non-string YAML key")
            result[key] = self.construct_object(value_node, deep=deep)
        return result


_StrictYamlLoader.add_constructor("tag:yaml.org,2002:float",lambda loader,node:loader.construct_scalar(node))
_StrictYamlLoader.add_constructor("tag:yaml.org,2002:timestamp",lambda loader,node:loader.construct_scalar(node))


def _yaml_document(document):
    if not isinstance(document,str) or not 0<len(document.encode("utf-8"))<=32768:
        raise ValueError("Select a nonempty YAML document of at most 32 kB")
    try:
        # No aliases/anchors: one small explicit object, not a graph.
        if any(isinstance(token,(yaml.tokens.AliasToken,yaml.tokens.AnchorToken))
               for token in yaml.scan(document)):
            raise ValueError("YAML aliases and anchors are not supported")
        payload=yaml.load(document,Loader=_StrictYamlLoader)
    except (yaml.YAMLError,RecursionError) as exc:
        raise ValueError("Invalid YAML document") from exc
    if not isinstance(payload,dict) or len(payload)!=1:
        raise ValueError("Select exactly one configuration object")
    return payload


TARIFF_FIELDS={"tariff_id","site","currency","carrier","unit","role","rate","quality",
               "start_date","end_date","owner","asset_id","purchase","replace_tariff_id",
               "billing_unit","billing_units_per_unit"}
PRICE_SCOPE=("site_id","currency","carrier","unit","role")
SUPPLIER_SCOPE=("site_id","currency","carrier","basis")
OUTPUT_SCOPE=(*PRICE_SCOPE,"owner","asset_id")
SOURCE_OBJECTS={
    "tariff_provider":("tariff_sources",PRICE_SCOPE,"set_tariff_provider","selected","tariff_provider_revision"),
    "supplier_provider":("supplier_sources",SUPPLIER_SCOPE,"set_supplier_provider","selected","tariff_provider_revision"),
    "tariff_output":("tariff_outputs",OUTPUT_SCOPE,"set_tariff_output","enabled","tariff_output_revision"),
}
METHODS={"reporting":"configure_reporting","recurring":"configure_recurring","tariff":"register_tariff",
         "counter":"set_counter","allocation":"configure_allocation","condition":"configure_condition",
         "stock_minimum":"configure_minimum",**{kind:spec[2] for kind,spec in SOURCE_OBJECTS.items()}}
COUNTER_FIELDS={"registry_id","site","currency","carrier","unit","role","enabled","owner","asset_id",
                "validity_registry_id","validity_state","replaces_registry_id"}
ALLOCATION_FIELDS={"group_id","title","site_id","currency","owner","carrier","unit","kind",
                   "confirmed_disjoint","members","start_date","end_date","start_at","end_at"}
MINIMUM_SCOPE=("site","stock","owner","asset_id","asset_ids")


def _counter_input(row):
    return {k:v for k,v in row.items() if k in COUNTER_FIELDS}


def _minimum_scope(request):
    return {k:v for k,v in request.items() if k in MINIMUM_SCOPE}


def _allocation_identity(row):
    return row["site_id"],row["group_id"]


def _tariff_input(row):
    result={k:row[k] for k in TARIFF_FIELDS if k in row}
    result["site"]=row["site_id"]
    if row.get("replaces_tariff_id"):
        result["replace_tariff_id"]=row["replaces_tariff_id"]
    if row.get("conversion"):
        conversion=row["conversion"]
        result.update(rate=conversion["billing_rate"],billing_unit=conversion["billing_unit"],
                      billing_units_per_unit=conversion["billing_units_per_unit"])
    elif row.get("provenance","").startswith("purchase:"):
        result.update(rate="",purchase=json.loads(row["provenance"].removeprefix("purchase:")))
    return _json(result)


def _object_scope(kind,request):
    if kind in SOURCE_OBJECTS:
        fields=SOURCE_OBJECTS[kind][1]
        return tuple(request.get(key) for key in fields)+(
            (request.get("registry_id"),) if kind!="tariff_output" else ())
    raise ValueError("Unsupported object scope")


async def _current_configuration(runtime,kind,request):
    options=runtime.entry.options
    if kind=="reporting":
        return runtime.reporting_snapshot()
    if kind=="recurring":
        return next((dict(p) for p in options.get("recurring_costs",[])
                     if p["plan_id"]==request["plan"]["plan_id"]),None)
    if kind=="tariff":
        ids=[request["tariff_id"]]+([request["replace_tariff_id"]] if request.get("replace_tariff_id") else [])
        return _json([row for identifier in ids for row in options.get("manual_tariffs",[])
                      if row["site_id"]==request["site"] and row["tariff_id"]==identifier])
    if kind in SOURCE_OBJECTS:
        key=SOURCE_OBJECTS[kind][0]
        return next((dict(row) for row in options.get(key,[])
                     if _object_scope(kind,row)==_object_scope(kind,request)),None)
    if kind=="counter":
        snapshot=await runtime.invoke("counter_sources")
        return counter_configuration(snapshot,{request["registry_id"],request.get("replaces_registry_id")})
    if kind=="allocation":
        return next((row for row in options.get("allocation_groups",[])
                     if _allocation_identity(row)==_allocation_identity(request["group"])),None)
    if kind=="condition":
        rows=await runtime.invoke("finance_conditions")
        return next((row["config"] for row in rows if row["config"]["condition_id"]==request["config"]["condition_id"]),None)
    if kind=="stock_minimum":
        return _json(await runtime.invoke("stock_minimum_configuration",**_minimum_scope(request)))
    raise ValueError("Unsupported configuration object")


async def _configuration_request(runtime,document):
    kind,patch=next(iter(document.items()))
    if not isinstance(patch,dict) or not patch:
        raise ValueError("Select a nonempty configuration object")
    options=runtime.entry.options
    if kind=="reporting":
        if set(patch)-{"site","currency"}:
            raise ValueError("Unsupported reporting field")
        return kind,{**runtime.reporting_snapshot(),**patch}
    if kind=="recurring":
        fields={"plan_id","site","currency","owner","asset_id","title","frequency",
                "start_date","end_date","amount","enabled","carrier","contract_id","component"}
        if set(patch)-fields or not isinstance(patch.get("plan_id"),str) or not patch["plan_id"]:
            raise ValueError("Select one recurring plan and supported fields")
        prior=next((p for p in options.get("recurring_costs",[]) if p["plan_id"]==patch["plan_id"]),{})
        return kind,{"plan":{**prior,**patch},"expected_revision":options.get("recurring_revision",0)}
    if kind=="tariff":
        if set(patch)-TARIFF_FIELDS or not all(isinstance(patch.get(k),str) and patch[k] for k in ("site","tariff_id")):
            raise ValueError("Select one tariff by site and tariff ID")
        prior=next((p for p in options.get("manual_tariffs",[])
                    if p["site_id"]==patch["site"] and p["tariff_id"]==patch["tariff_id"]),None)
        values={**(_tariff_input(prior) if prior else {}),**patch}
        for field in ("rate","billing_units_per_unit"):
            if field in values:
                if type(values[field]) not in (str,int):
                    raise ValueError("Use an exact decimal value")
                values[field]=str(values[field])
        return kind,{**values,"expected_revision":len(options.get("manual_tariffs",[]))}
    if kind in SOURCE_OBJECTS:
        collection,scope,method,flag,revision=SOURCE_OBJECTS[kind]
        identity=set(scope)-{"owner","asset_id"}
        if kind!="tariff_output":
            identity.add("registry_id")
        if (set(patch)-(identity|set(scope)|{flag}) or
                not all(isinstance(patch.get(k),str) and patch[k] for k in identity) or
                type(patch.get(flag)) is not bool):
            raise ValueError("Select an exact source scope and explicit action")
        return kind,{**patch,"expected_revision":options.get(revision,0)}
    if kind=="counter":
        if set(patch)-COUNTER_FIELDS or not isinstance(patch.get("registry_id"),str) or not patch["registry_id"]:
            raise ValueError("Select an exact meter registry identity")
        snapshot=await runtime.invoke("counter_sources")
        rows={r["registry_id"]:r for r in snapshot["sources"]}
        previous=rows.get(patch.get("replaces_registry_id",patch["registry_id"]),{})
        values={**_counter_input(previous),**patch}
        if patch.get("replaces_registry_id") and values.get("owner")=="ha_native" and "asset_id" not in patch:
            values["asset_id"]=patch["registry_id"]
        return kind,{**values,"expected_revision":snapshot["revision"]}
    if kind=="allocation":
        if set(patch)-ALLOCATION_FIELDS or not all(isinstance(patch.get(k),str) and patch[k] for k in ("site_id","group_id")):
            raise ValueError("Select an exact allocation group")
        prior=next((row for row in options.get("allocation_groups",[])
                    if _allocation_identity(row)==_allocation_identity(patch)),{})
        values={**prior,**patch}
        if "start_date" in patch or "end_date" in patch:
            if not {"start_date","end_date"}<=set(patch) or {"start_at","end_at"}&set(patch):
                raise ValueError("Select one complete date or instant range")
            values.pop("start_at",None);values.pop("end_at",None)
        if not isinstance(values.get("members"),list) or any(
                not isinstance(row,dict) or set(row)!={"asset_id","source_id"} for row in values["members"]):
            raise ValueError("Select exact allocation members")
        return kind,{"group":values,"expected_revision":len(options.get("allocation_groups",[]))}
    if kind=="condition":
        if not isinstance(patch.get("condition_id"),str) or not patch["condition_id"]:
            raise ValueError("Select one condition identity")
        rows=await runtime.invoke("finance_conditions")
        prior=next((row for row in rows if row["config"]["condition_id"]==patch["condition_id"]),None)
        values={**(prior["config"] if prior else {}),**patch}
        parsed=finance_condition(values)
        if set(values)-set(parsed):
            raise ValueError("Unsupported condition fields")
        return kind,{"config":parsed,"expected_revision":prior["revision"] if prior else 0}
    if kind=="stock_minimum":
        if set(patch)-(set(MINIMUM_SCOPE)|{"minimum"}) or "minimum" not in patch or not all(
                isinstance(patch.get(k),str) and patch[k] for k in ("site","stock")):
            raise ValueError("Select an exact stock and explicit threshold")
        prior=await runtime.invoke("stock_minimum_configuration",**_minimum_scope(patch))
        minimum=patch["minimum"]
        if minimum is not None and type(minimum) not in (str,int):
            raise ValueError("Use an exact decimal string or null to clear the minimum")
        return kind,{**_minimum_scope(patch),"minimum":"" if minimum is None else str(minimum),
                     "expected_minimum":"" if prior is None else str(prior)}
    raise ValueError("Unsupported configuration object")


async def _exports(runtime):
    options=runtime.entry.options
    yield "reporting","Reporting scope",{"reporting":runtime.reporting_snapshot()}
    for plan in options.get("recurring_costs",[]):
        yield "recurring:"+plan["plan_id"],plan["title"],{"recurring":dict(plan)}
    for row in options.get("manual_tariffs",[]):
        yield json.dumps(["tariff",row["site_id"],row["tariff_id"]]),row["carrier"]+" · "+row["tariff_id"],{"tariff":_tariff_input(row)}
    for kind,(collection,scope,method,flag,revision) in SOURCE_OBJECTS.items():
        for row in options.get(collection,[]):
            value={**row,flag:row.get(flag,True)}
            yield json.dumps([kind,*_object_scope(kind,row)]),kind+" · "+row["carrier"]+" · "+row.get("registry_id",row["role"] if "role" in row else row["basis"]),{kind:value}
    snapshot=await runtime.invoke("counter_sources")
    discovered={r["registry_id"]:r for r in runtime.discover_counters()}
    for row in snapshot["sources"]:
        name=discovered.get(row["registry_id"],{}).get("title",row["carrier"]+" · "+row["role"])
        yield json.dumps(["counter",row["registry_id"]]),"Meter · "+name,{"counter":_counter_input(row)}
    for group in options.get("allocation_groups",[]):
        yield json.dumps(["allocation",*_allocation_identity(group)]),"Allocation · "+group["title"],{"allocation":group}
    for row in await runtime.invoke("finance_conditions"):
        config=row["config"]
        yield json.dumps(["condition",config["condition_id"]]),"Condition · "+config["kind"],{"condition":config}
    scope=runtime.reporting_snapshot()
    if scope["site"] and scope["currency"]:
        inventory=await runtime.invoke("inventory",**scope)
        for row in inventory["items"]:
            payload=dict(site=scope["site"],stock=row["stock_id"],owner=row["owner"],asset_id=row["asset_id"],
                         minimum=_json(row["minimum_quantity"]))
            yield json.dumps(["stock_minimum",payload["site"],payload["stock"]]),"Minimum · "+(row.get("display_name") or row["carrier"]),{"stock_minimum":payload}


def _verify_expert_baseline(kind,request,before,original):
    """The selected export is the opening snapshot, not the submit-time state."""
    if original is None:
        return
    old_kind,old=next(iter(original.items()))
    if kind!=old_kind:
        raise ValueError("Select the original configuration object")
    same=False
    if kind=="reporting":
        same=before==old
    elif kind=="recurring":
        same=request["plan"]["plan_id"]==old["plan_id"] and before==old
    elif kind=="tariff":
        same=(request["site"]==old["site"] and
              old["tariff_id"] in (request["tariff_id"],request.get("replace_tariff_id")) and
              any(row["site_id"]==old["site"] and row["tariff_id"]==old["tariff_id"]
                  and _tariff_input(row)==old for row in before))
    elif kind in SOURCE_OBJECTS:
        flag=SOURCE_OBJECTS[kind][3]
        same=(_object_scope(kind,request)==_object_scope(kind,old) and before is not None
              and {**before,flag:before.get(flag,True)}==old)
    elif kind=="counter":
        same=(old["registry_id"] in (request["registry_id"],request.get("replaces_registry_id"))
              and any(row["registry_id"]==old["registry_id"] and _counter_input(row)==old
                      for row in before))
    elif kind=="allocation":
        same=_allocation_identity(request["group"])==_allocation_identity(old) and before==old
    elif kind=="condition":
        same=request["config"]["condition_id"]==old["condition_id"] and before==old
    elif kind=="stock_minimum":
        same=_minimum_scope(request)==_minimum_scope(old) and before==old["minimum"]
    if not same:
        raise ValueError("The selected configuration changed or the edit targets another object")


class RHIConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return RHIOptionsFlow()

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if user_input is not None:
            return self.async_create_entry(title="RHI Finance", data={})
        return self.async_show_form(step_id="user", data_schema=vol.Schema({}))


class RHIOptionsFlow(config_entries.OptionsFlow):
    def _runtime(self):
        if self.config_entry.state is not ConfigEntryState.LOADED:
            raise ValueError("Finance must be loaded")
        return self.config_entry.runtime_data

    async def async_step_init(self,user_input=None):
        """Native task menu, matching MultiCharge; no parallel resident wizard."""
        return self.async_show_menu(step_id="init",
            menu_options=["reporting","recurring_pick","tariff_pick","dashboard","expert_pick","export"])

    async def async_step_dashboard(self,user_input=None):
        if user_input is not None:
            return self.async_create_entry(title="",data={**self.config_entry.options,OPTION:user_input[OPTION]})
        return self.async_show_form(step_id="dashboard",data_schema=vol.Schema({
            vol.Required(OPTION,default=self.config_entry.options.get(OPTION,True)):bool}))

    def _household_scope(self):
        scope=self._runtime().reporting_snapshot()
        if not scope["site"] or not scope["currency"]:
            raise ValueError("Configure reporting first")
        return scope

    def _recurring_choices(self):
        scope=self._household_scope()
        return {p["plan_id"]:p for p in self.config_entry.options.get("recurring_costs",[])
                if p["site"]==scope["site"] and p["currency"]==scope["currency"]}

    async def async_step_recurring_pick(self,user_input=None):
        try:
            choices=self._recurring_choices()
            if user_input is not None:
                key=user_input["object"]
                if key!="new" and key not in choices:
                    raise ValueError("Recurring charge is no longer available")
                self._recurring_id=uuid4().hex if key=="new" else key
                self._recurring_original=choices.get(key)
                self._edit_scope=self._household_scope()
                return await self.async_step_recurring_edit()
            return self.async_show_form(step_id="recurring_pick",data_schema=vol.Schema({
                vol.Required("object",default="new"):vol.In({"new":"Add a recurring charge",
                    **{key:p["title"]+" · "+p["frequency"] for key,p in choices.items()}})}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_unavailable")

    async def async_step_recurring_edit(self,user_input=None):
        errors={}
        prior=self._recurring_original or {}
        try:
            scope=self._household_scope()
            if scope!=self._edit_scope or self._recurring_choices().get(self._recurring_id)!=self._recurring_original:
                return self.async_abort(reason="configuration_changed")
            if user_input is not None:
                values={**prior,**user_input,**scope,"plan_id":self._recurring_id,
                        "owner":prior.get("owner","finance"),"asset_id":prior.get("asset_id",self._recurring_id)}
                return await self._prepare({"recurring":values})
        except (ValueError,TypeError,KeyError,AttributeError):
            errors["base"]="invalid_configuration"
        values={**prior,**(user_input or {})}
        return self.async_show_form(step_id="recurring_edit",errors=errors,data_schema=vol.Schema({
            vol.Required("title",default=values.get("title","")):str,
            vol.Required("amount",default=values.get("amount","")):str,
            vol.Required("frequency",default=values.get("frequency","monthly")):vol.In(["monthly","yearly"]),
            vol.Required("start_date",default=values.get("start_date",date.today().isoformat())):str,
            vol.Required("end_date",default=values.get("end_date","")):str,
            vol.Required("enabled",default=values.get("enabled",True)):bool}))

    def _tariff_choices(self):
        scope=self._household_scope()
        return {q["tariff_id"]:q for q in self.config_entry.options.get("manual_tariffs",[])
                if q["site_id"]==scope["site"] and q["currency"]==scope["currency"]}

    async def async_step_tariff_pick(self,user_input=None):
        try:
            choices=self._tariff_choices()
            if user_input is not None:
                key=user_input["object"]
                if key!="new" and key not in choices:
                    raise ValueError("Tariff is no longer available")
                self._tariff_id=uuid4().hex
                self._tariff_original=choices.get(key)
                self._edit_scope=self._household_scope()
                return await self.async_step_tariff_edit()
            return self.async_show_form(step_id="tariff_pick",data_schema=vol.Schema({
                vol.Required("object",default="new"):vol.In({"new":"Add a household tariff",
                    **{key:q["carrier"]+" · "+q["role"]+" · "+q["start_date"]+" – "+q["end_date"]
                       for key,q in choices.items()}})}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_unavailable")

    async def async_step_tariff_edit(self,user_input=None):
        errors={}
        prior=self._tariff_original or {}
        try:
            scope=self._household_scope()
            if scope!=self._edit_scope or prior and self._tariff_choices().get(prior["tariff_id"])!=prior:
                return self.async_abort(reason="configuration_changed")
            if user_input is not None:
                values={**user_input,**scope,"tariff_id":self._tariff_id}
                if prior:
                    values.update({key:prior[key] for key in ("carrier","unit","role","owner","asset_id") if key in prior})
                    values["replace_tariff_id"]=prior["tariff_id"]
                if not values.get("billing_unit") and not values.get("billing_units_per_unit"):
                    values.pop("billing_unit",None)
                    values.pop("billing_units_per_unit",None)
                return await self._prepare({"tariff":values})
        except (ValueError,TypeError,KeyError,AttributeError):
            errors["base"]="invalid_configuration"
        conversion=prior.get("conversion",{})
        values={**prior,**({"rate":conversion["billing_rate"],"billing_unit":conversion["billing_unit"],
                            "billing_units_per_unit":conversion["billing_units_per_unit"]} if conversion else {}),
                **(user_input or {})}
        identity={} if prior else {
            vol.Required("carrier",default=values.get("carrier","")):str,
            vol.Required("unit",default=values.get("unit","")):str,
            vol.Required("role",default=values.get("role","supply")):vol.In(["supply","export","allocation","replenishment"])}
        return self.async_show_form(step_id="tariff_edit",errors=errors,data_schema=vol.Schema({
            **identity,
            vol.Required("rate",default=values.get("rate","")):str,
            vol.Required("quality",default=values.get("quality","confirmed")):vol.In(["confirmed","estimated"]),
            vol.Required("start_date",default=(user_input or {}).get("start_date","")):str,
            vol.Required("end_date",default=values.get("end_date","")):str,
            vol.Optional("billing_unit",default=values.get("billing_unit","")):str,
            vol.Optional("billing_units_per_unit",default=values.get("billing_units_per_unit","")):str}),
            description_placeholders={"scope":prior["carrier"]+" · "+prior["unit"]+" · "+prior["role"] if prior else self._edit_scope["site"]})

    async def _prepare(self,document):
        runtime=self._runtime()
        self._kind,self._request=await _configuration_request(runtime,document)
        method=getattr(runtime,METHODS[self._kind])
        before=await _current_configuration(runtime,self._kind,self._request)
        _verify_expert_baseline(self._kind,self._request,before,getattr(self,"_expert_original",None))
        self._review=await method(**self._request,preview=True)
        if self._review["before"]!=before:
            raise ValueError("Configuration changed during review")
        self._review_runtime=runtime
        return await self.async_step_review()

    async def async_step_reporting(self,user_input=None):
        errors={}
        try:
            current=self._runtime().reporting_snapshot()
            if user_input is not None:
                if current!=getattr(self,"_reporting_original",current):
                    return self.async_abort(reason="configuration_changed")
                return await self._prepare({"reporting":user_input})
            self._reporting_original=current
        except (ValueError,TypeError,AttributeError,KeyError):
            current={"site":"","currency":""}
            errors["base"]="invalid_configuration"
        return self.async_show_form(step_id="reporting",errors=errors,data_schema=vol.Schema({
            vol.Required("site",default=current["site"] or ""):str,
            vol.Required("currency",default=current["currency"] or ""):str}))

    async def async_step_expert_pick(self,user_input=None):
        try:
            records={key:(title,payload) async for key,title,payload in _exports(self._runtime())}
            if user_input is not None:
                key=user_input["object"]
                self._expert_original=None if key=="new" else records[key][1]
                self._yaml_text="" if key=="new" else yaml.safe_dump(self._expert_original,allow_unicode=True,sort_keys=False)
                return await self.async_step_yaml()
            return self.async_show_form(step_id="expert_pick",data_schema=vol.Schema({
                vol.Required("object",default="new"):vol.In({"new":"New YAML object",
                    **{key:title for key,(title,payload) in records.items()}})}))
        except (ValueError,TypeError,AttributeError,KeyError):
            return self.async_abort(reason="configuration_unavailable")

    async def async_step_yaml(self,user_input=None):
        errors={}
        attempted=(user_input or {}).get("yaml_text",getattr(self,"_yaml_text",""))
        if user_input is not None:
            try:
                self._expert=True
                return await self._prepare(_yaml_document(attempted))
            except (ValueError,TypeError,AttributeError,KeyError):
                errors["base"]="invalid_configuration"
        return self.async_show_form(step_id="yaml",errors=errors,data_schema=vol.Schema({
            vol.Required("yaml_text",default=attempted):TextSelector(TextSelectorConfig(multiline=True))}))

    async def async_step_export(self,user_input=None):
        try:
            runtime=self._runtime()
            records={key:(title,payload) async for key,title,payload in _exports(runtime)}
            choices={key:title for key,(title,payload) in records.items()}
            if user_input is not None:
                payload=records[user_input["object"]][1]
                return self.async_show_form(step_id="export_result",
                    description_placeholders={"yaml":yaml.safe_dump(payload,sort_keys=False)},
                    data_schema=vol.Schema({}))
            return self.async_show_form(step_id="export",data_schema=vol.Schema({
                vol.Required("object"):vol.In(choices)}))
        except (ValueError,TypeError,AttributeError,KeyError):
            return self.async_abort(reason="configuration_unavailable")

    async def async_step_export_result(self,user_input=None):
        return self.async_abort(reason="export_complete")

    async def async_step_review(self,user_input=None):
        if user_input is not None:
            if not user_input.get("confirm"):
                return self.async_abort(reason="review_cancelled")
            try:
                runtime=self._runtime()
                if runtime is not self._review_runtime:
                    raise ValueError("Finance reloaded; review again")
                method=getattr(runtime,METHODS[self._kind])
                await method(**self._request,review=self._review)
            except (ValueError,TypeError,AttributeError,KeyError):
                # A lifecycle callback can fail after a durable write. Do not
                # report a rejection or replay a possibly committed action.
                try:
                    if self._review["before"]!=self._review["after"] and await _current_configuration(
                            self._runtime(),self._kind,self._request)==self._review["after"]:
                        return self.async_abort(reason="verification_pending")
                except (ValueError,TypeError,AttributeError,KeyError):
                    return self.async_abort(reason="verification_pending")
                return self.async_abort(reason="configuration_changed")
            try:
                # Direct canonical configuration readback, not a second save.
                if await _current_configuration(runtime,self._kind,self._request)!=self._review["after"]:
                    return self.async_abort(reason="verification_pending")
            except (ValueError,TypeError,AttributeError,KeyError):
                return self.async_abort(reason="verification_pending")
            # Already persisted by the canonical writer. Do not return a second
            # options snapshot to the Options Flow manager for another write.
            return self.async_abort(reason="configuration_saved")
        def display(value):
            if getattr(self,"_expert",False):
                return "```yaml\n"+yaml.safe_dump(value,allow_unicode=True,sort_keys=False).strip()+"\n```"
            hidden={"plan_id","tariff_id","site_id","schema_major","owner","asset_id","provenance",
                    "start_at","end_at","original_end_at","replaces_tariff_id"}
            def friendly(v):
                if isinstance(v,list):
                    return "\n\n".join(friendly(row) for row in v)
                if isinstance(v,dict):
                    return "\n".join(f"- {key.replace('_',' ').capitalize()}: {friendly(item)}"
                                       for key,item in v.items() if key not in hidden)
                return str(v) if v is not None else "—"
            return friendly(value)
        return self.async_show_form(step_id="review",data_schema=vol.Schema({
            vol.Required("confirm",default=False):bool}),
            description_placeholders={"before":display(self._review["before"]),
                                      "after":display(self._review["after"])})
