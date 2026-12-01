# E-Scooter-PWA

A **GPLv3** free-software Progressive Web App (PWA) that talks directly to an
electric scooter from the browser — no cloud account, no server, no vendor app.
It supports both the keyed **Tuya BLE** scooters and the keyless
**AOVO / Zydtech** scooters used by the AovoPRO and 365Scooter apps. Your
credentials and data stay on your device.

The goal: ride with a phone mounted on the handlebars and get a clean
speedometer, spoken speed call-outs, a speed warning, and a way to switch ride
mode — while still having a raw "Debug" view when you want to poke at the
scooter's datapoints.

## What it does

- **Ride dashboard** — a big GPS-speed hero with trip / max / average / elapsed
  time and your live GPS coordinates (📍 lat, lon) when tracking, unit toggle
  (**km/h · mph · m/s**) and live scooter read-outs (panel speed, battery,
  voltage, temperature, total distance, plus the scooter's own **trip
  distance** dp 5 and **trip time** dp 6). Two estimates are added: **remaining
  range** and **remaining time**, from the battery percentage blended with
  voltage, the active gear and the headlight state, with a 10% reserve (plus 5%
  when the light is on). Speed comes from the browser
  Geolocation API's own `coords.speed` (GNSS doppler) when available; otherwise
  it is estimated from position over a 30 s window. The scooter's panel speed
  (dp 2) is shown separately and never gates the GPS speed.
- **Voice announcements** — optional spoken speed every *N* seconds, with a
  choice of any speech voice the browser offers. Unlimited by default (leave the
  *times* box empty) so it loops forever every *N* seconds.
- **Speed warning** — flash/vibrate/toast when you go faster than a limit you
  set.
- **Wake lock** — a "Keep screen on" toggle under the speed hero prevents the
  phone from locking while riding.
- **Ride-mode switch** — 🚶 Walk / 🍃 Eco / 🛴 D / ⚡ S, straight from the main UI.
  Each gear shows its configured maximum speed under the button, in the app's
  current speed unit (Walk is fixed at 6 km/h). A collapsible **What the gears
  do** note explains the trade-offs (Eco is the eco-friendly gear; D is the drive
  mode, roughly 40% more energy than Eco; S is the sport mode, roughly twice as
  much; approximate observed figures, not reported by the scooter). The note
  quotes the Walk speed in the rider's chosen unit too. A **Disable Walk gear** toggle in Settings hides Walk per
  profile; it is on by default for the keyless three-gear scooter and off for
  the keyed one.
- **Lock & headlight** — 🔒 Locked / 🔓 Unlocked (dp 1) and 💡 On / 🔌 Off
  (dp 8) right on the Ride dashboard. A **Night light reminder** toggle per
  profile uses the phone's local time to suggest the headlight when you connect
  or unlock between 18:00 and 06:00; it is on by default. On the keyless
  scooter a warning under the controls makes clear that the software lock is
  **not** a security lock (the protocol is unencrypted and any app can unlock
  it) and that a physical lock should be used.
- **Cruise control** — a toggle for dp 13 on the Ride dashboard. dp 13 is the
  confirmed cruise-control enable setting. A collapsible "How cruise control
  works" note below the toggles explains the official procedure: hold the
  throttle steady for ~5 s until two beeps, release it, and the scooter holds
  that speed; braking or twisting the throttle again cancels it.
- **Scooter model & protocol** — pick your scooter from a list of supported
  models in Settings. Each model carries its own connection protocol and
  per-mode speed ranges (currently **AOVO Pro S9 (Tuya, keyed)** and
  **AOVO / 365Scooter (Zydtech, keyless)**, both Eco 5–15, D 10–24, S 20–31).
  The choice is stored on the profile and drives the sliders below; automatic
  GATT detection is the default, so an unmodified profile usually just works.
- **Speed limits** — on the keyed Tuya scooter, set the Eco / D / S maximum
  speed (km/h) in Settings (datapoints 101 / 102 / 103) with a slider per mode,
  confined to that mode's range taken from the selected model (AOVO Pro S9:
  Eco 5–15, D 10–24, S 20–31). The sliders follow the live dp 101/102/103
  reports, so they show what the scooter actually has, not the model defaults.
  The range is shown in each mode's label. The model's range is only the
  default: **Custom speed ranges** in Settings lets you set your own minimum and
  maximum per mode (1–60 km/h) for a scooter whose real limit differs, or to
  test a value the model notes do not list. The scooter still enforces its own
  physical maximum, and the raw Debug datapoint sender remains for one-off exact
  values. On the keyless scooter the
  manufacturer only documents the **S (top speed)** limit as changeable, so
  our Settings expose a single **S limit** slider for that scooter. The
  protocol also carries Eco and D limits and the open-source AovoControl app
  sends all three, but this firmware is not known to honour Eco/D, so we do not
  promise them.
- **S limit & controller response (keyless)** — the S limit slider uses the
  model's S range (20–31 km/h on the AOVO Pro S9 / keyless profile) unless
  **Custom speed ranges** is enabled, in which case it uses your own bounds.
  The value is written the way the official app does it: controller register
  `0x20` (km/h × 10) plus the display's own speed-limit command
  (`5A FA 03 01 <value> A5 AF`). It only counts as saved when the display
  reports the new value back. Acceleration and brake response 1–10
  (motor-controller registers `0x09` / `0x0A`, 1 = soft, 10 = sharp) are read
  when Settings opens and cached per profile so the sliders are not blank
  offline. The raw value is decoded with `round(raw / 3000)`, the same mapping
  the reference app uses; truncating it showed one level lower. They are
  written in UF mode and mirrored to the display with the official
  `5A FA <fn> 01 <value> A5 AF` command (function 1 = acceleration, 2 = brake),
  because the register write alone did not make the scooter use the new value.
  There is no combined "Save settings" button: changing a slider applies that
  value immediately. This firmware does not relay the controller's `0x17` write
  reply, so the app re-reads the controller's parameter block and only reports
  the value as applied when that read-back matches; otherwise it was still sent.
  This is refused while the scooter is moving.
- **Start mode** — choose how the scooter pulls away (dp 16) right on the Ride
  dashboard: start directly on the throttle, or run/push to start.
- **Panel units** — switch the speed unit shown on the scooter's *own* display
  between km/h and mph (dp 11), on the Ride dashboard. Independent of the app's
  speed unit.
- **Auto-off time** — how long the scooter stays on when idle before going
  offline (dp 104, 5–90 minutes, default 60).
- **Debug view** — the raw datapoint controls, a manual datapoint sender, a
  button to dump every known datapoint to a timestamped JSON file, and a
  diagnostics log. Values sent from here are passed through unchanged: no
  range check, no clamping, no read-back gate, so you can test whether the
  scooter accepts a value that the normal controls refuse. It is **hidden by
  default**: tap the version number in the header five times to reveal it, and
  another five times to hide it again.
- **Multiple scooters** — keep a list of profiles and switch between them in the
  UI; each profile can filter the Bluetooth chooser by device-name prefix.
- **Offline last-seen state** — the last values each scooter reported are kept in
  the browser (IndexedDB), so when you are not connected the dashboard still
  shows them, labelled with the time they were last seen.
- **Backup** — export every scooter (credentials, name filter, speed limits) plus
  your app settings to one JSON file, and import it back on another device.

## Why

Scooters are normally only controllable through the vendor app and often a
cloud account. This project instead speaks the local **BLE protocol** from the
browser (Web Bluetooth), so it works offline, keeps your credentials in
`localStorage`, and can show you the data the official app hides.

It was written for a Tuya BLE **v4** scooter (YFS-Z1 / AOVO class), but it also
implements the older **v3** GATT generation and the keyless AOVO/Zydtech
protocol (GATT `F1F0` / `F2F0`, MODBUS CRC16 frames) used by the AovoPRO app.

## Quick start

```
cd source && python3 -m http.server 8080      # serve the PWA
```

Web Bluetooth needs a **secure context** — `localhost`, an `adb reverse` tunnel,
or HTTPS. Then:

1. Open the page in Chrome/Edge on Android or desktop.
2. Tap **Connect to scooter** and pick your scooter.
3. For a **Tuya** scooter, open **Settings → Credential** and either **load your
   scooter's JSON** from the Tuya IoT platform (<https://iot.tuya.com/> — there
   is a step-by-step guide in the app) or enter `local_key` / `device_id` /
   `uuid` by hand. For a keyless **AOVO / Zydtech** scooter there is nothing to
   enter: select the keyless model (or leave protocol detection on auto).

Sending commands is armed by default. The controls on the Ride dashboard and in
Settings send straight to the scooter; only the raw **Debug** controls ask for a
confirmation before each send.

## Safety

Confirmed commands really go to the scooter and **can unlock, move or change the
speed** of a vehicle. Only send datapoints you understand, and disconnect first
when in doubt. See the notice in the Debug view.

## Documentation

- [`implementation.md`](implementation.md) — what's in each directory, features
  in detail, and how to run/develop it.
- [`how-it-works.md`](how-it-works.md) — the reverse-engineered Tuya BLE
  protocol notes.

## License

GPLv3 — see [`LICENSE`](LICENSE). The app also shows its source repository
(GitHub) and this license at the bottom of the Settings sheet.
