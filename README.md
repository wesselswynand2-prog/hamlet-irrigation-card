# Hamlet Irrigation Card

Home Assistant dashboard card for the **Hamlet Elektries ESP32 irrigation controller**, made for phones.

- **Animated estate view**: borehole filling the dam, pump house (impeller spins), filter (drips while flushing), main line and field plots with sprinklers that spray when a zone waters. A sheep and a cow wander along the hill while a pump or the borehole runs. The sky follows the time of day (sun, dusk, stars and moon), and rain clouds show during a rain delay.
- **Now**: countdown ring for the zone that is watering, the whole run time left, and a big **Stop all** button while anything runs. When idle, it shows the next run.
- **Tabs** with large touch targets:
  - **Water**: zone tiles (tap to start for the *Manual run time*, tap again to stop), Program A/B, Flush filter, Pump only.
  - **Dam**: big on/off button for the borehole pump with a countdown, and its timer (start time, days, run time).
  - **Schedule**: schedules on/off, rain delay, manual run time, programs A and B.
  - **Settings**: filter flush, pump and valve timing, system and firmware update.
- Finds the controller automatically, so no setup is needed. Light vibration on button taps where the phone supports it.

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
| `scene` | `true` | `false` hides the animated estate picture |
| `tab` | `zones` | Tab to open on: `zones`, `dam`, `schedule` or `settings` |
| `logo` | built-in Hamlet Elektries logo | Another logo URL, e.g. `/local/client-logo.png`, or `none` to hide |
| `brand` | – | Text shown instead of a logo when `logo: none` |
| `show_controls` | `true` | `false` = view-only card for clients (no buttons, no settings) |
| `show_settings` | `true` | Show the Schedule and Settings tabs |
| `confirm_start` | `false` | Ask before starting a zone from its tile |

Rename zones once in HA (Settings → Devices → the controller → each *Zone* switch), and the card, the history and the logbook all use those names.

## Requirements
Hamlet irrigation firmware 1.1.0 or later, connected to the same MQTT broker as Home Assistant.

© Hamlet Elektries
