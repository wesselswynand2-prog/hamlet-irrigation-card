# Hamlet Irrigation Card

Home Assistant dashboard card for the **Hamlet Elektries ESP32 8-zone irrigation controller**.

- Live system picture: pump, filter (shows flushing), main line and zone valves
- What's watering now, with a live countdown and progress for the zone and the whole run
- Zone tiles: tap to start a zone (for the *Manual run time*), tap again to stop
- Run program A or B, flush the filter, **Stop all**
- Schedules on/off, rain delay (24/48/72 h), next and last run
- *Programs & settings* drop-down: start time, days, water budget and minutes per zone for programs A and B; filter flush; pump and valve timing; firmware update
- Finds the controller automatically, so no setup is needed

![Preview](preview.png)

## Install (HACS)
1. HACS → ⋮ → **Custom repositories** → add `https://github.com/wesselswynand2-prog/hamlet-irrigation-card`, type **Dashboard**.
2. Search **Hamlet Irrigation Card** → Download → reload the browser.

## Add to a dashboard
```yaml
type: custom:hamlet-irrigation-card
```

### Options
| Option | Default | Description |
|---|---|---|
| `name` | device name in HA | Title shown top right |
| `controller` | auto | 4-character ID from the entity ids (`irrigation_xxxx_…`); only needed with more than one controller |
| `zones` | all | Show only the first N zones (default: as many as the controller has) |
| `zone_names` | zone switch names | List of names, e.g. `[Front lawn, Roses, Veg garden]` |
| `logo` | built-in Hamlet Elektries logo | Another logo URL, e.g. `/local/client-logo.png`, or `none` to hide |
| `brand` | – | Text shown instead of a logo when `logo: none` |
| `show_controls` | `true` | `false` = view-only card for clients (no buttons, no settings) |
| `show_settings` | `true` | Show the *Programs & settings* drop-down |
| `confirm_start` | `false` | Ask before starting a zone from its tile |

Rename zones once in HA (Settings → Devices → the controller → each *Zone* switch), and the card, the history and the logbook all use those names.

## Requirements
Hamlet irrigation firmware 1.1.0 or later, connected to the same MQTT broker as Home Assistant.

© Hamlet Elektries
