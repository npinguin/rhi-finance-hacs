"""Native HA Finance pilot entry; no automatic source or legacy ledger mutation."""
DOMAIN = "rhi_finance"



def _validate_config(config):
    from homeassistant.helpers import config_validation as cv
    return cv.config_entry_only_config_schema(DOMAIN)(config)


CONFIG_SCHEMA = _validate_config


async def async_setup(hass, config):
    from .ha_runtime import register_services
    from .frontend import async_register_frontend
    register_services(hass)
    await async_register_frontend(hass)
    return True


async def async_setup_entry(hass, entry):
    from time import perf_counter
    from .ha_runtime import Runtime
    started=perf_counter()
    entry.runtime_data = Runtime(hass, entry)
    await entry.runtime_data.start()
    phase=perf_counter()
    await hass.config_entries.async_forward_entry_setups(entry, ["sensor","binary_sensor"])
    entry.runtime_data.timings["platform_forward_s"]=perf_counter()-phase
    from .frontend import async_setup_ux
    phase=perf_counter()
    async_setup_ux(hass, entry)
    entry.runtime_data.timings["ux_setup_s"]=perf_counter()-phase
    entry.runtime_data.timings["config_entry_setup_s"]=perf_counter()-started
    return True


async def async_unload_entry(hass, entry):
    return await hass.config_entries.async_unload_platforms(entry, ["sensor","binary_sensor"])
