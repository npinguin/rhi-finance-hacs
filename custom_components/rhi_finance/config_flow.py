"""Native setup and scoped live configuration; no second persistence writer."""
import json
from datetime import date
from uuid import uuid4
import probatio as vol
import yaml
from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.config_entries import ConfigEntryState
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.selector import TextSelector, TextSelectorConfig, SelectSelector, SelectSelectorConfig
from .frontend import OPTION
from . import DOMAIN
from .ha_runtime import _json
from .ledger import counter_configuration
from .model import (finance_condition, FINANCE_CONDITION_TITLES, METER_SCOPE_FIELDS,
    reviewed_tariff_sources, reviewed_supplier_sources, reviewed_meter_sources)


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


def _tariff_scope_label(row):
    """Distinguish household, domain and asset attribution using configured scope."""
    return " / ".join(row[key] for key in ("site_id","owner","asset_id") if row.get(key))


def _tariff_choice_label(row):
    return " · ".join((_tariff_scope_label(row),row["carrier"],row["unit"],row["role"],
                       row["start_date"]+" – "+row["end_date"]))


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


def _household_proposal_choices(proposal,fields,*,meter=False):
    """Render the canonical proposal, using transient form tokens only."""
    choices,defaults={},[]
    status_counts={key:0 for key in ("configured","manual","proposed","review","unavailable")}
    for group in proposal["groups"]:
        status=group["status"]
        status_counts[status]+=1
        if status not in ("proposed","review"):
            continue
        scope={key:group[key] for key in fields}
        for option in group["options"]:
            if not option["available"] or option["selected"]:
                continue
            title=option.get("title") or option["registry_id"]
            label=" · ".join(str(group[key]) for key in ("carrier","role","unit","basis") if key in group)
            if meter and option.get("unit"):
                label+=" · "+option["unit"]
            variants=[None]
            if meter:
                variants.extend(kind for kind in ("drinking_water","rainwater") if option.get(kind+"_review"))
            for classification in variants:
                request=dict(scope,registry_id=option["registry_id"])
                if classification:
                    request["classified_as"]=classification
                token=str(len(choices))
                text=label+" · "+title+(" → "+classification.replace("_"," ") if classification else "")
                choices[token]={"label":text,"request":request}
                if classification is None and status=="proposed" and option["registry_id"]==group["proposed_registry_id"]:
                    defaults.append(token)
    # Disambiguate identical names only when necessary; no automatic choice
    # between different registered sources with the same display title.
    labels=[choice["label"] for choice in choices.values()]
    for choice in choices.values():
        if labels.count(choice["label"])>1:
            choice["label"]+=" · "+choice["request"]["registry_id"]
    return choices,defaults,status_counts


def _proposal_readback_matches(runtime,scope,expected,receipt,counters):
    """Verify persisted configuration, never transient provider availability."""
    options=runtime.entry.options
    if runtime.reporting_snapshot()!=scope or options.get("tariff_provider_revision",0)!=receipt["revision"]:
        return False
    for collection,rows in (("tariff_sources",expected["selected"]),("supplier_sources",expected["supplier_selected"])):
        if any(row not in options.get(collection,[]) for row in rows):
            return False
    for row in expected["meter_selected"]:
        saved=next((item for item in counters["sources"] if item["registry_id"]==row["registry_id"]),None)
        if saved is None:
            return False
        normalized=dict(row,owner=row.get("owner") or "ha_native",
                        asset_id=row.get("asset_id") or row["registry_id"])
        for key in ("state_class","validity_registry_id","validity_state"):
            default="total_increasing" if key=="state_class" else None
            if saved.get(key,default)!=normalized.get(key,default):
                return False
        if any(saved.get(key)!=value for key,value in normalized.items()
               if key not in ("state_class","validity_registry_id","validity_state")):
            return False
    return True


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
            menu_options=["household_proposal","reporting","recurring_pick","tariff_pick","tariff_sources","supplier_sources",
                          "tariff_outputs","meter_pick","stock_minimum_pick","condition_pick","allocation_pick","dashboard","expert_pick","export"])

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
            scope=self._household_scope()
            revision=self.config_entry.options.get("recurring_revision",0)
            if user_input is not None:
                key=user_input["object"]
                if (scope!=self._recurring_opening_scope or revision!=self._recurring_revision or
                        (key!="new" and (key not in choices or choices[key]!=self._recurring_opening.get(key)))):
                    return self.async_abort(reason="configuration_changed")
                self._recurring_id=uuid4().hex if key=="new" else key
                self._recurring_original=choices.get(key)
                self._edit_scope=scope
                return await self.async_step_recurring_edit()
            self._recurring_opening_scope=scope
            self._recurring_revision=revision
            self._recurring_opening=choices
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
            if (scope!=self._edit_scope or self.config_entry.options.get("recurring_revision",0)!=self._recurring_revision or
                    self._recurring_choices().get(self._recurring_id)!=self._recurring_original):
                return self.async_abort(reason="configuration_changed")
            if user_input is not None:
                values={**prior,**user_input,**scope,"plan_id":self._recurring_id,
                        "owner":prior.get("owner","finance"),"asset_id":prior.get("asset_id",self._recurring_id)}
                keys=("component","carrier","contract_id")
                if not prior:
                    charge={key:str(values.pop(key,"")).strip() for key in keys}
                    if any(charge.values()):
                        values.update(charge)
                return await self._prepare({"recurring":values})
        except (ValueError,TypeError,KeyError,AttributeError):
            errors["base"]="invalid_configuration"
        values={**prior,**(user_input or {})}
        contract_fields={} if prior else {
            vol.Optional("component",default=values.get("component","")):vol.In(["","fixed","capacity","tax","other"]),
            vol.Optional("carrier",default=values.get("carrier","")):str,
            vol.Optional("contract_id",default=values.get("contract_id","")):str}
        return self.async_show_form(step_id="recurring_edit",errors=errors,data_schema=vol.Schema({
            vol.Required("title",default=values.get("title","")):str,
            vol.Required("amount",default=values.get("amount","")):str,
            vol.Required("frequency",default=values.get("frequency","monthly")):vol.In(["monthly","yearly"]),
            vol.Required("start_date",default=values.get("start_date",date.today().isoformat())):str,
            vol.Required("end_date",default=values.get("end_date","")):str,
            vol.Required("enabled",default=values.get("enabled",True)):bool,
            **contract_fields}),
            description_placeholders={"scope":" · ".join(prior.get(k,"") for k in ("component","carrier","contract_id") if prior.get(k))})

    def _tariff_choices(self):
        scope=self._household_scope()
        return {q["tariff_id"]:q for q in self.config_entry.options.get("manual_tariffs",[])
                if q["site_id"]==scope["site"] and q["currency"]==scope["currency"]}

    async def async_step_tariff_pick(self,user_input=None):
        try:
            choices=self._tariff_choices()
            scope=self._household_scope()
            revision=len(self.config_entry.options.get("manual_tariffs",[]))
            if user_input is not None:
                key=user_input["object"]
                if (scope!=self._tariff_opening_scope or revision!=self._tariff_revision or
                        (key!="new" and (key not in choices or choices[key]!=self._tariff_opening.get(key)))):
                    return self.async_abort(reason="configuration_changed")
                self._tariff_id=uuid4().hex
                self._tariff_original=choices.get(key)
                self._edit_scope=scope
                return await self.async_step_tariff_edit()
            self._tariff_opening_scope=scope
            self._tariff_revision=revision
            self._tariff_opening=choices
            return self.async_show_form(step_id="tariff_pick",data_schema=vol.Schema({
                vol.Required("object",default="new"):vol.In({"new":"Add a household tariff",
                    **{key:_tariff_choice_label(q) for key,q in choices.items()}})}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_unavailable")

    async def async_step_tariff_edit(self,user_input=None):
        errors={}
        prior=self._tariff_original or {}
        try:
            scope=self._household_scope()
            if (scope!=self._edit_scope or len(self.config_entry.options.get("manual_tariffs",[]))!=self._tariff_revision or
                    (prior and self._tariff_choices().get(prior["tariff_id"])!=prior)):
                return self.async_abort(reason="configuration_changed")
            if user_input is not None:
                values={**user_input,**scope,"tariff_id":self._tariff_id}
                if prior:
                    values.update({key:prior[key] for key in ("carrier","unit","role","owner","asset_id") if key in prior})
                    values["replace_tariff_id"]=prior["tariff_id"]
                if not prior:
                    for key in ("owner","asset_id"):
                        if not values.get(key,"").strip():
                            values.pop(key,None)
                        else:
                            values[key]=values[key].strip()
                    if values.get("asset_id") and not values.get("owner"):
                        raise ValueError("An asset requires its owning domain")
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
            vol.Required("role",default=values.get("role","supply")):vol.In(["supply","export","allocation","replenishment"]),
            vol.Optional("owner",default=values.get("owner","")):str,
            vol.Optional("asset_id",default=values.get("asset_id","")):str}
        return self.async_show_form(step_id="tariff_edit",errors=errors,data_schema=vol.Schema({
            **identity,
            vol.Required("rate",default=values.get("rate","")):str,
            vol.Required("quality",default=values.get("quality","confirmed")):vol.In(["confirmed","estimated"]),
            vol.Required("start_date",default=(user_input or {}).get("start_date","")):str,
            vol.Required("end_date",default=values.get("end_date","")):str,
            vol.Optional("billing_unit",default=values.get("billing_unit","")):str,
            vol.Optional("billing_units_per_unit",default=values.get("billing_units_per_unit","")):str}),
            description_placeholders={"scope":_tariff_choice_label(prior) if prior else self._edit_scope["site"]})

    def _source_choices(self,kind):
        """One native collection from the existing qualified Finance catalog."""
        runtime=self._runtime()
        snapshot=runtime.get_tariffs(**self._household_scope())
        _,fields,_,flag,_=SOURCE_OBJECTS[kind]
        if kind=="tariff_provider":
            rows=snapshot["providers"]
        elif kind=="supplier_provider":
            rows=[{**{k:group[k] for k in fields},**option}
                  for group in snapshot["supplier_proposal"]["groups"] for option in group["options"]]
        else:
            rows=snapshot["outputs"]
        revision=snapshot["output_revision" if kind=="tariff_output" else "provider_revision"]
        choices={}
        for row in rows:
            current=row[flag]
            if not current and not row.get("available",True):
                continue
            patch={k:row[k] for k in fields if row.get(k) is not None}
            if kind!="tariff_output":
                patch["registry_id"]=row["registry_id"]
            patch[flag]=not current
            key=json.dumps([kind,*_object_scope(kind,patch)])
            title=row.get("title")
            label=" · ".join(v for v in (
                ("−" if current else "+")+" "+(title or row.get("registry_id") or row["carrier"]),
                _tariff_scope_label(row),row["currency"],
                row["carrier"] if kind!="tariff_output" else None,
                row.get("unit"),row.get("role"),row.get("basis")) if v)
            choices[key]=dict(patch=patch,revision=revision,title=title,label=label)
        # Identical friendly names are not evidence of identical registry sources.
        labels=[choice["label"] for choice in choices.values()]
        for choice in choices.values():
            if labels.count(choice["label"])>1 and "registry_id" in choice["patch"]:
                choice["label"]+=" · "+choice["patch"]["registry_id"]
        return choices

    async def _source_pick(self,kind,step_id,user_input):
        errors={}
        try:
            choices=self._source_choices(kind)
            if user_input is not None:
                key=user_input["object"]
                choice=choices.get(key)
                if choice is None or choice!=self._source_opening.get(key):
                    return self.async_abort(reason="configuration_changed")
                self._source_title=choice["title"]
                try:
                    return await self._prepare({kind:choice["patch"]})
                except (ValueError,TypeError,KeyError,AttributeError):
                    errors["base"]="invalid_configuration"
            self._source_opening=choices
            if not choices:
                return self.async_abort(reason="no_source_choices")
            return self.async_show_form(step_id=step_id,errors=errors,data_schema=vol.Schema({
                vol.Required("object"):vol.In({key:choice["label"] for key,choice in choices.items()})}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_unavailable")

    async def async_step_tariff_sources(self,user_input=None):
        return await self._source_pick("tariff_provider","tariff_sources",user_input)

    async def async_step_supplier_sources(self,user_input=None):
        return await self._source_pick("supplier_provider","supplier_sources",user_input)

    async def async_step_tariff_outputs(self,user_input=None):
        return await self._source_pick("tariff_output","tariff_outputs",user_input)

    async def _minimum_choices(self):
        scope=self._household_scope()
        inventory=await self._runtime().invoke("inventory",**scope)
        choices={}
        for row in inventory["items"]:
            identity=dict(site=scope["site"],stock=row["stock_id"],owner=row["owner"],asset_id=row["asset_id"])
            title=" · ".join((row.get("display_name") or row["carrier"],row["unit"],
                             " / ".join((scope["site"],row["owner"],row["asset_id"]))))
            choices[row["stock_id"]]=dict(identity=identity,title=title,unit=row["unit"],
                                         minimum=_json(row["minimum_quantity"]))
        return choices

    async def async_step_stock_minimum_pick(self,user_input=None):
        try:
            choices=await self._minimum_choices()
            if user_input is not None:
                key=user_input["object"]
                selected=choices.get(key)
                if selected is None or selected!=self._minimum_opening.get(key):
                    return self.async_abort(reason="configuration_changed")
                self._minimum_item=selected
                self._minimum_household_scope=self._household_scope()
                return await self.async_step_stock_minimum_edit()
            self._minimum_opening=choices
            if not choices:
                return self.async_abort(reason="no_stock_choices")
            return self.async_show_form(step_id="stock_minimum_pick",data_schema=vol.Schema({
                vol.Required("object"):vol.In({key:row["title"]+" · "+key if sum(
                    item["title"]==row["title"] for item in choices.values())>1 else row["title"]
                    for key,row in choices.items()})}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_unavailable")

    async def async_step_stock_minimum_edit(self,user_input=None):
        errors={}
        item=self._minimum_item
        minimum="" if item["minimum"] is None else str(item["minimum"])
        try:
            if (self._household_scope()!=self._minimum_household_scope or
                    (await self._minimum_choices()).get(item["identity"]["stock"])!=item):
                return self.async_abort(reason="configuration_changed")
            if user_input is not None:
                minimum=user_input["minimum"].strip()
                self._minimum_review_title=item["title"]
                return await self._prepare({"stock_minimum":{**item["identity"],
                    "minimum":minimum or None}})
        except (ValueError,TypeError,KeyError,AttributeError):
            errors["base"]="invalid_configuration"
        return self.async_show_form(step_id="stock_minimum_edit",errors=errors,
            description_placeholders={"stock":item["title"]},data_schema=vol.Schema({
                vol.Required("minimum",default=minimum):str}))

    async def _meter_catalog(self):
        scope=self._household_scope()
        catalog=await self._runtime().counter_settings(**scope)
        choices={}
        for row in catalog["sources"]:
            choices["existing:"+row["registry_id"]]={
                "config":_counter_input(row),"title":row.get("title") or row["carrier"],
                "authority_review":row.get("authority_review") if row.get("authority_review_required") else None}
        for row in catalog["available"]:
            choices["new:"+row["registry_id"]]={"candidate":{k:row[k] for k in
                ("registry_id","unit","state_class","suggested_owner","suggested_asset_id") if k in row},
                "title":row["title"]}
        return catalog,choices

    def _meter_actions(self,item,catalog):
        config=item["config"]
        rid=config["registry_id"]
        actions={}
        if config["enabled"]:
            actions["disable"]={"patch":{"registry_id":rid,"enabled":False},"label":"Disable"}
            for row in catalog["available"]:
                if (row["unit"]!=config["unit"] or row["registry_id"]==rid or
                        (row.get("suggested_owner") and config.get("owner")!="ha_native" and
                         (row["suggested_owner"],row.get("suggested_asset_id"))!=(config.get("owner"),config.get("asset_id")))):
                    continue
                actions["replace:"+row["registry_id"]]={"patch":{"registry_id":row["registry_id"],
                    "replaces_registry_id":rid,"enabled":True},
                    "label":"Replace with "+row["title"]+" · "+row["unit"]}
        else:
            actions["enable"]={"patch":{"registry_id":rid,"enabled":True},"label":"Enable"}
            if not config.get("validity_registry_id"):
                actions["guard"]={"patch":{"registry_id":rid,"enabled":False},"label":"Keep disabled / configure validity guard"}
            review=item.get("authority_review") or {}
            history=review.get("history") or {}
            if review.get("available") and history.get("interval_count")==0:
                claim=self._runtime().water_authority_claims().get(rid)
                if (claim and claim.get("available") and not claim.get("review") and
                        claim.get("validity_registry_id") and claim.get("validity_state") in ("on","off") and
                        (claim["carrier"],claim["role"]) in (("water","supply"),("rainwater","nonfinancial"))):
                    actions["authority"]={"patch":{"registry_id":rid,"enabled":True,
                        **{k:claim[k] for k in ("carrier","role","validity_registry_id","validity_state")}},
                        "label":"Correct reviewed water authority · "+claim["carrier"]+" · "+claim["role"]}
        return actions

    async def async_step_meter_pick(self,user_input=None):
        try:
            scope=self._household_scope()
            catalog,choices=await self._meter_catalog()
            if user_input is not None:
                key=user_input["object"]
                selected=choices.get(key)
                if (selected is None or selected!=self._meter_opening.get(key) or
                        catalog["revision"]!=self._meter_opening_revision or scope!=self._meter_opening_scope):
                    return self.async_abort(reason="configuration_changed")
                self._meter_key=key
                self._meter_item=selected
                self._meter_revision=catalog["revision"]
                self._meter_scope=scope
                return await self.async_step_meter_edit()
            self._meter_opening=choices
            self._meter_opening_revision=catalog["revision"]
            self._meter_opening_scope=scope
            if not choices:
                return self.async_abort(reason="no_meter_choices")
            labels={}
            for key,row in choices.items():
                values=row.get("config") or row["candidate"]
                prefix=("✓" if values["enabled"] else "−") if "config" in row else "+"
                labels[key]=prefix+" "+" · ".join(filter(None,(row["title"],values["unit"],
                    values.get("carrier"),values.get("role"),values.get("owner"),values.get("asset_id"))))
            for key,label in list(labels.items()):
                if sum(value==label for value in labels.values())>1:
                    labels[key]=label+" · "+key.split(":",1)[1]
            return self.async_show_form(step_id="meter_pick",data_schema=vol.Schema({
                vol.Required("object"):vol.In(labels)}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_unavailable")

    async def async_step_meter_edit(self,user_input=None):
        errors={}
        try:
            catalog,choices=await self._meter_catalog()
            item=self._meter_item
            if (self._household_scope()!=self._meter_scope or catalog["revision"]!=self._meter_revision
                    or choices.get(self._meter_key)!=item):
                return self.async_abort(reason="configuration_changed")
            config=item.get("config")
            candidate=item.get("candidate")
            fields={}
            guards={row["registry_id"]:row["title"] for row in catalog["validity_sources"]}
            actions=self._meter_actions(item,catalog) if config else {}
            guard_editable=not config or not config["enabled"] and not config.get("validity_registry_id")
            if user_input is not None:
                if config:
                    key=user_input["action"]
                    action=actions.get(key)
                    if action is None or action!=self._meter_actions_opening.get(key):
                        return self.async_abort(reason="configuration_changed")
                    patch=dict(action["patch"])
                    self._meter_review_action=(key,action)
                else:
                    patch=dict(registry_id=candidate["registry_id"],**self._meter_scope,
                               unit=candidate["unit"],carrier=user_input["carrier"].strip(),
                               role=user_input["role"],enabled=True)
                    owner,asset=(user_input.get(k,"").strip() for k in ("owner","asset_id"))
                    if owner:
                        patch["owner"]=owner
                    if asset:
                        patch["asset_id"]=asset
                    self._meter_review_action=None
                guard=user_input.get("validity_registry_id","")
                if guard:
                    if not guard_editable or guard not in guards or guard not in self._meter_guards_opening:
                        return self.async_abort(reason="configuration_changed")
                    if config and user_input["action"]=="authority":
                        if (guard,user_input["validity_state"])!=(patch.get("validity_registry_id"),patch.get("validity_state")):
                            errors["base"]="invalid_configuration"
                    else:
                        patch.update(validity_registry_id=guard,validity_state=user_input["validity_state"])
                if config and user_input["action"]=="guard" and not guard:
                    errors["base"]="invalid_configuration"
                self._meter_review_guard=guard
                if not errors:
                    try:
                        return await self._prepare({"counter":patch})
                    except (ValueError,TypeError,KeyError,AttributeError):
                        errors["base"]="invalid_configuration"
            self._meter_actions_opening=actions
            self._meter_guards_opening=guards
            if config:
                fields[vol.Required("action")]=vol.In({key:row["label"] for key,row in actions.items()})
                values=config
            else:
                values=candidate
                fields[vol.Required("carrier",default="")]=str
                fields[vol.Required("role",default="supply")]=vol.In(["supply","export","allocation","nonfinancial"])
                fields[vol.Required("owner",default=candidate.get("suggested_owner",""))]=str
                fields[vol.Required("asset_id",default=candidate.get("suggested_asset_id",""))]=str
            if guard_editable:
                fields[vol.Required("validity_registry_id",default="")]=vol.In({"":"None",**guards})
                fields[vol.Required("validity_state",default="on")]=vol.In(["on","off"])
            detail=" · ".join(filter(None,(values["unit"],values.get("carrier"),values.get("role"),
                values.get("owner"),values.get("asset_id"))))
            return self.async_show_form(step_id="meter_edit",errors=errors,data_schema=vol.Schema(fields),
                description_placeholders={"meter":item["title"],"scope":self._meter_scope["site"],"detail":detail})
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_unavailable")

    async def _condition_rows(self):
        scope=self._household_scope()
        rows=await self._runtime().invoke("finance_conditions",**scope)
        return {row["config"]["condition_id"]:{"config":row["config"],"revision":row["revision"]}
                for row in rows}

    @staticmethod
    def _condition_scope(row):
        return {key:row[key] for key in ("owner","asset_id") if row.get(key)}

    @staticmethod
    def _condition_scope_label(row):
        return " / ".join(row[key] for key in ("owner","asset_id") if row.get(key)) or "Household"

    async def _condition_report(self,scope,**flags):
        try:
            return (await self.hass.services.async_call(DOMAIN,"get_period",{
                **scope,"basis":"summary","period":"month",**flags},blocking=True,return_response=True))["result"]
        except HomeAssistantError as exc:
            raise ValueError("Condition source evidence unavailable") from exc

    async def _condition_catalog(self,kind,prior=None):
        """Use the same canonical read evidence as the optional Finance editor."""
        scope=self._household_scope()
        runtime=self._runtime()
        choices={}
        carriers=set()
        def add(values,label):
            key=json.dumps(values,sort_keys=True)
            choices.setdefault(key,{"values":values,"label":label})
        if kind in ("contract_expiry","tariff_change"):
            tariffs=runtime.get_tariffs(**scope)
            if kind=="contract_expiry":
                for row in tariffs["quotes"]:
                    values={**self._condition_scope(row),"reference_kind":"tariff","reference_id":row["tariff_id"]}
                    add(values," · ".join((_tariff_choice_label(row),row["tariff_id"])))
                for row in runtime.entry.options.get("recurring_costs",[]):
                    if (row["site"],row["currency"])==(scope["site"],scope["currency"]):
                        values={**self._condition_scope(row),"reference_kind":"recurring","reference_id":row["plan_id"]}
                        add(values," · ".join((row["title"],row["end_date"],self._condition_scope_label(row))))
                if prior:
                    choices={key:row for key,row in choices.items()
                             if self._condition_scope(row["values"])==self._condition_scope(prior)}
                    retained={**self._condition_scope(prior),**{k:prior[k] for k in ("reference_kind","reference_id")}}
                    add(retained,"Unavailable · "+prior["reference_id"])
            else:
                for row in [*tariffs["quotes"],*tariffs["providers"]]:
                    if row["role"] not in ("supply","export","allocation"):
                        continue
                    values={**self._condition_scope(row),**{key:row[key] for key in ("carrier","unit","role")}}
                    add(values," · ".join((row["carrier"],row["unit"],row["role"],self._condition_scope_label(row))))
            return choices,carriers
        if kind in ("stock_correction","stock_depletion"):
            inventory=(await runtime.invoke("inventory",**scope))["items"]
            forecasts=[]
            if kind=="stock_depletion":
                report=await self._condition_report(scope,include_next_forecast=True,include_forecast_sources=True)
                forecasts=[*report.get("forecast_sources",[]),
                           *(report.get("next_forecast") or {}).get("forecast_sources",[])]
            for row in inventory:
                values={**self._condition_scope(row),"stock_id":row["stock_id"]}
                title=" · ".join((row.get("display_name") or row["carrier"],row["unit"],self._condition_scope_label(row)))
                if kind=="stock_correction":
                    add(values,title)
                else:
                    for source in forecasts:
                        if source["role"]=="nonfinancial" and all(source[key]==row[key] for key in
                                ("owner","asset_id","carrier","unit")):
                            add({**values,"forecast_source_id":source["source_id"]},title+" · "+source["source_id"])
            return choices,carriers
        report=await self._condition_report(scope,include_asset_breakdown=True,include_next_forecast=True)
        add({},"Household")
        forecast=report.get("forecast") or {}
        for projection in (report,forecast):
            carriers.update(row["carrier"] for row in projection.get("resources",[]))
            for row in [*projection.get("by_owner",[]),*projection.get("by_asset",[])]:
                if row.get("owner"):
                    add(self._condition_scope(row)," · ".join(filter(None,(row.get("label"),self._condition_scope_label(row)))))
        for row in (await runtime.invoke("counter_sources"))["sources"]:
            if (row["site"],row["currency"])!=(scope["site"],scope["currency"]):
                continue
            carriers.add(row["carrier"])
            if row.get("owner"):
                add(self._condition_scope(row),self._condition_scope_label(row))
        for row in (await runtime.invoke("inventory",**scope))["items"]:
            carriers.add(row["carrier"])
            if row.get("owner"):
                add(self._condition_scope(row)," · ".join((row.get("display_name") or row["carrier"],self._condition_scope_label(row))))
        return choices,carriers

    async def async_step_condition_pick(self,user_input=None):
        try:
            scope=self._household_scope()
            rows=await self._condition_rows()
            if self._household_scope()!=scope:
                return self.async_abort(reason="configuration_changed")
            if user_input is not None:
                if scope!=self._condition_opening_scope:
                    return self.async_abort(reason="configuration_changed")
                key=user_input["object"]
                if key.startswith("new:") and key[4:] in FINANCE_CONDITION_TITLES:
                    self._condition_id=uuid4().hex
                    self._condition_kind=key[4:]
                    self._condition_prior=None
                elif key.startswith("existing:") and key[9:] in rows and rows[key[9:]]==self._condition_opening.get(key[9:]):
                    self._condition_id=key[9:]
                    self._condition_prior=rows[self._condition_id]
                    self._condition_kind=self._condition_prior["config"]["kind"]
                else:
                    return self.async_abort(reason="configuration_changed")
                self._condition_household_scope=scope
                self._condition_catalog_opening=None
                return await self.async_step_condition_edit()
            self._condition_opening_scope=scope
            self._condition_opening=rows
            choices={"new:"+kind:"+ "+title for kind,title in FINANCE_CONDITION_TITLES.items()}
            for identifier,row in rows.items():
                config=row["config"]
                label=" · ".join(filter(None,(FINANCE_CONDITION_TITLES[config["kind"]],
                    self._condition_scope_label(config),config.get("period"),config.get("carrier"),
                    config.get("stock_id"),config.get("reference_id"),config.get("threshold"))))
                choices["existing:"+identifier]=label
            labels=list(choices.values())
            for key,label in list(choices.items()):
                if labels.count(label)>1:
                    choices[key]=label+" · "+key.split(":",1)[1]
            return self.async_show_form(step_id="condition_pick",data_schema=vol.Schema({
                vol.Required("object"):vol.In(choices)}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_unavailable")

    async def async_step_condition_edit(self,user_input=None):
        errors={}
        prior=self._condition_prior
        config=prior["config"] if prior else {}
        kind=self._condition_kind
        period_kinds=("actual_budget","forecast_budget","missing_valuation","period_summary")
        threshold_kinds=("actual_budget","forecast_budget","stock_depletion","tariff_change","stock_correction")
        selectable=not prior or kind=="contract_expiry"
        fields={}
        try:
            scope=self._household_scope()
            if (scope!=self._condition_household_scope or
                    (await self._condition_rows()).get(self._condition_id)!=prior):
                return self.async_abort(reason="configuration_changed")
            choices,carriers=await self._condition_catalog(kind,config if prior else None) if selectable else ({},set())
            if selectable and not choices:
                return self.async_abort(reason="no_condition_choices")
            if user_input is not None:
                values={**config,**scope,"condition_id":self._condition_id,"kind":kind,
                        "enabled":user_input["enabled"]}
                if selectable:
                    key=user_input["choice"]
                    selected=choices.get(key)
                    if selected is None or selected!=self._condition_catalog_opening.get(key):
                        return self.async_abort(reason="configuration_changed")
                    values.update(selected["values"])
                    self._condition_review_choice=(key,selected)
                else:
                    self._condition_review_choice=None
                if kind in period_kinds and not prior:
                    values["period"]=user_input["period"]
                    carrier=user_input["carrier"]
                    if carrier:
                        if carrier not in carriers:
                            return self.async_abort(reason="configuration_changed")
                        values["carrier"]=carrier
                if kind in threshold_kinds:
                    values["threshold"]=user_input["threshold"].strip()
                if kind in ("stock_depletion","contract_expiry"):
                    values["lead_days"]=user_input["lead_days"]
                try:
                    return await self._prepare({"condition":values})
                except (ValueError,TypeError,KeyError,AttributeError):
                    errors["base"]="invalid_configuration"
            self._condition_catalog_opening=choices
            if selectable:
                options={key:row["label"] for key,row in choices.items()}
                current=next((key for key,row in choices.items()
                              if all(config.get(k)==v for k,v in row["values"].items())),None) if prior else None
                field=vol.Required("choice",default=current) if current is not None else vol.Required("choice")
                fields[field]=vol.In(options)
            if kind in period_kinds and not prior:
                fields[vol.Required("period",default="month")]=vol.In(["hour","day","week","month","year"])
                fields[vol.Required("carrier",default="")]=vol.In({"":"All resources",**{c:c for c in sorted(carriers)}})
            if kind in threshold_kinds:
                fields[vol.Required("threshold",default=config.get("threshold",""))]=str
            if kind in ("stock_depletion","contract_expiry"):
                fields[vol.Required("lead_days",default=config.get("lead_days",7))]=vol.All(int,vol.Range(min=0,max=365))
            fields[vol.Required("enabled",default=config.get("enabled",True))]=bool
            return self.async_show_form(step_id="condition_edit",errors=errors,data_schema=vol.Schema(fields),
                description_placeholders={"condition":FINANCE_CONDITION_TITLES[kind],
                    "scope":self._condition_scope_label(config) if prior else scope["site"]})
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_unavailable")

    def _allocation_rows(self):
        scope=self._household_scope()
        groups=self.config_entry.options.get("allocation_groups",[])
        return len(groups),{row["group_id"]:row for row in groups
            if (row["site_id"],row["currency"])==(scope["site"],scope["currency"])}

    async def _allocation_sources(self,kind):
        scope=self._household_scope()
        if kind=="actual":
            rows=(await self._runtime().counter_settings(**scope))["sources"]
        else:
            report=await self._condition_report(scope,include_next_forecast=True,include_forecast_sources=True)
            rows=[*report.get("forecast_sources",[]),*(report.get("next_forecast") or {}).get("forecast_sources",[])]
        choices={}
        for row in rows:
            if row.get("role")!="allocation" or not all(row.get(k) for k in ("owner","asset_id","source_id","carrier","unit")):
                continue
            identity={k:row[k] for k in ("owner","asset_id","source_id","carrier","unit")}
            key=json.dumps(identity,sort_keys=True)
            choices.setdefault(key,{"identity":identity,"label":" · ".join(
                (row.get("title") or row["asset_id"],row["owner"],row["carrier"],row["unit"],row["source_id"]))})
        return choices

    async def async_step_allocation_pick(self,user_input=None):
        try:
            revision,rows=self._allocation_rows()
            scope=self._household_scope()
            if user_input is not None:
                key=user_input["object"]
                if scope!=self._allocation_scope or revision!=self._allocation_revision:
                    return self.async_abort(reason="configuration_changed")
                if key in ("new:actual","new:forecast"):
                    self._allocation_kind=key.split(":",1)[1]
                    self._allocation_id=uuid4().hex
                    self._allocation_opening=await self._allocation_sources(self._allocation_kind)
                    return await self.async_step_allocation_edit()
                if key.startswith("existing:") and key[9:] in rows and rows[key[9:]]==self._allocation_existing.get(key[9:]):
                    self._allocation_detail=rows[key[9:]]
                    return await self.async_step_allocation_detail()
                return self.async_abort(reason="configuration_changed")
            self._allocation_scope=scope
            self._allocation_revision=revision
            self._allocation_existing=rows
            choices={"new:actual":"Add actual allocation group","new:forecast":"Add forecast allocation group"}
            choices.update({"existing:"+key:" · ".join((row["title"],row["kind"],row["owner"],row["carrier"],row["unit"],row["start_at"],row["end_at"]))
                            for key,row in rows.items()})
            return self.async_show_form(step_id="allocation_pick",data_schema=vol.Schema({
                vol.Required("object"):vol.In(choices)}))
        except (ValueError,TypeError,AttributeError,KeyError):
            return self.async_abort(reason="configuration_unavailable")

    async def async_step_allocation_detail(self,user_input=None):
        if user_input is not None:
            return self.async_abort(reason="allocation_view_complete")
        row=self._allocation_detail
        scope=" · ".join(row[key] for key in ("site_id","currency","kind","owner","carrier","unit"))
        members="\n".join("- "+member["asset_id"]+" · "+member["source_id"] for member in row["members"])
        return self.async_show_form(step_id="allocation_detail",data_schema=vol.Schema({}),
            description_placeholders={"title":row["title"],"scope":scope,"start":row["start_at"],
                                      "end":row["end_at"],"members":members})

    async def async_step_allocation_edit(self,user_input=None):
        errors={}
        try:
            revision,_=self._allocation_rows()
            if self._household_scope()!=self._allocation_scope or revision!=self._allocation_revision:
                return self.async_abort(reason="configuration_changed")
            opening=self._allocation_opening
            if len({item["identity"]["source_id"] for item in opening.values()})<2:
                return self.async_abort(reason="no_allocation_choices")
            if user_input is not None:
                try:
                    keys=user_input["members"]
                    current=await self._allocation_sources(self._allocation_kind)
                    if len(keys)<2 or len(set(keys))!=len(keys) or any(
                            key not in opening or current.get(key)!=opening[key] for key in keys):
                        raise ValueError("Select distinct, still qualified allocation sources")
                    members=[opening[key]["identity"] for key in keys]
                    common=("owner","carrier","unit")
                    if len({row["source_id"] for row in members})!=len(members) or any(
                            any(row[k]!=members[0][k] for k in common) for row in members):
                        raise ValueError("Select one owner, carrier and unit")
                    if not user_input["confirmed_disjoint"]:
                        raise ValueError("Confirm disjoint allocation")
                    self._allocation_review_members={key:opening[key] for key in keys}
                    scope=self._allocation_scope
                    group={"group_id":self._allocation_id,"title":user_input["title"],
                           "site_id":scope["site"],"currency":scope["currency"],"kind":self._allocation_kind,
                           **{key:members[0][key] for key in common},
                           "start_date":user_input["start_date"],"end_date":user_input["end_date"],
                           "confirmed_disjoint":True,
                           "members":[{key:row[key] for key in ("asset_id","source_id")} for row in members]}
                    return await self._prepare({"allocation":group})
                except (ValueError,TypeError,AttributeError,KeyError):
                    errors["base"]="invalid_configuration"
            values=user_input or {}
            return self.async_show_form(step_id="allocation_edit",errors=errors,data_schema=vol.Schema({
                vol.Required("title",default=values.get("title","")):str,
                vol.Required("start_date",default=values.get("start_date",str(date.today()))):str,
                vol.Required("end_date",default=values.get("end_date","")):str,
                vol.Required("members",default=values.get("members",[])):SelectSelector(SelectSelectorConfig(
                    multiple=True,options=[{"value":key,"label":row["label"]} for key,row in opening.items()])),
                vol.Required("confirmed_disjoint",default=values.get("confirmed_disjoint",False)):bool}),
                description_placeholders={"kind":self._allocation_kind,"scope":self._allocation_scope["site"]})
        except (ValueError,TypeError,AttributeError,KeyError):
            return self.async_abort(reason="configuration_unavailable")

    async def _prepare(self,document):
        runtime=self._runtime()
        self._review_household_scope=(None if getattr(self,"_expert",False) or "reporting" in document
                                      else self._household_scope())
        self._kind,self._request=await _configuration_request(runtime,document)
        if self._review_household_scope is not None:
            scope=self._review_household_scope
            values=self._request.get("plan",self._request.get("config",self._request.get("group",self._request)))
            if (values.get("site",values.get("site_id"))!=scope["site"] or
                    values.get("currency",scope["currency"])!=scope["currency"] or
                    runtime.reporting_snapshot()!=scope):
                raise ValueError("Reporting scope changed; reopen the editor")
        method=getattr(runtime,METHODS[self._kind])
        before=await _current_configuration(runtime,self._kind,self._request)
        _verify_expert_baseline(self._kind,self._request,before,getattr(self,"_expert_original",None))
        if not getattr(self,"_expert",False):
            if self._kind=="recurring" and (before!=self._recurring_original or
                    self._request["expected_revision"]!=self._recurring_revision):
                raise ValueError("Recurring configuration changed; reopen the editor")
            if self._kind=="tariff" and (before!=_json([self._tariff_original] if self._tariff_original else []) or
                    self._request["expected_revision"]!=self._tariff_revision):
                raise ValueError("Tariff configuration changed; reopen the editor")
            if self._kind=="counter" and self._request["expected_revision"]!=self._meter_revision:
                raise ValueError("Meter configuration changed; reopen the editor")
            if self._kind=="allocation" and (before is not None or self._request["expected_revision"]!=self._allocation_revision):
                raise ValueError("Allocation configuration changed; reopen the editor")
            if self._kind=="stock_minimum" and before!=self._minimum_item["minimum"]:
                raise ValueError("Stock minimum changed; reopen the editor")
            if self._kind=="condition":
                prior=self._condition_prior
                if before!=(prior["config"] if prior else None) or self._request["expected_revision"]!=(prior["revision"] if prior else 0):
                    raise ValueError("Condition changed; reopen the editor")
        self._review=await method(**self._request,preview=True)
        if self._review["before"]!=before or (self._review_household_scope is not None and
                runtime.reporting_snapshot()!=self._review_household_scope):
            raise ValueError("Configuration changed during review")
        self._review_runtime=runtime
        return await self.async_step_review()

    async def async_step_household_proposal(self,user_input=None):
        """One native review of the same qualified household proposal as the card."""
        if user_input is None:
            try:
                runtime=self._runtime()
                opening=runtime.reporting_snapshot()
                initial=not opening["site"] and not opening["currency"]
                suggested=await runtime.suggest_reporting_scope() if initial else opening
                if not suggested or not suggested["site"] or not suggested["currency"]:
                    return self.async_abort(reason="proposal_scope_required")
                scope={key:suggested[key] for key in ("site","currency")}
                catalog=await runtime.household_proposal_catalog(**scope)
                if runtime is not self._runtime() or runtime.reporting_snapshot()!=opening:
                    return self.async_abort(reason="configuration_changed")
                self._household_proposal=(runtime,opening,scope,initial,catalog)
                self._proposal_choices={
                    "tariffs":_household_proposal_choices(catalog["proposal"],PRICE_SCOPE),
                    "suppliers":_household_proposal_choices(catalog["supplier_proposal"],SUPPLIER_SCOPE),
                    "meters":_household_proposal_choices(catalog["meter_proposal"],METER_SCOPE_FIELDS,meter=True)}
            except (ValueError,TypeError,AttributeError,KeyError,HomeAssistantError):
                return self.async_abort(reason="configuration_unavailable")
        else:
            if not user_input.get("confirm"):
                return self.async_abort(reason="review_cancelled")
            try:
                runtime,opening,scope,initial,catalog=self._household_proposal
                if runtime is not self._runtime() or runtime.reporting_snapshot()!=opening:
                    return self.async_abort(reason="configuration_changed")
                picks={}
                for name,(choices,defaults,_) in self._proposal_choices.items():
                    tokens=user_input.get(name,defaults)
                    if (not isinstance(tokens,list) or len(set(tokens))!=len(tokens)
                            or any(token not in choices for token in tokens)):
                        raise ValueError("Select known proposal choices")
                    picks[name]=[choices[token]["request"] for token in tokens]
                if not initial and not any(picks.values()):
                    return self.async_abort(reason="review_cancelled")
                p,sp,mp=(catalog[key] for key in ("proposal","supplier_proposal","meter_proposal"))
                expected={"selected":reviewed_tariff_sources(p,p["fingerprint"],picks["tariffs"],
                              allow_empty=initial or bool(picks["suppliers"] or picks["meters"])),
                          "supplier_selected":reviewed_supplier_sources(sp,sp["fingerprint"],picks["suppliers"]),
                          "meter_selected":reviewed_meter_sources(mp,mp["fingerprint"],picks["meters"])}
            except (ValueError,TypeError,KeyError,AttributeError,HomeAssistantError):
                return self.async_abort(reason="configuration_changed")
            try:
                receipt=await runtime.confirm_tariff_proposal(**scope,expected_fingerprint=p["fingerprint"],
                    selections=picks["tariffs"],supplier_fingerprint=sp["fingerprint"],
                    supplier_selections=picks["suppliers"],meter_fingerprint=mp["fingerprint"],
                    meter_selections=picks["meters"],configure_reporting=initial,expected_reporting_scope=opening)
            except (ValueError,TypeError,KeyError,AttributeError,HomeAssistantError):
                # The existing cross-store transaction may have accepted
                # meters before an interrupted options update. Never replay.
                try:
                    counters=await runtime.invoke("counter_sources")
                    unchanged=(runtime is self._runtime() and runtime.reporting_snapshot()==opening
                        and runtime.entry.options.get("tariff_provider_revision",0)==p["provider_revision"]
                        and counters["revision"]==mp["provider_revision"])
                    return self.async_abort(reason="configuration_changed" if unchanged else "verification_pending")
                except (ValueError,TypeError,KeyError,AttributeError,HomeAssistantError):
                    return self.async_abort(reason="verification_pending")
            try:
                counters=await runtime.invoke("counter_sources")
                if (runtime is not self._runtime() or any(receipt.get(key)!=value for key,value in expected.items())
                        or receipt["revision"]!=p["provider_revision"]+int(any(expected.values()))
                        or counters["revision"]!=mp["provider_revision"]+len(expected["meter_selected"])
                        or not _proposal_readback_matches(runtime,scope,expected,receipt,counters)):
                    return self.async_abort(reason="verification_pending")
            except (ValueError,TypeError,KeyError,AttributeError,HomeAssistantError):
                return self.async_abort(reason="verification_pending")
            return self.async_abort(reason="configuration_saved")
        _,_,scope,_,_=self._household_proposal
        schema={}
        counts={key:0 for key in ("configured","manual","proposed","review","unavailable")}
        for name,(choices,defaults,statuses) in self._proposal_choices.items():
            for key,count in statuses.items():
                counts[key]+=count
            if choices:
                schema[vol.Optional(name,default=defaults)]=SelectSelector(SelectSelectorConfig(
                    options=[{"value":key,"label":row["label"]} for key,row in choices.items()],multiple=True))
        schema[vol.Required("confirm",default=False)]=bool
        return self.async_show_form(step_id="household_proposal",data_schema=vol.Schema(schema),
            description_placeholders={"site":scope["site"],"currency":scope["currency"],
                                      **{key:str(value) for key,value in counts.items()}})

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
                if (self._review_household_scope is not None and
                        runtime.reporting_snapshot()!=self._review_household_scope):
                    return self.async_abort(reason="configuration_changed")
                if self._kind=="counter" and not getattr(self,"_expert",False):
                    catalog,choices=await self._meter_catalog()
                    if (catalog["revision"]!=self._meter_revision or choices.get(self._meter_key)!=self._meter_item
                            or runtime.reporting_snapshot()!=self._review_household_scope):
                        return self.async_abort(reason="configuration_changed")
                    if self._meter_review_action:
                        key,action=self._meter_review_action
                        if self._meter_actions(self._meter_item,catalog).get(key)!=action:
                            return self.async_abort(reason="configuration_changed")
                    if self._meter_review_guard and not any(row["registry_id"]==self._meter_review_guard for row in catalog["validity_sources"]):
                        return self.async_abort(reason="configuration_changed")
                if self._kind=="allocation" and not getattr(self,"_expert",False):
                    current=await self._allocation_sources(self._allocation_kind)
                    revision,_=self._allocation_rows()
                    if (revision!=self._allocation_revision or runtime.reporting_snapshot()!=self._allocation_scope
                            or any(current.get(key)!=row for key,row in self._allocation_review_members.items())):
                        return self.async_abort(reason="configuration_changed")
                if self._kind=="condition" and not getattr(self,"_expert",False) and self._condition_review_choice:
                    key,selected=self._condition_review_choice
                    choices,carriers=await self._condition_catalog(self._condition_kind,
                        self._condition_prior["config"] if self._condition_prior else None)
                    carrier=self._request["config"].get("carrier")
                    if choices.get(key)!=selected or (self._condition_kind in ("actual_budget","forecast_budget","missing_valuation","period_summary")
                            and carrier and carrier not in carriers):
                        return self.async_abort(reason="configuration_changed")
                    if runtime.reporting_snapshot()!=self._review_household_scope:
                        return self.async_abort(reason="configuration_changed")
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
            labels={}
            if self._kind in ("tariff","condition","counter") or self._kind in SOURCE_OBJECTS:
                hidden.difference_update({"site_id","owner","asset_id"})
                labels={"site_id":"Site","owner":"Domain","asset_id":"Asset","registry_id":"Source ID"}
            if self._kind=="allocation":
                hidden.difference_update({"site_id","owner","asset_id","start_at","end_at"})
                labels={"site_id":"Site","owner":"Domain","asset_id":"Asset","source_id":"Source ID","start_at":"From","end_at":"Until"}
            def friendly(v):
                if isinstance(v,list):
                    return "\n\n".join(friendly(row) for row in v)
                if isinstance(v,dict):
                    return "\n".join(f"- {labels.get(key,key.replace('_',' ').capitalize())}: {friendly(item)}"
                                       for key,item in v.items() if key not in hidden)
                return str(v) if v is not None else "—"
            if self._kind=="stock_minimum" and getattr(self,"_minimum_review_title",None):
                return self._minimum_review_title+"\n\n"+friendly(value)
            title=getattr(self,"_source_title",None)
            return (title+"\n\n" if title and value is not None else "")+friendly(value)
        return self.async_show_form(step_id="review",data_schema=vol.Schema({
            vol.Required("confirm",default=False):bool}),
            description_placeholders={"before":display(self._review["before"]),
                                      "after":display(self._review["after"])})
