"""Set up a single Atmosphere instance."""
import voluptuous as vol

from homeassistant import config_entries
from homeassistant.core import callback
from . import DOMAIN


class AtmosphereConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if user_input is None:
            return self.async_show_form(step_id="user")
        return self.async_create_entry(title="Atmosphere", data={})

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return PanelOptionsFlow()


class PanelOptionsFlow(config_entries.OptionsFlow):
    """Offer the existing manager and a global sidebar preference."""

    async def async_step_init(self, user_input=None):
        options = self.config_entry.options
        if user_input is not None:
            return self.async_create_entry(title="", data={**options, **user_input})
        return self.async_show_form(
            step_id="init",
            data_schema=vol.Schema({
                vol.Required("show_in_sidebar", default=options.get("show_in_sidebar", False)): bool,
            }),
        )
