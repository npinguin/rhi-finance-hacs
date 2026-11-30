"""Read-only diagnostics; no balances, costs, identities or purchase details."""
import json
from pathlib import Path


async def async_get_config_entry_diagnostics(hass, entry):
    version = await hass.async_add_executor_job(
        lambda: json.loads(Path(__file__).with_name("manifest.json").read_text())["version"])
    from .frontend import ux_diagnostics
    runtime=entry.runtime_data
    health=runtime.status()
    enabled=sum(row["enabled"] for row in runtime.counter_config["sources"])
    claims=runtime.water_authority_claims()
    conflicts=sum(runtime.water_authority_review(row,claims.get(row["registry_id"]))
                  for row in runtime.counter_config["sources"])
    available=sum(not runtime.water_authority_review(row,claims.get(row["registry_id"]))
                  and runtime.counter_measurement(row,hass.states.get(entity_id)) is not None
                  for entity_id,row in runtime.counter_bindings.items())
    return {"ux": ux_diagnostics(hass, entry), "identity":{"domain":"rhi_finance","version":version},
            "health":health,"configuration":{"mode":"pilot"},
            "source_readiness":{"configured_enabled_counters":enabled,
                                "water_authority_review_count":conflicts,
                                "unbound_enabled_counters":max(0,enabled-health["active_counter_count"]),
                                "available_bound_counters":available,
                                "unavailable_bound_counters":max(0,health["active_counter_count"]-available),
                                "selected_supplier_count":len(entry.options.get("supplier_sources",[])),
                                "supplier_missing_or_rejected_count":runtime.supplier_missing_count,
                                "supplier_review_error_count":len(runtime.supplier_errors)},
            "build_handoff":{"foundation_required":False},
            "execution":{"automatic_ingestion":health["automatic_ingestion"],"phase_seconds":{key:round(value,4) for key,value in runtime.timings.items()}},"publication":{"contract":"native_finance_candidate","cutover_ready":False}}
