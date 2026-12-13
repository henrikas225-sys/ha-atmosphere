"""Atmosphere background settings and sidebar panel."""
import asyncio
from pathlib import Path

import voluptuous as vol

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.helpers.storage import Store

DOMAIN = "atmosphere"
MODULE = "/atmosphere-assets/atmosphere.js"
EVENT = "atmosphere_updated"


def bounded(low, high):
    return vol.All(vol.Any(int, float), vol.Range(min=low, max=high))


SETTINGS = vol.Schema({
    "entity": vol.Match(r"^weather\.[a-z0-9_]+$"),
    "auto": bool,
    "selected": vol.All(int, vol.Range(min=0, max=8)),
    "enabled": bool,
    "animated": bool,
    "day_brightness": bounded(0.15, 1.1),
    "night_brightness": bounded(0.15, 1),
    "intensity": bounded(0, 2),
    "speed": bounded(0.25, 2),
    "transition": bounded(0, 12),
    "quality": vol.In(["Low", "Balanced", "High"]),
    "off": vol.All([vol.All(str, vol.Length(max=256))], vol.Length(max=500)),
    "art": {vol.Optional(vol.Match(r"^[0-8]$")): vol.Match(r"^data:image/webp;base64,[A-Za-z0-9+/]+=*$")},
}, required=True)


@websocket_api.websocket_command({vol.Required("type"): "atmosphere/get"})
def get_settings(hass, connection, msg):
    """Return only settings intended for all dashboard users."""
    connection.send_result(msg["id"], hass.data[DOMAIN]["current"])


@websocket_api.websocket_command({
    vol.Required("type"): "atmosphere/save",
    vol.Required("revision"): int,
    vol.Required("settings"): SETTINGS,
})
@websocket_api.require_admin
@websocket_api.async_response
async def save_settings(hass, connection, msg):
    """Reject stale edits and publish only after storage succeeds."""
    state = hass.data[DOMAIN]
    if sum(map(len, msg["settings"]["art"].values())) > 600000:
        connection.send_error(msg["id"], "size", "Use a smaller background.")
        return
    async with state["lock"]:
        if msg["revision"] != state["current"]["revision"]:
            connection.send_error(msg["id"], "conflict", "Settings changed. Reload first.")
            return
        data = {"revision": msg["revision"] + 1, "settings": msg["settings"]}
        await state["store"].async_save(data)
        state["current"] = data
        connection.send_result(msg["id"], {"revision": data["revision"]})
        hass.bus.async_fire(EVENT, {"revision": data["revision"]})


async def async_setup_entry(hass, entry):
    """Register one shared module for the panel and dashboards."""
    store = Store(hass, 1, DOMAIN)
    current = await store.async_load() or {"revision": 0, "settings": {}}
    url = MODULE + "?v=1.0.0"
    if DOMAIN not in hass.data:
        await hass.http.async_register_static_paths([
            StaticPathConfig(MODULE, str(Path(__file__).with_name("atmosphere.js")), False)
        ])
        hass.data[DOMAIN] = {"store": store, "lock": asyncio.Lock(), "current": current}
        websocket_api.async_register_command(hass, get_settings)
        websocket_api.async_register_command(hass, save_settings)
    await panel_custom.async_register_panel(
        hass=hass, frontend_url_path=DOMAIN, webcomponent_name="atmosphere-panel",
        sidebar_title="Atmosphere", sidebar_icon="mdi:weather-partly-cloudy",
        module_url=url, embed_iframe=False, require_admin=False,
    )
    frontend.add_extra_js_url(hass, url)
    return True
