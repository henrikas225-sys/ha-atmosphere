# Atmosphere for Home Assistant

Nine bundled skies follow your weather entity and the sun. Preview rain or snow in the sidebar without changing the actual weather source. Set separate day and night brightness, choose where effects appear and reduce motion on a wall display.

## Installation

1. Download the tagged source ZIP and extract it. Copy only `custom_components/atmosphere` into your HA configuration directory under `custom_components/`. Verify that `custom_components/atmosphere/manifest.json` exists.
2. Restart Home Assistant Core. Open **Settings → Devices & services → Add integration → Atmosphere** and confirm.
3. Refresh the browser or reopen Companion. Open **Atmosphere** in the sidebar, select a weather entity and save. Use the Sun integration for day and night detection.

The repository uses the HACS integration layout. Once the repository is accessible to HACS, add its GitHub URL as a custom repository of type Integration, download and restart. For private installations use the manual ZIP path. For manual upgrades replace only the integration directory, restart and refresh clients.

## Moving from the standalone panel

Back up the current configuration and note your settings first. Remove only the previous Atmosphere entry under `panel_custom` and its old JavaScript resource in Dashboards. Remove any legacy dynamic-sky resource or card. Restart before setting up the integration. Reapply your preferences in Atmosphere. The old settings dashboard is not imported or used and can be kept for rollback. Never enable both versions together.

## Controls and privacy

- **Overview** previews scenes in automatic mode. Turn automatic mode off to pin a scene. Uploading replaces the selected scene after saving. Restore returns it to its original image.
- **Dashboards** controls Lovelace backgrounds. New dashboards are enabled by default.
- **Devices** applies only to the current browser profile. Static retains the image without motion. Off restores the theme.
- Shared settings and uploaded backgrounds are visible to signed-in HA users. Only admins can save shared changes. Store only non-sensitive images. Combined custom artwork is limited to 600,000 encoded characters. HA manages settings in its own storage.
- The frontend depends on HA dashboard DOM structure. Updates to HA can require adjustments. Restart Core after removal and reload open clients.

Version 1.0.0 is an initial test build. Validate on a test instance before replacing a working standalone panel.
