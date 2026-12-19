<img src="custom_components/atmosphere/brand/icon.png" width="84" alt="Atmosphere">

# Atmosphere for Home Assistant

Nine bundled skies follow your weather entity and the sun. Preview rain or snow in the control panel without changing the actual weather source. Set separate day and night brightness, choose where effects appear and reduce motion on a wall display.

## Install using Home Assistant Marketplace

[Open Atmosphere in Home Assistant Marketplace](https://my.home-assistant.io/redirect/hacs_repository/?category=integration&owner=henrikas225-sys&repository=ha-atmosphere)

1. Open the link above as an administrator in Home Assistant 2026.11 or later. If the project is missing, use **Settings → Marketplace → Add from link** and paste [https://github.com/henrikas225-sys/ha-atmosphere](https://github.com/henrikas225-sys/ha-atmosphere). Choose **Integration** if prompted.
2. Select **Install** and confirm setup. If you closed setup, open **Settings → Devices & services → Add integration → Atmosphere**.
3. Refresh your browser or reopen Companion and open **Settings → Devices & services → Atmosphere → Configure → Open settings**. The panel (`/atmosphere`) is hidden from the sidebar by default, including on upgrade. Enable **Show in sidebar** and save to restore the shortcut without restarting. The integration registers its own frontend. No ZIP extraction or manual JavaScript registration is required.

For updates use **Settings → Updates**. Restart Home Assistant when prompted and refresh open clients.

Choose a weather entity in Atmosphere and save. Enable Sun for day and night detection. All nine skies are bundled.

## Only for users replacing the old manual panel

Back up the current configuration and note your settings first. Remove only the previous Atmosphere entry under `panel_custom` and its old JavaScript resource in Dashboards. Remove any legacy dynamic-sky resource or card. Restart before setting up the integration. Reapply your preferences in Atmosphere. The old settings dashboard is not imported or used and can be kept for rollback. Never enable both versions together.

## Controls and privacy

- **Overview** previews scenes in automatic mode. Turn automatic mode off to pin a scene. Uploading replaces the selected scene after saving. Restore returns it to its original image.
- **Dashboards** controls Lovelace backgrounds. New dashboards are enabled by default.
- **Devices** applies only to the current browser profile. Static keeps the weather effects but removes motion. **Photo Only** keeps the weather-dependent image, brightness and custom artwork without creating effect layers or crossfades (recommended for low-powered wall panels such as NSPanel Pro). Off restores the theme and stops Atmosphere's dashboard observers, subscriptions and scheduled work on that browser.
- Shared settings and uploaded backgrounds are visible to signed-in HA users. Only admins can save shared changes. Store only non-sensitive images. Combined custom artwork is limited to 600,000 encoded characters. HA manages settings in its own storage.
- The frontend depends on HA dashboard DOM structure. Updates to HA can require adjustments. Restart Core after removal and reload open clients.
