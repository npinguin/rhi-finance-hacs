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
    return {"ux": ux_diagnostics(hass, entry), "identity":{"domain":"rhi_finance","version":version},
            "health":health,"configuration":{"mode":"pilot"},
            "source_readiness":{"configured_enabled_counters":enabled,
                                "unbound_enabled_counters":max(0,enabled-health["active_counter_count"]),
                                "selected_supplier_count":len(entry.options.get("supplier_sources",[])),
                                "supplier_review_error_count":len(runtime.supplier_errors)},
            "build_handoff":{"foundation_required":False},
            "execution":{"automatic_ingestion":health["automatic_ingestion"]},"publication":{"contract":"native_finance_candidate","cutover_ready":False}}
