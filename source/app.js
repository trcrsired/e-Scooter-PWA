// -------------------------
// 0. Version — the single source of truth for "is the browser running the
//    latest build?". Bump this on EVERY change; it is shown in the app bar.
// -------------------------
const APP_VERSION = "0.7.81";

// -------------------------
// 1. Localization dictionary
// -------------------------
const i18n = {
  en: {
    title: "e-Scooter",
    connect: "Connect to scooter",
    disconnect: "Disconnect",
    status_idle: "Not connected",
    status_scanning: "Scanning for a device…",
    status_selected: name => `Selected ${name}`,
    status_connGatt: "Connecting (GATT)…",
    status_handshake: "Handshaking…",
    status_connected: name => `Connected to ${name}`,
    status_disconnected: "Disconnected",
    failed: err => `Failed: ${err}`,
    status_cancelled: "No device selected — tap Connect and choose your scooter. Wake it up and make sure it isn't already connected to another phone or the official app.",
    bt_off: "Bluetooth is off, unavailable, or access was denied. Turn Bluetooth on and allow the browser access, then try again.",
    bt_unsupported: "Web Bluetooth isn't available here. Use Chrome/Edge on Android or desktop, served over HTTPS (or localhost).",
    bt_gesture: "The browser blocked the device chooser. Tap Connect again.",
    settings: "Settings",
    settings_hint: "Credentials come from the Tuya cloud. Enter them here (stored only in this browser).",
    key_label: "Local key",
    devid_label: "Device ID",
    uuid_label: "Device UUID",
    save: "Save",
    saved: "Saved",
    last_seen: when => `Offline \u2014 showing the last state seen ${when}`,
    sent: "Sent to scooter",
    missing: "Fill in local key, device ID and UUID",
    wasm_ok: "crypto module loaded",
    wasm_missing: "tuya_crypto.wasm not found — run the build in cpp/",
    section_controls: "Controls",
    section_status: "Status",
    section_datapoints: "Datapoints",
    write_notice: "Live mode: every change you confirm here is sent to the scooter. Only adjust settings you understand — the scooter can move, unlock, or change speed. When in doubt, disconnect first.",
    arm_label: "Enable sending commands",
    arm_hint: "Off: the app only reads. On: controls become live and can change the scooter.",
    controls_empty: "Connect to the scooter to load its controls.",
    read_only: "read-only",
    writable: "writable",
    send: "Send",
    confirm_title: "Send to scooter?",
    confirm_body: (dp, val) => `datapoint ${dp} → ${val}`,
    confirm_send: "Send",
    confirm_cancel: "Cancel",
    manual_title: "Manual datapoint",
    manual_hint: "Advanced: send a raw datapoint by id, type and value.",
    manual_id: "DP id",
    manual_type: "Type",
    manual_value: "Value",
    manual_send: "Send",
    query_status: "Query scooter state",
    dump_dps: "Dump datapoints (JSON)",
    dump_done: n => `Dumped ${n} datapoint(s)`,
    diagnostics: "Diagnostics",
    clear_log: "Clear log",
    copy_log: "Copy log",
    copied: "Copied",
    on: "On",
    off: "Off",
    tab_ride: "Ride",
    tab_debug: "Debug",
    dev_on: "Debug mode enabled",
    dev_off: "Debug mode hidden",
    ride_scooter: "Scooter",
    trip: "Trip",
    max: "Max",
    avg: "Avg",
    time: "Time",
    gps_start: "Start tracking",
    gps_stop: "Stop tracking",
    gps_off: "GPS off",
    gps_waiting: "Acquiring GPS…",
    gps_tracking: "Tracking",
    gps_error: "GPS error",
    gps_unsupported: "Geolocation isn't available in this browser/context.",
    announce_title: "Speed announcements",
    every_s: "every (s)",
    times: "times (0 = unlimited)",
    tts_off: "Voice off",
    tts_on: (n, m) => `Voice on · ${n}s` + (m > 0 ? " × " + m : " · unlimited"),
    tts_unavailable: "Speech synthesis unavailable",
    batt: "Battery",
    volt: "Voltage",
    temp: "Temp",
    est_range: "Estimated range",
    est_time: "Estimated time",
    odo: "Odometer",
    panel_speed: "Scooter speed",
    scooter_trip: "Scooter trip",
    scooter_time: "Scooter time",
    dp_lock: "lock",
    dp_panel_speed: "panel speed",
    dp_battery: "battery",
    dp_headlight: "headlight",
    dp_odometer: "total distance",
    dp_gear: "ride mode (gear)",
    dp_start_mode: "start mode",
    dp_panel_unit: "panel units",
    dp_temp: "temperature",
    dp_voltage: "voltage",
    dp_speed_eco: "Eco speed limit",
    dp_speed_d: "D speed limit",
    dp_speed_s: "S speed limit",
    dp_offline: "auto-off time",
    dp_trip_dist: "trip distance",
    dp_trip_time: "trip time",
    dp_cruise: "cruise",
    wake_label: "Keep screen on",
    wake_unsupported: "Wake Lock not supported here",
    mode_walk: "Walk",
    mode_eco: "Eco",
    mode_d: "D",
    mode_s: "S",
    mode_unknown: v => `Mode ${v}`,
    arm_needed: "Turn on \u201cEnable sending commands\u201d in Debug to change the mode.",
    gear_applied: v => `Scooter confirmed ${v}`,
    gear_rejected: v => `Scooter did not switch (still ${v})`,
    lock_locked: "Locked",
    lock_unlocked: "Unlocked",
    lock_unknown: "Lock state unknown",
    lock_applied: v => `Lock confirmed: ${v}`,
    lock_rejected: v => `Lock not applied (still ${v})`,
    light_on: "Headlight on",
    light_off: "Headlight off",
    light_unknown: "Headlight state unknown",
    light_on_label: () => `\ud83d\udca1 ${t.light_on}`,
    light_off_label: () => `\ud83d\udd0c ${t.light_off}`,
    light_applied: v => `Headlight confirmed: ${v}`,
    light_rejected: v => `Headlight not applied (still ${v})`,
    light_night_hint: "It's dark outside \u2014 turn on the headlight?",
    keyless_lock_warn: "\u26a0 The lock on this keyless scooter is not a security lock. Its protocol is unencrypted, so anyone with this app or the official app can unlock it. Use a real physical lock.",
    cruise_label: "Cruise",
    cruise_on: "Cruise on",
    cruise_off: "Cruise off",
    cruise_applied: v => `Cruise confirmed: ${v}`,
    cruise_rejected: v => `Cruise not applied (still ${v})`,
    cruise_help_title: "How cruise control works",
    cruise_help_body: "Hold the throttle steady for about 5 seconds: two beeps mean cruise control is engaged and you can release the throttle, and the scooter keeps the current speed. Braking or twisting the throttle again cancels it. Only use it on simple, quiet roads. The Cruise button above switches the feature on or off.",
    gear_help_title: "What the gears do",
    gear_help_body: walk => `Walk is the ${walk} walking-assist mode: it is meant for walking beside the scooter, the headlight may flash as a warning, and it is not an economy mode. Eco (eco-friendly) has the softest acceleration and the lowest top speed, so it uses the least energy. D is the drive mode: stronger acceleration and a higher top speed than Eco, and roughly 40% more energy than Eco. S is the sport mode: the sharpest acceleration and the highest top speed, and roughly twice the energy of Eco (about 100% more). These are approximate observed differences, not values the scooter reports; actual range also depends on speed, hills, rider weight and tyre pressure.`,
    bt_name_label: "Bluetooth name filter",
    bt_name_note: "Only devices whose name starts with this appear in the chooser.",
    bt_name_prompt_title: "Remember this scooter?",
    bt_name_prompt_body: (name, cur) => cur
      ? `Connected to \u201c${name}\u201d, but this profile filters \u201c${cur}\u201d. Use \u201c${name}\u201d instead?`
      : `Connected to \u201c${name}\u201d. Save it as this profile's Bluetooth name filter so next time the chooser is simpler?`,
    bt_name_prompt_save: "Save name",
    bt_name_prompt_skip: "Not now",
    bt_name_saved: name => `Saved Bluetooth name \u201c${name}\u201d`,
    credential_title: "Credential",
    about_title: "About",
    about_repo_label: "Source code",
    about_license_label: "License",
    about_license_name: "GNU GPL v3.0",
    about_version_label: "Version",
    lang_title: "Language",
    lang_label: "Interface language",
    voice_label: "Speech voice",
    voice_default: "Default voice",
    device_title: "Scooter",
    device_name_label: "Scooter name",
    model_label: "Scooter model",
    model_note: "Sets the connection protocol and the per-mode speed ranges used by the sliders below.",
    custom_range_label: "Custom speed ranges",
    custom_range_note: "Use your own minimum and maximum for the speed sliders instead of the model's documented range. The scooter still enforces its own physical limit.",
    custom_range_mode: name => `${name} range (km/h)`,
    range_km_label: "Full-charge range in Eco (km)",
    range_km_note: "Used for the estimated remaining range. Set it to the distance you actually get from a full battery in Eco: the AOVO S9 comes in 20, 30 and 40 km versions (S9 Max more). The estimate blends the battery percentage with voltage and reserves 10%.",
    protocol_label: "Connection protocol",
    protocol_note: "Auto-detect checks the device's GATT services after connecting. Choose Tuya for the keyed scooter, or AOVO / Zydtech for the keyless 365Scooter.",
    protocol_auto: "Auto-detect",
    protocol_tuya: "Tuya BLE (keyed)",
    protocol_zydtech: "AOVO / Zydtech (keyless)",
    cred_zydtech: "No key is needed for the AOVO / Zydtech protocol. The app connects directly and speaks the same MODBUS-style frames as the AovoPRO / 365Scooter apps.",
    walk_hide_label: "Disable Walk gear",
    walk_hide_note: "Hide the Walk gear in the Ride selector. On by default for the keyless scooter, which only has Eco / D / S.",
    night_light_label: "Night light reminder",
    night_light_note: "Use the phone's local time to remind you to turn the headlight on when you connect or unlock after dark (18:00–06:00). On by default.",
    raw_title: "Raw BLE frame",
    raw_hint: "Debug only: send hex bytes to F1F1, or a literal AT command to F2F1. The normal controls above are safer.",
    raw_target_data: "Data F1F1",
    raw_target_cmd: "AT F2F1",
    raw_send: "Send raw",
    raw_invalid: "Enter an even number of hex digits, or an AT command",
    device_pick_label: "Imported scooter",
    import_label: "Load JSON config",
    cred_hint: "Preferred: import your scooter's JSON from the Tuya IoT platform —",
    cred_help: "How to get your scooter's JSON",
    cred_manual: "Or enter the credentials manually:",
    cred_steps: [
      "Open iot.tuya.com and sign in with the same Tuya / Smart Life account that owns the scooter.",
      "Go to Cloud \u2192 Development and open your project (create a free one if you don't have any).",
      "In the project, link the scooter under Devices \u2192 Link Device \u2192 choose it from the app account.",
      "Open the scooter \u2192 Device Details (or API Explorer \u2192 Device Details) and copy the JSON response — it contains device_id, uuid and local_key.",
      "Save that JSON to a file and load it above. If the file also has the product's function/status spec, the controls are built automatically.",
    ],
    import_ok: name => `Loaded ${name}`,
    import_none: "No device found in that file.",
    import_err: msg => `Import failed: ${msg}`,
    device_add: "Add",
    device_remove: "Remove",
    warn_title: "Speed warning",
    warn_above: "warn above",
    warn_off: "Speed warning off",
    warn_at: (v, u) => `Warn above ${v} ${u}`,
    warn_over: (v, u) => `\u26a0 Too fast \u2014 ${v} ${u}`,
    speed_title: "Speed limits",
    speed_note: "Maximum speed per riding mode, written to datapoints 101/102/103 (km/h). Drag each bar within its range; to write an exact or out-of-range value use the Debug datapoint sender.",
    speed_eco: r => `Eco \u2014 dp 101 (${r.min}\u2013${r.max} km/h)`,
    speed_d: r => `D \u2014 dp 102 (${r.min}\u2013${r.max} km/h)`,
    speed_s: r => `S \u2014 dp 103 (${r.min}\u2013${r.max} km/h)`,
    range_min: "min",
    range_max: "max",
    adv_title: "S limit & controller response (keyless)",
    adv_note: "Debug note: the S limit is written through controller register 0x20 plus the display's speed-limit command, and is confirmed only when the display reports the new value. Acceleration and brake response (1 = soft, 10 = sharp) are controller registers 0x09/0x0A mirrored with display commands; the app re-reads the parameter block to confirm them. A slider applies as soon as it is released. Stop the scooter first.",
    adv_accel: "Acceleration response",
    adv_brake: "Brake response",
    adv_limit: r => `S limit (${r.min}\u2013${r.max} km/h)`,
    adv_save: "Save settings",
    adv_limit_saved: "S limit saved",
    adv_limit_failed: "S limit not applied by the scooter",
    adv_ctrl_not_confirmed: "sent; the controller did not confirm",
    adv_saved: "Response saved",
    adv_accel_sent: "Acceleration sent",
    adv_brake_sent: "Brake sent",
    adv_no_change: "No change",
    adv_partial: "Saved; some values were not acknowledged",
    adv_not_confirmed: "The motor controller did not acknowledge the change",
    adv_reading: "Reading current values…",
    adv_read_failed: "Could not read the controller values",
    range_warn_title: "Change the allowed range?",
    range_warn_body: "You are changing the allowed speed range of a riding mode. Setting a high maximum can make the scooter go dangerously fast — beyond what it can safely brake or handle. Only change this if you know your scooter's limits. Continue?",
    range_warn_ok: "I understand \u2014 change it",
    range_warn_cancel: "Keep current range",
    start_title: "Start mode",
    scooter_ctl_title: "Scooter controls",
    start_label: "How the scooter starts from a standstill (dp 16)",
    start_direct: "Start directly (throttle)",
    start_run: "Run/push to start",
    start_sent: "Start mode sent",
    start_applied: v => `Start mode confirmed: ${v}`,
    start_rejected: v => `Start mode not applied (still ${v})`,
    panel_unit_title: "Panel units",
    panel_unit_label: "Speed unit shown on the scooter's own display (dp 11)",
    panel_unit_kmh: "km/h",
    panel_unit_mph: "mph",
    panel_unit_sent: "Panel unit sent",
    panel_unit_applied: v => `Panel unit confirmed: ${v}`,
    panel_unit_rejected: v => `Panel unit not applied (still ${v})`,
    offline_title: "Auto-off time",
    offline_label: "Idle time before the scooter powers off (dp 104, minutes, 5\u201390)",
    offline_save: "Send auto-off time",
    offline_sent: "Auto-off time sent",
    offline_saved: "Auto-off time saved",
    speed_save: "Send speed limits",
    speed_sent: "Speed limits sent",
    speed_saved: "Speed limits saved",
    export_label: "Export credentials & settings",
    export_btn: "Download backup JSON",
    export_note: "Saves every scooter (including its local key) and your app settings to one file. Keep it private.",
    export_ok: "Backup downloaded",
  },
  zh: {
    title: "电动滑板车",
    connect: "连接滑板车",
    disconnect: "断开连接",
    status_idle: "未连接",
    status_scanning: "正在扫描设备…",
    status_selected: name => `已选择 ${name}`,
    status_connGatt: "正在连接（GATT）…",
    status_handshake: "正在握手…",
    status_connected: name => `已连接到 ${name}`,
    status_disconnected: "已断开",
    failed: err => `失败：${err}`,
    status_cancelled: "未选择设备 —— 请点击连接并选择你的滑板车。请唤醒它，并确认它未连接到其他手机或官方 App。",
    bt_off: "蓝牙已关闭、不可用，或权限被拒绝。请打开蓝牙并允许浏览器访问后重试。",
    bt_unsupported: "此环境不支持 Web 蓝牙。请使用 Android 或桌面版 Chrome/Edge，并通过 HTTPS（或 localhost）访问。",
    bt_gesture: "浏览器阻止了设备选择器。请再次点击连接。",
    settings: "设置",
    settings_hint: "凭据来自涂鸦云，请在此手动填写（仅保存在本浏览器）。",
    key_label: "本地密钥",
    devid_label: "设备 ID",
    uuid_label: "设备 UUID",
    save: "保存",
    saved: "已保存",
    last_seen: when => `离线 \u2014 显示上次连接时的状态（${when}）`,
    sent: "已发送到滑板车",
    missing: "请填写本地密钥、设备 ID 与 UUID",
    wasm_ok: "加密模块已加载",
    wasm_missing: "未找到 tuya_crypto.wasm —— 请在 cpp/ 中构建",
    section_controls: "控制",
    section_status: "状态",
    section_datapoints: "数据点",
    write_notice: "实时模式：你确认的每次更改都会发送到滑板车。请只调整你理解的项目 —— 滑板车可能会移动、解锁或改变速度。不确定时请先断开连接。",
    arm_label: "启用命令发送",
    arm_hint: "关闭：仅读取。开启：控制项生效，可改变滑板车状态。",
    controls_empty: "连接滑板车后即可加载控制项。",
    read_only: "只读",
    writable: "可写",
    send: "发送",
    confirm_title: "发送到滑板车？",
    confirm_body: (dp, val) => `数据点 ${dp} → ${val}`,
    confirm_send: "发送",
    confirm_cancel: "取消",
    manual_title: "手动数据点",
    manual_hint: "高级：按 id、类型、数值发送原始数据点。",
    manual_id: "数据点 id",
    manual_type: "类型",
    manual_value: "数值",
    manual_send: "发送",
    query_status: "查询滑板车状态",
    dump_dps: "导出数据点（JSON）",
    dump_done: n => `已导出 ${n} 个数据点`,
    diagnostics: "诊断",
    clear_log: "清空日志",
    copy_log: "复制日志",
    copied: "已复制",
    on: "开",
    off: "关",
    tab_ride: "骑行",
    tab_debug: "调试",
    dev_on: "已开启调试模式",
    dev_off: "已隐藏调试模式",
    ride_scooter: "滑板车",
    trip: "里程",
    max: "最高",
    avg: "平均",
    time: "时间",
    gps_start: "开始定位",
    gps_stop: "停止定位",
    gps_off: "定位未开启",
    gps_waiting: "正在获取定位…",
    gps_tracking: "定位中",
    gps_error: "定位错误",
    gps_unsupported: "此浏览器/环境不支持定位。",
    announce_title: "语音播报",
    every_s: "间隔（秒）",
    times: "次数（0 = 不限）",
    tts_off: "语音关闭",
    tts_on: (n, m) => `语音开启 · ${n} 秒` + (m > 0 ? " × " + m : " · 不限次数"),
    tts_unavailable: "此环境不支持语音合成",
    batt: "电量",
    volt: "电压",
    temp: "温度",
    est_range: "预计续航",
    est_time: "预计时间",
    odo: "总里程",
    panel_speed: "面板车速",
    scooter_trip: "车辆单次里程",
    scooter_time: "车辆单次时长",
    dp_lock: "锁",
    dp_panel_speed: "面板车速",
    dp_battery: "电量",
    dp_headlight: "大灯",
    dp_odometer: "总里程",
    dp_gear: "骑行模式（挡位）",
    dp_start_mode: "启动方式",
    dp_panel_unit: "面板单位",
    dp_temp: "温度",
    dp_voltage: "电压",
    dp_speed_eco: "节能限速",
    dp_speed_d: "行驶限速",
    dp_speed_s: "运动限速",
    dp_offline: "自动关机时间",
    dp_trip_dist: "单次里程",
    dp_trip_time: "单次时长",
    dp_cruise: "定速巡航",
    mode_walk: "步行",
    wake_label: "保持屏幕常亮",
    wake_unsupported: "此处不支持屏幕常亮",
    mode_eco: "节能",
    mode_d: "行驶",
    mode_s: "运动",
    mode_unknown: v => `模式 ${v}`,
    arm_needed: "请先在调试页开启“启用发送命令”后再切换模式。",
    gear_applied: v => `滑板车已确认切换到 ${v}`,
    gear_rejected: v => `滑板车未切换（仍为 ${v}）`,
    lock_locked: "已锁",
    lock_unlocked: "已解锁",
    lock_unknown: "锁状态未知",
    lock_applied: v => `锁已确认：${v}`,
    lock_rejected: v => `锁未生效（仍为 ${v}）`,
    light_on: "大灯已开",
    light_off: "大灯已关",
    light_unknown: "大灯状态未知",
    light_on_label: () => `\ud83d\udca1 ${t.light_on}`,
    light_off_label: () => `\ud83d\udd0c ${t.light_off}`,
    light_applied: v => `大灯已确认：${v}`,
    light_rejected: v => `大灯未生效（仍为 ${v}）`,
    light_night_hint: "天黑了 \u2014 要打开大灯吗？",
    keyless_lock_warn: "\u26a0 这台无密钥滑板车的软件锁不是防盗锁。它的协议未加密，任何人用本应用或官方 App 都能解锁。请使用实体锁。",
    cruise_label: "定速巡航",
    cruise_on: "定速巡航已开",
    cruise_off: "定速巡航已关",
    cruise_applied: v => `定速巡航已确认：${v}`,
    cruise_rejected: v => `定速巡航未生效（仍为 ${v}）`,
    cruise_help_title: "定速巡航怎么用",
    cruise_help_body: "保持油门稳定约 5 秒：听到两声提示音表示定速巡航已开启，此时可以松开油门，车辆会保持当前速度。刹车或再次拧动油门会取消定速巡航。请仅在简单、空旷的路况下使用。上方的\u201c定速巡航\u201d按钮用于开启或关闭该功能。",
    gear_help_title: "各档位的作用",
    gear_help_body: walk => `步行档是 ${walk} 的助力模式，适合在旁边推行；前灯可能会闪烁作为提示，它并不是省电档。Eco（节能档）的加速最柔和、最高速度最低，因此最省电。D 档是行驶档：加速和最高速度都比节能档更强，耗电大约比节能档多 40%。S 档是运动档：加速最猛、最高速度最高，耗电大约是节能档的两倍（约多 100%）。这些是近似观察值，车辆本身不会报告这些数据；实际续航还受速度、坡道、体重和胎压影响。`,
    bt_name_label: "蓝牙名称过滤",
    bt_name_note: "选择滑板车时，只显示名称以此开头的设备。",
    bt_name_prompt_title: "记住这台滑板车？",
    bt_name_prompt_body: (name, cur) => cur
      ? `已连接设备名为“${name}”，但此配置过滤的是“${cur}”。改用“${name}”吗？`
      : `已连接到“${name}”。要把它保存为此配置的蓝牙名称过滤吗？这样下次选择更简单。`,
    bt_name_prompt_save: "保存名称",
    bt_name_prompt_skip: "暂不",
    bt_name_saved: name => `已保存蓝牙名称“${name}”`,
    credential_title: "凭据",
    about_title: "关于",
    about_repo_label: "源代码",
    about_license_label: "许可证",
    about_license_name: "GNU GPL v3.0",
    about_version_label: "版本",
    lang_title: "语言",
    lang_label: "界面语言",
    voice_label: "语音",
    voice_default: "默认语音",
    device_title: "滑板车",
    device_name_label: "滑板车名称",
    model_label: "滑板车型号",
    model_note: "决定连接协议以及下方滑块各模式的允许速度范围。",
    custom_range_label: "自定义速度范围",
    custom_range_note: "使用自定义的速度滑块最小/最大值，而不是车型文档中的范围。车辆本身仍会限制其物理极限。",
    custom_range_mode: name => `${name} 范围 (km/h)`,
    range_km_label: "节能档满电续航（km）",
    range_km_note: "用于估算剩余续航。请填写节能档满电实际能跑的里程：AOVO S9 有 20、30、40 km 等版本（S9 Max 更长）。估算会综合电量百分比与电压，并预留 10%。",
    protocol_label: "连接协议",
    protocol_note: "自动检测会在连接后查看设备的 GATT 服务。带密钥的滑板车选 Tuya，无密钥的 365Scooter 选 AOVO / Zydtech。",
    protocol_auto: "自动检测",
    protocol_tuya: "Tuya BLE（带密钥）",
    protocol_zydtech: "AOVO / Zydtech（无密钥）",
    cred_zydtech: "AOVO / Zydtech 协议不需要密钥。应用会直接连接，并使用与 AovoPRO / 365Scooter 相同的 MODBUS 风格帧。",
    walk_hide_label: "禁用步行档",
    walk_hide_note: "在骑行界面的档位选择中隐藏步行档。无密钥车型只有 Eco / D / S 三档，默认开启。",
    night_light_label: "夜间开灯提醒",
    night_light_note: "连接或在夜间（18:00–06:00）解锁时，用手机本地时间提醒你打开前灯。默认开启。",
    raw_title: "原始 BLE 帧",
    raw_hint: "仅调试用：向 F1F1 发送十六进制字节，或向 F2F1 发送 AT 命令。正常控制请使用上方控件。",
    raw_target_data: "数据 F1F1",
    raw_target_cmd: "AT F2F1",
    raw_send: "发送原始帧",
    raw_invalid: "请输入偶数个十六进制数字，或 AT 命令",
    device_pick_label: "已导入的滑板车",
    import_label: "加载 JSON 配置",
    cred_hint: "推荐：从涂鸦 IoT 平台导入滑板车的 JSON ——",
    cred_help: "如何获取滑板车 JSON",
    cred_manual: "或手动填写凭据：",
    cred_steps: [
      "打开 iot.tuya.com，用拥有该滑板车的涂鸦 / 智能生活账号登录。",
      "进入 云开发 \u2192 Development，打开你的项目（没有就免费新建一个）。",
      "在项目里关联滑板车：Devices \u2192 Link Device \u2192 从 App 账号中选择它。",
      "打开滑板车 \u2192 Device Details（或 API Explorer \u2192 Device Details），复制返回的 JSON —— 其中包含 device_id、uuid 与 local_key。",
      "把该 JSON 保存成文件后在此加载。若文件还包含产品的 function/status 定义，则控件会自动生成。",
    ],
    import_ok: name => `已加载 ${name}`,
    import_none: "文件中未找到设备。",
    import_err: msg => `导入失败：${msg}`,
    device_add: "添加",
    device_remove: "删除",
    warn_title: "速度警告",
    warn_above: "超过",
    warn_off: "速度警告已关闭",
    warn_at: (v, u) => `超过 ${v} ${u} 时警告`,
    warn_over: (v, u) => `\u26a0 超速 —— ${v} ${u}`,
    speed_title: "速度限制",
    speed_note: "各骑行模式下的最高速度，写入数据点 101/102/103（km/h）。在本模式的范围内拖动滑块选择；如需写入精确或超出范围的值，请使用调试页的数据点发送器。",
    speed_eco: r => `节能 \u2014 dp 101（${r.min}\u2013${r.max} km/h）`,
    speed_d: r => `行驶 \u2014 dp 102（${r.min}\u2013${r.max} km/h）`,
    speed_s: r => `运动 \u2014 dp 103（${r.min}\u2013${r.max} km/h）`,
    range_min: "最小",
    range_max: "最大",
    adv_title: "S 档限速与控制器响应（无密钥）",
    adv_note: "调试说明：S 档限速通过控制器寄存器 0x20 和显示屏限速命令写入，只有显示屏回读新值才算确认。加速与刹车响应（1 = 柔和，10 = 灵敏）是控制器寄存器 0x09/0x0A，并通过显示屏命令镜像；应用会重新读取参数块来确认。松开滑块即立即生效。请先停车。",
    adv_accel: "加速响应",
    adv_brake: "刹车响应",
    adv_limit: r => `S 档限速（${r.min}–${r.max} km/h）`,
    adv_save: "保存设置",
    adv_limit_saved: "S 档限速已保存",
    adv_limit_failed: "S 档限速未生效",
    adv_ctrl_not_confirmed: "已发送，控制器未确认",
    adv_saved: "响应已保存",
    adv_accel_sent: "加速响应已发送",
    adv_brake_sent: "刹车响应已发送",
    adv_no_change: "无变化",
    adv_partial: "部分已保存，控制器未确认其余项",
    adv_not_confirmed: "电机控制器未确认此次修改",
    adv_reading: "正在读取当前值…",
    adv_read_failed: "无法读取控制器参数",
    range_warn_title: "更改允许范围？",
    range_warn_body: "你正在更改某个骑行模式的允许速度范围。设置过高的上限会使滑板车达到危险的高速，超出其安全制动与操控能力。仅当你了解自己滑板车的限速时才更改。是否继续？",
    range_warn_ok: "我了解 —— 仍然更改",
    range_warn_cancel: "保留当前范围",
    start_title: "启动方式",
    scooter_ctl_title: "滑板车控制",
    start_label: "滑板车从静止起步的方式（dp 16）",
    start_direct: "直接启动（拧油门）",
    start_run: "助跑/推行后启动",
    start_sent: "启动方式已发送",
    start_applied: v => `启动方式已确认：${v}`,
    start_rejected: v => `启动方式未生效（仍为 ${v}）`,
    panel_unit_title: "面板单位",
    panel_unit_label: "滑板车自带显示屏的速度单位（dp 11）",
    panel_unit_kmh: "km/h",
    panel_unit_mph: "mph",
    panel_unit_sent: "面板单位已发送",
    panel_unit_applied: v => `面板单位已确认：${v}`,
    panel_unit_rejected: v => `面板单位未生效（仍为 ${v}）`,
    offline_title: "自动关机时间",
    offline_label: "静止多久后滑板车自动关机（dp 104，分钟，5\u201390）",
    offline_save: "发送自动关机时间",
    offline_sent: "自动关机时间已发送",
    offline_saved: "自动关机时间已保存",
    speed_save: "发送速度限制",
    speed_sent: "速度限制已发送",
    speed_saved: "速度限制已保存",
    export_label: "导出凭据与设置",
    export_btn: "下载备份 JSON",
    export_note: "将全部滑板车（含本地密钥）与应用设置保存为一个文件，请妥善保管。",
    export_ok: "备份已下载",
  }
};

const LS_LANG = "escooter.lang";
function detectLang() {
  return (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
}
let lang = localStorage.getItem(LS_LANG) || detectLang();
if (!i18n[lang]) lang = detectLang();
let t = i18n[lang];

// -------------------------
// 2. Element handles
// -------------------------
const $ = id => document.getElementById(id);
const logEl = $("log");
const statusEl = $("status");
const statusTextEl = $("statusText");
const connectBtn = $("connectBtn");
const controlsEl = $("controls");
const overlay = $("settingsOverlay");
const keyInput = $("keyInput");
const devIdInput = $("devIdInput");
const uuidInput = $("uuidInput");
const keysStatus = $("keysStatus");
const confirmOverlay = $("confirmOverlay");
const confirmBody = $("confirmBody");

// -------------------------
// 3. Localization of static UI
// -------------------------

// ---- screen wake lock (keep the display on while riding) ----
const wakeSupported = "wakeLock" in navigator;
let wakeLock = null;
async function requestWake() {
  if (!wakeSupported) return;
  try { wakeLock = await navigator.wakeLock.request("screen"); }
  catch (e) { log("wake lock failed: " + (e && e.message)); wakeLock = null; }
}
function releaseWake() {
  if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
}
const wakeToggle = $("wakeToggle");
if (!wakeSupported) {
  wakeToggle.disabled = true;
} else {
  wakeToggle.addEventListener("change", () => {
    if (wakeToggle.checked) requestWake(); else releaseWake();
  });
  // The OS drops the lock whenever the page is hidden; re-acquire it on return.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && wakeToggle.checked) requestWake();
  });
}

// ---- supported scooter models ----
// Each entry is a per-model profile. The important part is `ranges`: the
// per-mode (eco/d/s) allowed speed range in km/h, which drives the Settings
// sliders and their labels. Add future scooters here; the chosen key is stored on
// the device profile as `profile` (not `model`, which already holds the Tuya
// model string). Everything else (credentials, Bluetooth name filter) stays per
// profile, not per model.
const DEVICE_MODELS = {
  "aovo-pro-s9": {
    label: "AOVO Pro S9 (Tuya, keyed)",
    protocol: "tuya",
    ranges: { eco: { min: 5, max: 15 }, d: { min: 10, max: 24 }, s: { min: 20, max: 31 } },
    // Used only for the remaining-range estimate. 10S/36V-class pack; the
    // rider can override the Eco full-charge distance per profile.
    rangeKm: 30,
    pack: { full: 41.5, empty: 31.0 },
  },
  "aovo-keyless": {
    label: "AOVO / 365Scooter (Zydtech, keyless)",
    protocol: "zydtech",
    ranges: { eco: { min: 5, max: 15 }, d: { min: 10, max: 24 }, s: { min: 20, max: 31 } },
    rangeKm: 30,
    pack: { full: 41.5, empty: 31.0 },
  },
};
const DEFAULT_MODEL = "aovo-pro-s9";
// Speed-limit datapoints (dp 101/102/103 = Eco/D/S max speed).
const SPEED_DPS = [["eco", 101], ["d", 102], ["s", 103]];

// The active scooter list is declared here (before applyStatic) so the labels
// can read the selected profile's model ranges during localization.
let importedDevices = [];
let activeIndex = 0;
// Protocol that is actually connected right now. Declared before applyStatic so
// startup code can consult it without hitting the temporal dead zone.
let connectedProtocol = null;

const RANGE_KEYS = ["eco", "d", "s"];
// Generic bounds the AOVO app itself allows (1..60 km/h). Custom ranges are a
// rider opt-in: the model's documented range stays the default.
const RANGE_MIN = 1;
const RANGE_MAX = 60;
const rangeCap = k => k.charAt(0).toUpperCase() + k.slice(1);

function defaultRanges(dev) {
  const key = (dev && dev.profile) || DEFAULT_MODEL;
  return (DEVICE_MODELS[key] || DEVICE_MODELS[DEFAULT_MODEL]).ranges;
}
// A profile can opt into custom slider bounds (`customRanges: true` plus its own
// `ranges`). Validate on every read so a hand-edited backup cannot create an
// inverted or absurd slider.
function customRanges(dev) {
  if (!dev || !dev.customRanges || !dev.ranges || typeof dev.ranges !== "object") return null;
  const out = {};
  for (const key of RANGE_KEYS) {
    const r = dev.ranges[key];
    if (!r || typeof r !== "object") return null;
    const min = Math.round(Number(r.min));
    const max = Math.round(Number(r.max));
    if (!Number.isFinite(min) || !Number.isFinite(max)) return null;
    const lo = Math.max(RANGE_MIN, Math.min(RANGE_MAX, min));
    const hi = Math.max(RANGE_MIN, Math.min(RANGE_MAX, max));
    out[key] = { min: Math.min(lo, hi), max: Math.max(lo, hi) };
  }
  return out;
}
function modelRanges(dev) {
  return customRanges(dev) || defaultRanges(dev);
}
function speedRange(dev, key) {
  return modelRanges(dev)[key] || defaultRanges(dev)[key];
}
// Protocol selection is per profile. `auto` asks the GATT service list; the
// model supplies the fallback and the default for old saved profiles.
function configuredProtocol(dev) {
  const p = dev && dev.protocol;
  return (p === "tuya" || p === "zydtech" || p === "auto") ? p : "auto";
}
function modelProtocol(dev) {
  const m = DEVICE_MODELS[(dev && dev.profile) || DEFAULT_MODEL];
  return (m && m.protocol) || "tuya";
}
function effectiveProtocol(dev) {
  const p = configuredProtocol(dev);
  return p === "auto" ? modelProtocol(dev) : p;
}
function renderSpeedLabels(dev) {
  $("speedEcoLabel").textContent = t.speed_eco(speedRange(dev, "eco"));
  $("speedDLabel").textContent = t.speed_d(speedRange(dev, "d"));
  $("speedSLabel").textContent = t.speed_s(speedRange(dev, "s"));
}
function fillModelSelect() {
  const sel = $("modelSelect");
  if (!sel) return;
  const dev = importedDevices[activeIndex] || {};
  sel.textContent = "";
  for (const [key, m] of Object.entries(DEVICE_MODELS)) {
    const o = document.createElement("option");
    o.value = key;
    o.textContent = m.label;
    sel.appendChild(o);
  }
  sel.value = DEVICE_MODELS[dev.profile] ? dev.profile : DEFAULT_MODEL;
}
function loadProtocolInput(dev) {
  const sel = $("protocolSelect");
  if (!sel) return;
  sel.value = configuredProtocol(dev);
}
// Walk gear visibility is per profile. The keyless scooter has three gears, so
// Walk is hidden there by default; the Settings toggle lets the rider disable
// Walk on any scooter instead of relying on that automatic rule.
function walkHidden(dev) {
  const d = dev || importedDevices[activeIndex] || {};
  if (typeof d.hideWalk === "boolean") return d.hideWalk;
  return connectedProtocol === "zydtech" || effectiveProtocol(d) === "zydtech";
}
function renderWalkGearSetting(dev) {
  const el = $("hideWalkToggle");
  if (!el) return;
  el.checked = walkHidden(dev);
  const label = $("hideWalkLabel");
  if (label) label.textContent = t.walk_hide_label;
  const note = $("hideWalkNote");
  if (note) note.textContent = t.walk_hide_note;
}
$("hideWalkToggle") && $("hideWalkToggle").addEventListener("change", () => {
  const dev = importedDevices[activeIndex];
  if (!dev) return;
  updateActiveDevice({ hideWalk: $("hideWalkToggle").checked });
  buildModeButtons();
});

// Night headlight reminder is a per-profile opt-out (default on).
function renderNightLightSetting(dev) {
  const el = $("nightLightToggle");
  if (!el) return;
  el.checked = nightLightReminder(dev);
  const label = $("nightLightLabel");
  if (label) label.textContent = t.night_light_label;
  const note = $("nightLightNote");
  if (note) note.textContent = t.night_light_note;
}
$("nightLightToggle") && $("nightLightToggle").addEventListener("change", () => {
  const dev = importedDevices[activeIndex];
  if (!dev) return;
  updateActiveDevice({ lightReminder: $("nightLightToggle").checked });
});

// ---- custom speed ranges (per profile) ----
// The model's documented range drives the sliders by default. A rider can opt
// into their own min/max, for example to test a value the model notes do not
// list; the values are clamped to 1..60 km/h and the scooter still enforces its
// own physical maximum.
function ensureCustomRangeRows() {
  const box = $("customRangeRows");
  if (!box || box.dataset.built) return;
  box.dataset.built = "1";
  box.textContent = "";
  for (const key of RANGE_KEYS) {
    const row = document.createElement("div");
    row.className = "field";
    const label = document.createElement("label");
    label.id = "customRange" + rangeCap(key) + "Label";
    const inline = document.createElement("div");
    inline.className = "inline";
    for (const which of ["min", "max"]) {
      const inp = document.createElement("input");
      inp.type = "number";
      inp.id = "range" + rangeCap(key) + (which === "min" ? "Min" : "Max");
      inp.min = String(RANGE_MIN);
      inp.max = String(RANGE_MAX);
      inp.step = "1";
      inp.inputMode = "numeric";
      inp.placeholder = which === "min" ? t.range_min : t.range_max;
      inline.appendChild(inp);
    }
    row.appendChild(label);
    row.appendChild(inline);
    box.appendChild(row);
  }
}
function seedCustomRanges(dev) {
  const base = defaultRanges(dev);
  const ranges = {};
  for (const key of RANGE_KEYS) ranges[key] = { min: base[key].min, max: base[key].max };
  return ranges;
}
function renderCustomRangeSetting(dev) {
  ensureCustomRangeRows();
  const d = dev || importedDevices[activeIndex] || {};
  const on = !!d.customRanges;
  const toggle = $("customRangeToggle");
  if (toggle) toggle.checked = on;
  const label = $("customRangeLabel");
  if (label) label.textContent = t.custom_range_label;
  const note = $("customRangeNote");
  if (note) note.textContent = t.custom_range_note;
  const fields = $("customRangeFields");
  if (fields) fields.hidden = !on;
  const r = modelRanges(d);
  const zyd = connectedProtocol === "zydtech" || effectiveProtocol(d) === "zydtech";
  for (const key of RANGE_KEYS) {
    const minEl = $("range" + rangeCap(key) + "Min");
    const maxEl = $("range" + rangeCap(key) + "Max");
    if (!minEl || !maxEl) continue;
    const row = minEl.closest(".field");
    // The keyless scooter exposes only the S limit, so do not offer Eco/D
    // ranges that have no visible slider.
    if (row) row.hidden = zyd && key !== "s";
    minEl.value = String(r[key].min);
    maxEl.value = String(r[key].max);
    minEl.placeholder = t.range_min;
    maxEl.placeholder = t.range_max;
    const lab = $("customRange" + rangeCap(key) + "Label");
    if (lab) {
      const name = key === "eco" ? t.mode_eco : key === "d" ? t.mode_d : t.mode_s;
      lab.textContent = t.custom_range_mode(name);
    }
  }
}
$("customRangeToggle") && $("customRangeToggle").addEventListener("change", () => {
  const dev = importedDevices[activeIndex];
  if (!dev) return;
  if ($("customRangeToggle").checked) {
    // Start from the bounds currently in use so enabling the toggle does not
    // move any value.
    updateActiveDevice({ customRanges: true, ranges: customRanges(dev) || seedCustomRanges(dev) });
  } else {
    // Keep the stored bounds for later, but go back to the model defaults.
    updateActiveDevice({ customRanges: false });
  }
  renderCustomRangeSetting(dev);
  loadSpeedInputs(dev);
  loadAdvInputs(dev);
});
$("customRangeRows") && $("customRangeRows").addEventListener("change", e => {
  const el = e.target;
  if (!el || !el.id || !/^range(Eco|D|S)(Min|Max)$/.test(el.id)) return;
  const dev = importedDevices[activeIndex];
  if (!dev) return;
  const key = el.id.slice(5, el.id.length - 3).toLowerCase();
  const which = el.id.endsWith("Min") ? "min" : "max";
  const r = modelRanges(dev);
  const ranges = {};
  for (const k of RANGE_KEYS) ranges[k] = { min: r[k].min, max: r[k].max };
  let v = Math.round(Number(el.value));
  if (!Number.isFinite(v)) v = ranges[key][which];
  v = Math.max(RANGE_MIN, Math.min(RANGE_MAX, v));
  ranges[key][which] = v;
  // Keep min <= max: moving one bound past the other carries the other with it
  // instead of silently discarding the edit.
  if (ranges[key].min > ranges[key].max) {
    if (which === "min") ranges[key].max = v; else ranges[key].min = v;
  }
  updateActiveDevice({ customRanges: true, ranges });
  renderCustomRangeSetting(dev);
  loadSpeedInputs(dev);
  loadAdvInputs(dev);
});

// ---- remaining-range baseline (per profile) ----
// The AOVO S9 comes in 20/30/40 km versions (S9 Max more), so the Eco
// full-charge distance is stored per profile; 30 km is only the default.
function modelRangeKm(dev) {
  const model = DEVICE_MODELS[(dev && dev.profile) || DEFAULT_MODEL] || DEVICE_MODELS[DEFAULT_MODEL];
  return model.rangeKm || 30;
}
function loadRangeKmInput(dev) {
  const v = Number(dev && dev.rangeKm);
  const el = $("rangeKmInput");
  if (el) el.value = String(Number.isFinite(v) && v > 0 ? Math.round(v) : modelRangeKm(dev));
  const label = $("rangeKmLabel");
  if (label) label.textContent = t.range_km_label;
  const note = $("rangeKmNote");
  if (note) note.textContent = t.range_km_note;
}
$("rangeKmInput") && $("rangeKmInput").addEventListener("change", () => {
  const dev = importedDevices[activeIndex];
  const el = $("rangeKmInput");
  if (!dev || !el) return;
  let v = Math.round(Number(el.value));
  if (!Number.isFinite(v)) v = modelRangeKm(dev);
  v = Math.max(5, Math.min(150, v));
  el.value = String(v);
  updateActiveDevice({ rangeKm: v });
  updateRangeEstimate();
});
// Hide the Tuya credential fields for the keyless AOVO/Zydtech protocol. The
// auto-off datapoint is Tuya-only, so that section is hidden too.
function applyProtocolUi(dev) {
  const zyd = connectedProtocol === "zydtech" || effectiveProtocol(dev) === "zydtech";
  // Tuya-only sections.
  for (const id of ["credHintRow", "credHelp", "credManualNote", "keyField", "devIdField", "uuidField", "credActions", "offlineTitle"]) {
    const el = $(id);
    if (el) el.hidden = zyd;
  }
  // The keyless firmware does not apply the display's per-gear limit bytes, and
  // AovoPRO does not expose per-gear limits either: its speed limit is one
  // controller value. Hide the per-gear sliders for that protocol and use the
  // single speed limit in the controller section instead.
  const speedTitle = $("speedTitle");
  if (speedTitle) speedTitle.hidden = zyd;
  // The long "written to datapoints…" note is implementation detail; keep it
  // for Debug mode only.
  const speedNote = $("speedNote");
  if (speedNote) speedNote.hidden = zyd || !devMode;
  for (const id of ["speedEco", "speedD", "speedS"]) {
    const el = $(id);
    const field = el && el.closest(".field");
    if (field) field.hidden = zyd;
  }
  const speedActions = $("speedSaveBtn") && $("speedSaveBtn").closest(".sheet-actions");
  if (speedActions) speedActions.hidden = zyd;
  // Keyless-only sections.
  for (const id of ["advTitle", "advAccelField", "advBrakeField", "advLimitField", "advActions"]) {
    const el = $(id);
    if (el) el.hidden = !zyd;
  }
  // Long protocol/implementation notes are useful when debugging but should not
  // clutter the normal Settings sheet.
  const advNote = $("advNote");
  if (advNote) advNote.hidden = !(zyd && devMode);
  const note = $("credZydtechNote");
  if (note) note.hidden = !zyd;
  // The keyless protocol is unencrypted, so its lock is not a security lock.
  const keylessWarn = $("keylessLockWarn");
  if (keylessWarn) {
    keylessWarn.hidden = !zyd;
    keylessWarn.textContent = t.keyless_lock_warn;
  }
  renderWalkGearSetting(dev);
  renderNightLightSetting(dev);
  renderCustomRangeSetting(dev);
  const offField = $("offlineLabel") && $("offlineLabel").closest(".field");
  const offActions = $("offlineSaveBtn") && $("offlineSaveBtn").closest(".sheet-actions");
  if (offField) offField.hidden = zyd;
  if (offActions) offActions.hidden = zyd;
}

// Change the active profile's model and re-bound the sliders to its ranges.
$("modelSelect") && $("modelSelect").addEventListener("change", () => {
  const dev = importedDevices[activeIndex];
  if (!dev) return;
  const key = $("modelSelect").value;
  const m = DEVICE_MODELS[key];
  updateActiveDevice({ profile: key, protocol: (m && m.protocol) || "auto" });
  // A custom range belonged to the previous model; seed it from the new model
  // instead of keeping bounds that may not fit this scooter.
  if (dev.customRanges) updateActiveDevice({ ranges: seedCustomRanges(dev) });
  loadSpeedInputs(dev);
  loadProtocolInput(dev);
  applyProtocolUi(dev);
});
$("protocolSelect") && $("protocolSelect").addEventListener("change", () => {
  const dev = importedDevices[activeIndex];
  if (!dev) return;
  updateActiveDevice({ protocol: $("protocolSelect").value });
  applyProtocolUi(dev);
});

// Speed units. Declared before applyStatic() because the gear help text quotes
// the Walk speed in whatever unit the rider has picked.
const UNITS = {
  kmh: { speed: 1, speedLabel: "km/h", dist: 0.001, distKm: 1, distLabel: "km", distDec: 2, speak: { en: "kilometers per hour", zh: "\u516c\u91cc\u6bcf\u5c0f\u65f6" } },
  mph: { speed: 0.621371, speedLabel: "mph", dist: 0.000621371, distKm: 0.621371, distLabel: "mi", distDec: 2, speak: { en: "miles per hour", zh: "\u82f1\u91cc\u6bcf\u5c0f\u65f6" } },
  ms: { speed: 0.277778, speedLabel: "m/s", dist: 1, distKm: 1000, distLabel: "m", distDec: 1, speak: { en: "meters per second", zh: "\u7c73\u6bcf\u79d2" } },
};
const LS_UNIT = "escooter.unit";
let unit = localStorage.getItem(LS_UNIT) || "kmh";
if (!UNITS[unit]) unit = "kmh";

// Walk is fixed at 6 km/h by the firmware; show it in the rider's unit.
function fmtWalkSpeed() {
  const u = UNITS[unit] || UNITS.kmh;
  return (6 * u.speed).toFixed(2).replace(/\.?0+$/, "") + " " + u.speedLabel;
}
function renderGearHelp() {
  $("gearHelpTitle").textContent = t.gear_help_title;
  $("gearHelpBody").textContent = t.gear_help_body(fmtWalkSpeed());
}

function applyStatic() {
  document.documentElement.lang = lang;
  $("title").textContent = t.title;
  $("connectBtn").textContent = t.connect;
  $("wakeLabel").textContent = wakeSupported ? t.wake_label : t.wake_unsupported;
  $("settingsTitle").textContent = t.settings;
  $("settingsHint").textContent = t.settings_hint;
  $("langTitle").textContent = t.lang_title;
  $("langLabel").textContent = t.lang_label;
  $("voiceLabel").textContent = t.voice_label;
  $("deviceTitle").textContent = t.device_title;
  $("deviceNameLabel").textContent = t.device_name_label;
  $("modelLabel").textContent = t.model_label;
  $("modelNote").textContent = t.model_note;
  $("protocolLabel").textContent = t.protocol_label;
  $("protocolNote").textContent = t.protocol_note;
  $("protocolSelect").options[0].textContent = t.protocol_auto;
  $("protocolSelect").options[1].textContent = t.protocol_tuya;
  $("protocolSelect").options[2].textContent = t.protocol_zydtech;
  renderWalkGearSetting(importedDevices[activeIndex]);
  renderNightLightSetting(importedDevices[activeIndex]);
  renderCustomRangeSetting(importedDevices[activeIndex]);
  $("credZydtechNote").textContent = t.cred_zydtech;
  $("keylessLockWarn").textContent = t.keyless_lock_warn;
  $("devicePickLabel").textContent = t.device_pick_label;
  $("deviceAddBtn").textContent = t.device_add;
  $("deviceRemoveBtn").textContent = t.device_remove;
  $("btNameLabel").textContent = t.bt_name_label;
  $("btNameNote").textContent = t.bt_name_note;
  $("speedTitle").textContent = t.speed_title;
  $("speedNote").textContent = t.speed_note;
  renderSpeedLabels(importedDevices[activeIndex]);
  loadRangeKmInput(importedDevices[activeIndex]);
  $("speedSaveBtn").textContent = t.speed_save;
  $("advTitle").textContent = t.adv_title;
  $("advNote").textContent = t.adv_note;
  $("advAccelLabel").textContent = t.adv_accel;
  $("advBrakeLabel").textContent = t.adv_brake;
  renderAdvLimitLabel(importedDevices[activeIndex]);
  renderAdvVal("accel");
  renderAdvVal("brake");
  renderAdvVal("limit");
  $("scooterCtlTitle").textContent = t.scooter_ctl_title;
  $("startLabel").textContent = t.start_label;
  const startSel = $("startSelect");
  if (startSel && startSel.options.length >= 2) {
    startSel.options[0].textContent = t.start_direct;
    startSel.options[1].textContent = t.start_run;
  }
  $("panelUnitLabel").textContent = t.panel_unit_label;
  const panelSel = $("panelUnitSelect");
  if (panelSel && panelSel.options.length >= 2) {
    panelSel.options[0].textContent = t.panel_unit_kmh;
    panelSel.options[1].textContent = t.panel_unit_mph;
  }
  $("offlineTitle").textContent = t.offline_title;
  $("offlineLabel").textContent = t.offline_label;
  $("offlineSaveBtn").textContent = t.offline_save;
  $("credTitle").textContent = t.credential_title;
  $("credHintText").textContent = t.cred_hint;
  $("credHelpSummary").textContent = t.cred_help;
  $("credManualNote").textContent = t.cred_manual;
  const credSteps = $("credSteps");
  credSteps.textContent = "";
  for (const s of t.cred_steps) {
    const li = document.createElement("li");
    li.textContent = s;
    credSteps.appendChild(li);
  }
  $("keyLabel").textContent = t.key_label;
  $("devIdLabel").textContent = t.devid_label;
  $("uuidLabel").textContent = t.uuid_label;
  $("importLabel").textContent = t.import_label;
  $("exportLabel").textContent = t.export_label;
  $("exportBtn").textContent = t.export_btn;
  $("exportNote").textContent = t.export_note;
  $("saveKeysBtn").textContent = t.save;
  $("diagSummary").textContent = t.diagnostics;
  $("clearLogBtn").textContent = t.clear_log;
  $("copyLogBtn").textContent = t.copy_log;
  $("safetyNote").textContent = t.write_notice;
  $("safetyNote").classList.add("warn");
  $("confirmTitle").textContent = t.confirm_title;
  $("confirmCancelBtn").textContent = t.confirm_cancel;
  $("confirmSendBtn").textContent = t.confirm_send;
  $("version").textContent = "v" + APP_VERSION;
  $("aboutTitle").textContent = t.about_title;
  $("aboutRepoLabel").textContent = t.about_repo_label;
  $("aboutLicenseLabel").textContent = t.about_license_label;
  $("aboutLicenseLink").textContent = t.about_license_name;
  $("aboutVersionLabel").textContent = t.about_version_label;
  $("aboutVersion").textContent = APP_VERSION;
  $("tabRide").textContent = t.tab_ride;
  $("tabDebug").textContent = t.tab_debug;
  $("rideScooterTitle").textContent = t.ride_scooter;
  $("lblTrip").textContent = t.trip;
  $("lblMax").textContent = t.max;
  $("lblAvg").textContent = t.avg;
  $("lblTime").textContent = t.time;
  $("cruiseHelpTitle").textContent = t.cruise_help_title;
  $("cruiseHelpBody").textContent = t.cruise_help_body;
  renderGearHelp();
  $("announceTitle").textContent = t.announce_title;
  $("lblEvery").textContent = t.every_s;
  $("lblTimes").textContent = t.times;
  $("warnTitle").textContent = t.warn_title;
  $("lblWarnAbove").textContent = t.warn_above;
  $("langSelect").value = lang;
}
applyStatic();
statusTextEl.textContent = t.status_idle;
$("rideGpsState").textContent = t.gps_off;
$("gpsBtn").textContent = t.gps_start;
$("ttsState").textContent = t.tts_off;

// -------------------------
// 4. Helpers
// -------------------------
function log(msg) {
  const ts = new Date().toISOString(); // ISO 8601, e.g. 2026-10-17T20:31:05.123Z
  logEl.textContent += ts + "  " + msg + "\n";
  logEl.scrollTop = logEl.scrollHeight;
}
let _toastTimer = null;
function toast(msg) {
  const el = $("toast");
  if (!el) { log(msg); return; }
  el.textContent = msg;
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add("open"));
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => {
    el.classList.remove("open");
    setTimeout(() => { el.hidden = true; }, 220);
  }, 2800);
}
function hex(view) {
  const b = new Uint8Array(view.buffer || view, view.byteOffset || 0, view.byteLength || view.length);
  return [...b].map(x => x.toString(16).padStart(2, "0")).join(" ");
}
function asciiBytes(str) {
  const s = String(str);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xff;
  return out;
}
function setStatus(text, state) {
  statusTextEl.textContent = text;
  statusEl.className = "status" + (state ? " " + state : "");
}

// -------------------------
// 5. WASM crypto + CBC built on the ECB primitive
// -------------------------
const Crypto = {
  ex: null,

  async load() {
    try {
      const resp = await fetch("tuya_crypto.wasm", { cache: "no-store" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const { instance } = await WebAssembly.instantiate(await resp.arrayBuffer(), {});
      Crypto.ex = instance.exports;
      Crypto.ex.__wasm_call_ctors();
      log(t.wasm_ok);
      return true;
    } catch (e) {
      log(t.wasm_missing + " (" + e.message + ")");
      return false;
    }
  },

  mem() { return new Uint8Array(this.ex.memory.buffer); },

  setKey(k) {
    this.mem().set(k, this.ex.get_key_ptr());
    this.ex.aes128_set_key();
  },

  encrypt(u8) {
    this.mem().set(u8, this.ex.get_in_ptr());
    this.ex.aes128_encrypt(u8.length / 16);
    return this.mem().slice(this.ex.get_out_ptr(), this.ex.get_out_ptr() + u8.length);
  },
  decrypt(u8) {
    this.mem().set(u8, this.ex.get_in_ptr());
    this.ex.aes128_decrypt(u8.length / 16);
    return this.mem().slice(this.ex.get_out_ptr(), this.ex.get_out_ptr() + u8.length);
  },

  cbcEncrypt(key, iv, data) {
    this.setKey(key);
    const out = new Uint8Array(data.length);
    let prev = iv;
    for (let i = 0; i < data.length; i += 16) {
      const block = new Uint8Array(16);
      for (let j = 0; j < 16; j++) block[j] = data[i + j] ^ prev[j];
      const enc = this.encrypt(block);
      out.set(enc, i);
      prev = enc;
    }
    return out;
  },

  cbcDecrypt(key, iv, data) {
    this.setKey(key);
    const out = new Uint8Array(data.length);
    let prev = iv;
    for (let i = 0; i < data.length; i += 16) {
      const ct = data.subarray(i, i + 16);
      const dec = this.decrypt(ct);
      for (let j = 0; j < 16; j++) out[i + j] = dec[j] ^ prev[j];
      prev = ct;
    }
    return out;
  },

  md5(u8) {
    this.mem().set(u8, this.ex.get_in_ptr());
    this.ex.md5_digest(u8.length);
    return this.mem().slice(this.ex.get_md5_ptr(), this.ex.get_md5_ptr() + 16);
  }
};

// -------------------------
// 6. Credentials
// -------------------------
const LS_KEY = "escooter.local_key";
const LS_DEVID = "escooter.device_id";
const LS_UUID = "escooter.uuid";

let deviceSpec = null; // { functions, status, name }

function loadCreds() {
  return {
    localKey: keyInput.value.trim(),
    deviceId: devIdInput.value.trim(),
    uuid: uuidInput.value.trim(),
  };
}

function applyCreds(c) {
  keyInput.value = c.localKey || "";
  devIdInput.value = c.deviceId || "";
  uuidInput.value = c.uuid || "";
}

keyInput.value = localStorage.getItem(LS_KEY) || "";devIdInput.value = localStorage.getItem(LS_DEVID) || "";
uuidInput.value = localStorage.getItem(LS_UUID) || "";

// -------------------------
// 7. Settings sheet
// -------------------------
function openSettings() {
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("open"));
  // Voice lists are sometimes empty until the engine has warmed up; refresh.
  if (typeof populateVoices === "function") populateVoices();
  // Rebind the speed sliders to the live values the scooter reported (dp
  // 101/102/103) instead of leaving the model's defaults in place.
  loadSpeedInputs(importedDevices[activeIndex]);
  loadAdvInputs(importedDevices[activeIndex]);
  // Read the keyless scooter's response values when the sheet is opened rather
  // than right after connecting, so the parameter exchange never competes with
  // ride controls.
  if (tuya && tuya.kind === "zydtech" && connectedProtocol === "zydtech") {
    readAdvFromScooter();
  }
}
let advReadBusy = false;
async function readAdvFromScooter() {
  if (advReadBusy) return;
  if (!tuya || tuya.kind !== "zydtech" || connectedProtocol !== "zydtech") return;
  advReadBusy = true;
  $("advStatus").textContent = t.adv_reading;
  try {
    const v = await tuya.readAdvParams();
    if (v) {
      updateAdvSliders(v, importedDevices[activeIndex]);
      const dev = importedDevices[activeIndex] || {};
      updateActiveDevice({ adv: Object.assign({}, dev.adv || {}, v) });
      $("advStatus").textContent = "";
    } else {
      $("advStatus").textContent = t.adv_read_failed;
      setTimeout(() => { $("advStatus").textContent = ""; }, 3000);
    }
  } catch (e) {
    log("response read failed: " + (e && e.message ? e.message : e));
    $("advStatus").textContent = t.adv_read_failed;
    setTimeout(() => { $("advStatus").textContent = ""; }, 3000);
  } finally {
    advReadBusy = false;
  }
}
function closeSettings() {
  overlay.classList.remove("open");
  setTimeout(() => { overlay.hidden = true; }, 250);
}
$("settingsBtn").onclick = openSettings;
$("closeSettingsBtn").onclick = closeSettings;
overlay.addEventListener("click", e => { if (e.target === overlay) closeSettings(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeSettings(); });

$("saveKeysBtn").onclick = () => {
  const c = loadCreds();
  updateActiveDevice({ local_key: c.localKey, device_id: c.deviceId, uuid: c.uuid });
  keysStatus.textContent = t.saved;
  keysStatus.classList.remove("error");
  setTimeout(() => { keysStatus.textContent = ""; }, 2000);
};

// -------------------------
// 7b. Scooter list + importing a Tuya / keys.json config from the UI
// -------------------------
const LS_NAME = "escooter.device_name";
const LS_DEVICES = "escooter.devices";
const LS_ACTIVE = "escooter.active";
const importStatusEl = $("importStatus");

function deviceLabel(d, i) {
  return (d && (d.device_name || d.name || d.model)) || ("Scooter " + (i + 1));
}
// Device id / uuid keys used for matching imports to saved profiles. The Tuya
// device list reports the id under "id", not "device_id", so both are accepted.
function deviceKey(d) { return String((d && (d.device_id || d.deviceId || d.id)) || "").toLowerCase(); }
function deviceUuid(d) { return String((d && d.uuid) || "").toLowerCase(); }
function sameDevice(a, b) {
  const ka = deviceKey(a), kb = deviceKey(b);
  if (ka && kb && ka === kb) return true;
  const ua = deviceUuid(a), ub = deviceUuid(b);
  return !!(ua && ub && ua === ub);
}
// Never clobber a profile's existing value with an empty one from a file
// (Tuya's device list returns local_key: "").
function mergeDeviceFields(existing, incoming) {
  const out = Object.assign({}, existing);
  for (const [k, v] of Object.entries(incoming)) {
    if (v === "" || v == null) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    out[k] = v;
  }
  return out;
}

function collectDevices(data) {
  let arr = [];
  if (Array.isArray(data)) {
    arr = data;
  } else if (data && typeof data === "object") {
    if (Array.isArray(data.result)) arr = data.result;
    else if (Array.isArray(data.devices)) arr = data.devices;
    else if (data.result && Array.isArray(data.result.devices)) arr = data.result.devices;
    else if (data.devices && typeof data.devices === "object") arr = Object.values(data.devices);
    else if (data.result && data.result.devices && typeof data.result.devices === "object") arr = Object.values(data.result.devices);
    else if (data.result && typeof data.result === "object") arr = [data.result];
    else arr = [data];
  }
  return arr.filter(d => d && typeof d === "object" && !Array.isArray(d) &&
    (d.local_key || d.localKey || d.device_id || d.deviceId || d.id || d.functions || d.status));
}

function persistDevices() {
  localStorage.setItem(LS_DEVICES, JSON.stringify(importedDevices));
  if (importedDevices[activeIndex]) localStorage.setItem(LS_ACTIVE, String(activeIndex));
}
function ensureDevices() {
  if (!importedDevices.length) {
    importedDevices = [{ device_name: "Scooter 1", local_key: "", device_id: "", uuid: "", profile: DEFAULT_MODEL, protocol: "auto" }];
    activeIndex = 0;
    persistDevices();
  }
}
function populateDeviceSelect() {
  const sel = $("deviceSelect");
  sel.textContent = "";
  importedDevices.forEach((d, i) => {
    const o = document.createElement("option");
    o.value = String(i);
    o.textContent = deviceLabel(d, i);
    sel.appendChild(o);
  });
  sel.value = String(activeIndex);
}
function loadDeviceIntoForm(dev) {
  keyInput.value = dev.local_key || "";
  devIdInput.value = dev.device_id || "";
  uuidInput.value = dev.uuid || "";
  $("deviceNameInput").value = dev.device_name || "";
  $("btNameInput").value = dev.bt_name || "";
  $("deviceName").textContent = dev.device_name || "";
  $("modelSelect").value = DEVICE_MODELS[dev.profile] ? dev.profile : DEFAULT_MODEL;
  loadProtocolInput(dev);
  applyProtocolUi(dev);
  loadSpeedInputs(dev);
  loadRangeKmInput(dev);
  loadOfflineInput(dev);
}

// Pick the scooter at index i as the active one and load it everywhere.
function selectDevice(i) {
  ensureDevices();
  if (!(i >= 0 && i < importedDevices.length)) i = 0;
  activeIndex = i;
  const dev = importedDevices[i];
  persistDevices();
  populateDeviceSelect();
  loadDeviceIntoForm(dev);
  buildModeButtons();   // Walk visibility follows this profile's setting
  localStorage.setItem(LS_KEY, keyInput.value);
  localStorage.setItem(LS_DEVID, devIdInput.value);
  localStorage.setItem(LS_UUID, uuidInput.value);
  if (dev.functions || dev.status) {
    deviceSpec = { functions: dev.functions || [], status: dev.status || [], name: deviceLabel(dev, i) };
  }
  showDeviceState(dev);
}

// Edit the active scooter's fields and persist.
function updateActiveDevice(patch) {
  const dev = importedDevices[activeIndex];
  if (!dev) return;
  Object.assign(dev, patch);
  persistDevices();
  if (patch.device_name !== undefined) {
    $("deviceName").textContent = patch.device_name;
    populateDeviceSelect();
  }
  localStorage.setItem(LS_KEY, dev.local_key || "");
  localStorage.setItem(LS_DEVID, dev.device_id || "");
  localStorage.setItem(LS_UUID, dev.uuid || "");
}

function mergeImported(dev, i) {
  const out = {
    device_name: deviceLabel(dev, i),
    local_key: dev.local_key || dev.localKey || "",
    device_id: dev.device_id || dev.deviceId || dev.id || "",
    uuid: dev.uuid || "",
  };
  if (dev.functions) out.functions = dev.functions;
  if (dev.status) out.status = dev.status;
  if (dev.bt_name) out.bt_name = dev.bt_name;
  if (dev.model) out.model = dev.model;
  if (dev.profile) out.profile = dev.profile;
  if (dev.protocol) out.protocol = dev.protocol;
  if (!out.profile) out.profile = DEFAULT_MODEL;
  if (!out.protocol) out.protocol = "auto";
  if (dev.speeds && typeof dev.speeds === "object") out.speeds = dev.speeds;
  if (dev.adv && typeof dev.adv === "object") out.adv = dev.adv;
  if (typeof dev.hideWalk === "boolean") out.hideWalk = dev.hideWalk;
  if (typeof dev.lightReminder === "boolean") out.lightReminder = dev.lightReminder;
  if (dev.ranges && typeof dev.ranges === "object") out.ranges = dev.ranges;
  if (typeof dev.customRanges === "boolean") out.customRanges = dev.customRanges;
  if (Number.isFinite(Number(dev.rangeKm)) && Number(dev.rangeKm) > 0) out.rangeKm = Number(dev.rangeKm);
  if (Number.isFinite(Number(dev.offline_min))) out.offline_min = Number(dev.offline_min);
  return out;
}

function importConfig(data) {
  const list = collectDevices(data);
  if (!list.length) throw new Error("unrecognised file");

  ensureDevices();
  let focus = activeIndex;
  for (let i = 0; i < list.length; i++) {
    const dev = mergeImported(list[i], i);
    const at = importedDevices.findIndex(d => sameDevice(d, dev));
    if (at >= 0) {
      importedDevices[at] = mergeDeviceFields(importedDevices[at], dev);
      focus = at;
    } else {
      importedDevices.push(dev);
      focus = importedDevices.length - 1;
    }
  }
  activeIndex = focus;
  persistDevices();
  populateDeviceSelect();
  selectDevice(activeIndex);

  importStatusEl.textContent = t.import_ok(importedDevices[activeIndex].device_name);
  importStatusEl.classList.remove("error");
  setTimeout(() => { importStatusEl.textContent = ""; }, 3000);
  log("imported " + list.length + " scooter(s); list now has " + importedDevices.length);
  if (data && typeof data === "object" && !Array.isArray(data) && data.settings) {
    applySettings(data.settings);
    log("restored app settings from the backup");
  }
  if (!keyInput.value) log("note: no local_key for this scooter — enter it under Credential before connecting");
}

$("importInput").addEventListener("change", async (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  try {
    importConfig(JSON.parse(await file.text()));
  } catch (err) {
    importStatusEl.textContent = t.import_err(err && err.message ? err.message : err);
    importStatusEl.classList.add("error");
  }
  e.target.value = "";
});

$("deviceSelect").addEventListener("change", () => selectDevice(Number($("deviceSelect").value)));

$("deviceAddBtn").addEventListener("click", () => {
  ensureDevices();
  importedDevices.push({ device_name: "Scooter " + (importedDevices.length + 1), local_key: "", device_id: "", uuid: "", profile: DEFAULT_MODEL, protocol: "auto" });
  activeIndex = importedDevices.length - 1;
  selectDevice(activeIndex);
  $("deviceNameInput").focus();
});

$("deviceRemoveBtn").addEventListener("click", () => {
  if (importedDevices.length <= 1) {
    importedDevices = [];
    ensureDevices();
  } else {
    importedDevices.splice(activeIndex, 1);
    if (activeIndex >= importedDevices.length) activeIndex = importedDevices.length - 1;
  }
  selectDevice(activeIndex);
});

$("deviceNameInput").addEventListener("change", () => updateActiveDevice({ device_name: $("deviceNameInput").value.trim() }));
$("btNameInput").addEventListener("change", () => updateActiveDevice({ bt_name: $("btNameInput").value.trim() }));
$("keyInput").addEventListener("change", () => updateActiveDevice({ local_key: keyInput.value.trim() }));
$("devIdInput").addEventListener("change", () => updateActiveDevice({ device_id: devIdInput.value.trim() }));
$("uuidInput").addEventListener("change", () => updateActiveDevice({ uuid: uuidInput.value.trim() }));

// ---- speed limits (dp 101/102/103 = Eco / D / S max speed, km/h) ----
// Set with a slider (progress bar) inside each mode's allowed range, taken from
// the active profile's model (DEVICE_MODELS, declared above). The ranges are NOT
// editable here: to write an exact value, or one outside the range, use the raw
// datapoint sender in Debug.
const speedCap = k => k.charAt(0).toUpperCase() + k.slice(1);
function speedInputEl(key) { return $("speed" + speedCap(key)); }
function speedValEl(key) { return $("speed" + speedCap(key) + "Val"); }

function renderSpeedVal(key) {
  const el = speedInputEl(key), out = speedValEl(key);
  if (el && out) out.textContent = el.value + " km/h";
}

function loadSpeedInputs(dev) {
  renderSpeedLabels(dev);
  const s = (dev && dev.speeds) || {};
  for (const [key] of SPEED_DPS) {
    const d = speedRange(dev, key);
    const el = speedInputEl(key);
    el.min = String(d.min);
    el.max = String(d.max);
    el.step = "1";
    if (!el.dataset.bound) {
      el.dataset.bound = "1";
      el.addEventListener("input", () => renderSpeedVal(key));
    }
    const kmh = Number(s[key]);
    const v = Number.isFinite(kmh) && kmh > 0 ? Math.round(kmh) : d.max;
    el.value = String(Math.max(d.min, Math.min(d.max, v)));
    renderSpeedVal(key);
  }
}

// dp 101/102/103 are the scooter's real per-mode limits. Mirror them into the
// active profile and the Settings sliders, otherwise the sliders keep showing
// the model's defaults instead of what the scooter actually reports.
function updateSpeedFromDp(id, value) {
  const hit = SPEED_DPS.find(([, dp]) => dp === id);
  if (!hit) return;
  const key = hit[0];
  const n = Number(value);
  if (!Number.isFinite(n)) return;
  const dev = importedDevices[activeIndex];
  if (!dev) return;
  if (!dev.speeds) dev.speeds = {};
  if (Number(dev.speeds[key]) !== n) {
    dev.speeds[key] = n;
    persistDevices();
  }
  const el = speedInputEl(key);
  if (el && document.activeElement !== el) {
    const d = speedRange(dev, key);
    el.value = String(Math.max(d.min, Math.min(d.max, n)));
    renderSpeedVal(key);
  }
  renderModeLimits();
}

$("speedSaveBtn").addEventListener("click", async () => {
  const dev = importedDevices[activeIndex] || {};
  const prev = dev.speeds || {};
  const next = Object.assign({}, prev);
  // Values are stored per profile even with no live session; only the datapoints
  // that actually changed are sent (and only when armed).
  for (const [key] of SPEED_DPS) {
    const d = speedRange(dev, key);
    const el = speedInputEl(key);
    let v = Math.round(Number(el.value));
    if (!Number.isFinite(v)) v = d.max;
    v = Math.max(d.min, Math.min(d.max, v));
    el.value = String(v);
    renderSpeedVal(key);
    next[key] = v;
  }

  updateActiveDevice({ speeds: next });
  renderModeLimits();

  const savedOnly = () => {
    $("speedStatus").textContent = t.speed_saved;
    setTimeout(() => { $("speedStatus").textContent = ""; }, 2500);
  };
  if (!tuya) { savedOnly(); toast(t.status_disconnected); return; }
  if (!armed) { savedOnly(); toast(t.arm_needed); return; }

  let sent = 0;
  for (const [key, dpId] of SPEED_DPS) {
    if (next[key] === undefined || next[key] === prev[key]) continue;
    const name = key === "eco" ? t.mode_eco : key === "d" ? t.mode_d : t.mode_s;
    const ok = await askConfirm("dp " + dpId, name + " \u2192 " + next[key] + " km/h");
    if (!ok) continue;
    log("\u2192 dp " + dpId + " (" + (DT_NAMES[DT.VALUE] || "VALUE") + ") = " + next[key] + " km/h");
    try { tuya.sendDp(dpId, DT.VALUE, next[key]); sent++; }
    catch (e) { log("send failed: " + (e && e.message ? e.message : e)); }
  }
  $("speedStatus").textContent = sent ? t.speed_sent : t.speed_saved;
  setTimeout(() => { $("speedStatus").textContent = ""; }, 2500);
  if (sent) setTimeout(() => { if (tuya) tuya.requestStatus(); }, 600);
});

// ---- acceleration / brake response (keyless AOVO/Zydtech, ESC registers) ----
// AovoPRO exposes both as 1..10 sliders. The adapter maps them onto controller
// registers 0x09/0x0A in UF mode; these controls are only shown for the keyless
// protocol.
function renderAdvVal(key) {
  const el = key === "accel" ? $("advAccel") : key === "brake" ? $("advBrake") : $("advLimit");
  const out = key === "accel" ? $("advAccelVal") : key === "brake" ? $("advBrakeVal") : $("advLimitVal");
  if (el && out) out.textContent = el.value + (key === "limit" ? " km/h" : " / 10");
}
// The S limit is confined to the active profile's S range (AOVO Pro S9 /
// keyless: 20-31 km/h). The scooter will not go faster than its own maximum
// even if a larger value is sent, so offering a generic 10-60 range only
// suggested a speed it cannot reach. Exact/out-of-range values stay in Debug.
function renderAdvLimitLabel(dev) {
  const d = speedRange(dev, "s");
  const el = $("advLimit");
  if (el) {
    el.min = String(d.min);
    el.max = String(d.max);
    const v = Math.round(Number(el.value));
    el.value = String(Math.max(d.min, Math.min(d.max, Number.isFinite(v) ? v : d.max)));
  }
  const label = $("advLimitLabel");
  if (label) label.textContent = typeof t.adv_limit === "function" ? t.adv_limit(d) : t.adv_limit;
  renderAdvVal("limit");
}
function updateAdvSliders(vals, dev) {
  if (!vals) return;
  if (Number.isFinite(Number(vals.accel))) {
    $("advAccel").value = String(Math.max(1, Math.min(10, Math.round(vals.accel))));
    renderAdvVal("accel");
  }
  if (Number.isFinite(Number(vals.brake))) {
    $("advBrake").value = String(Math.max(1, Math.min(10, Math.round(vals.brake))));
    renderAdvVal("brake");
  }
  if (Number.isFinite(Number(vals.limit))) {
    const d = speedRange(dev || importedDevices[activeIndex], "s");
    $("advLimit").value = String(Math.max(d.min, Math.min(d.max, Math.round(vals.limit))));
    renderAdvVal("limit");
  }
}
// Restore the last values known for this profile, so the sliders show the
// scooter's real settings even if the live read cannot complete.
function loadAdvInputs(dev) {
  renderAdvLimitLabel(dev);
  const a = (dev && dev.adv) || {};
  updateAdvSliders({ accel: a.accel, brake: a.brake, limit: a.limit }, dev);
}
$("advAccel").addEventListener("input", () => renderAdvVal("accel"));
$("advBrake").addEventListener("input", () => renderAdvVal("brake"));
$("advLimit").addEventListener("input", () => renderAdvVal("limit"));
// Apply each response/limit control as soon as it is changed. There is no
// combined "Save settings" step: the S limit, acceleration and brake are
// independent controller settings, and a combined status hid which part was
// actually applied.
let advApplyBusy = false;
async function applyAdvSetting(key) {
  if (!tuya || tuya.kind !== "zydtech") { toast(t.status_disconnected); return; }
  if (!armed) { toast(t.arm_needed); return; }
  if (advApplyBusy) return;
  const dev = importedDevices[activeIndex] || {};
  const status = $("advStatus");
  const show = msg => {
    if (!status) return;
    status.textContent = msg || "";
    if (msg) setTimeout(() => { if (status.textContent === msg) status.textContent = ""; }, 3000);
  };
  advApplyBusy = true;
  try {
    if (key === "limit") {
      const d = speedRange(dev, "s");
      let v = Math.round(Number($("advLimit").value));
      if (!Number.isFinite(v)) v = d.max;
      v = Math.max(d.min, Math.min(d.max, v));
      $("advLimit").value = String(v);
      renderAdvVal("limit");
      const ok = await tuya.setSpeedLimit(v);
      if (ok) updateActiveDevice({ adv: Object.assign({}, dev.adv || {}, { limit: v }) });
      show(ok ? t.adv_limit_saved : t.adv_limit_failed);
      return;
    }
    const clamp = v => Math.max(1, Math.min(10, Math.round(Number(v))));
    const accel = clamp($("advAccel").value);
    const brake = clamp($("advBrake").value);
    $("advAccel").value = String(accel);
    $("advBrake").value = String(brake);
    renderAdvVal("accel");
    renderAdvVal("brake");
    const applied = await tuya.setAdvParams({ accel, brake });
    if (applied && applied.unchanged) {
      show(t.adv_no_change);
      return;
    }
    if (applied) {
      const values = Object.assign({}, applied);
      delete values.unconfirmed;
      updateActiveDevice({ adv: Object.assign({}, dev.adv || {}, values) });
    }
    show(key === "accel" ? t.adv_accel_sent : t.adv_brake_sent);
  } catch (e) {
    log("controller write failed: " + (e && e.message ? e.message : e));
    show(t.adv_not_confirmed);
  } finally {
    advApplyBusy = false;
  }
}
$("advAccel").addEventListener("change", () => applyAdvSetting("accel"));
$("advBrake").addEventListener("change", () => applyAdvSetting("brake"));
$("advLimit").addEventListener("change", () => applyAdvSetting("limit"));

// ---- export credentials + settings as a JSON backup ----
function buildExport() {
  let tts = {};
  try { tts = JSON.parse(localStorage.getItem(LS_TTS) || "{}"); } catch (_) {}
  return {
    app: "e-Scooter-PWA",
    version: APP_VERSION,
    exported_at: new Date().toISOString(),
    devices: importedDevices.map(d => Object.assign({}, d)),
    settings: {
      lang: lang,
      unit: unit,
      armed: armed,
      warn: { on: Warn.on, kmh: Warn.kmh },
      tts: tts,
      voice: localStorage.getItem(LS_VOICE) || "",
    },
  };
}

$("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(buildExport(), null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "escooter-backup-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("exportStatus").textContent = t.export_ok;
  setTimeout(() => { $("exportStatus").textContent = ""; }, 2500);
  log("exported " + importedDevices.length + " scooter(s) + settings");
});

// ---- dump every known datapoint value to a timestamped JSON file ----
function downloadJson(filename, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function jsonable(v) {
  if (v instanceof Uint8Array) return "0x" + hex(v).replace(/\s+/g, "");
  if (typeof v === "bigint") return v.toString();
  return v;
}

function dpMetaMap() {
  const m = new Map();
  const spec = deviceSpec || {};
  for (const d of (spec.functions || [])) m.set(d.dp_id, { code: d.code || "", type: d.type || "", kind: "function" });
  for (const d of (spec.status || [])) m.set(d.dp_id, { code: d.code || "", type: d.type || "", kind: "status" });
  return m;
}

function buildDpDump() {
  const meta = dpMetaMap();
  const ids = new Set([...lastDp.keys(), ...observed, ...specIds]);
  const datapoints = [];
  for (const id of [...ids].sort((a, b) => a - b)) {
    const m = meta.get(id) || {};
    const reported = lastDp.has(id);
    datapoints.push({
      dp_id: id,
      code: m.code || "",
      kind: m.kind || (specIds.has(id) ? "spec" : "observed"),
      type: m.type || "",
      value: reported ? jsonable(lastDp.get(id)) : null,
      reported: reported,
    });
  }
  const dev = importedDevices[activeIndex] || {};
  return {
    timestamp: new Date().toISOString(),
    app: "e-Scooter-PWA",
    version: APP_VERSION,
    connected: !!tuya,
    last_seen: lastSeenAt || lastDpAt || null,
    scooter: {
      name: dev.device_name || "",
      device_id: dev.device_id || "",
      uuid: dev.uuid || "",
    },
    datapoints: datapoints,
  };
}

function dumpDps() {
  const data = buildDpDump();
  const stamp = data.timestamp.replace(/[:.]/g, "-");
  downloadJson("escooter-dps-" + stamp + ".json", data);
  log("dumped " + data.datapoints.length + " datapoint(s) to JSON (" + data.timestamp + ")");
  toast(t.dump_done(data.datapoints.length));
}

// Restore app settings saved by buildExport() (called when importing a backup).
function applySettings(s) {
  if (!s || typeof s !== "object") return;
  if (s.lang && i18n[s.lang] && s.lang !== lang) setLang(s.lang);
  if (s.unit && UNITS[s.unit]) setUnit(s.unit);
  if (typeof s.armed === "boolean") {
    armed = s.armed;
    localStorage.setItem("escooter.armed", armed ? "1" : "0");
    if (tuya) tuya.allowWrites = armed;
    buildControls(deviceSpec);
  }
  if (s.warn && typeof s.warn === "object") {
    Warn.on = !!s.warn.on;
    if (Number.isFinite(Number(s.warn.kmh))) Warn.kmh = Number(s.warn.kmh);
    localStorage.setItem(LS_WARN, Warn.on ? "1" : "0");
    localStorage.setItem(LS_WARNKMH, String(Warn.kmh));
    Warn.was = false;
    updateWarnUi();
  }
  if (s.tts && typeof s.tts === "object") {
    localStorage.setItem(LS_TTS, JSON.stringify(s.tts));
    if (s.tts.every) ttsEvery.value = s.tts.every;
    if (s.tts.max !== undefined) ttsMax.value = s.tts.max;
  }
  if (s.voice) {
    localStorage.setItem(LS_VOICE, s.voice);
    populateVoices();
  }
}

// ---- offline "last-seen" state (persisted in IndexedDB via offline_state.js) ----
// While we are connected we keep saving the last datapoints the scooter
// reported. When we are not connected we show that stored snapshot instead, so
// the rider can still review the scooter's last known state.
let lastSeenAt = null; // ISO time of the snapshot currently on screen
let lastDpAt = null;   // ISO time of the last datapoint actually received
let _stateSaveTimer = null;

function stateKeyFor(dev) {
  if (!dev) return "";
  return dev.device_id || dev.uuid || dev.device_name || "";
}

function scheduleLastSeenSave() {
  clearTimeout(_stateSaveTimer);
  _stateSaveTimer = setTimeout(saveLastSeenNow, 1500);
}

function saveLastSeenNow() {
  const dev = importedDevices[activeIndex];
  const key = stateKeyFor(dev);
  if (!key || !lastDp.size) return;
  const dps = {};
  for (const [id, v] of lastDp) dps[id] = v;
  lastSeen_set(key, { at: lastDpAt || new Date().toISOString(), name: (dev && dev.device_name) || "", dps: dps });
}

function formatSeen(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  const p = n => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " +
    p(d.getHours()) + ":" + p(d.getMinutes());
}

function renderLastSeenNote() {
  const el = $("lastSeenNote");
  if (!el) return;
  if (tuya || !lastSeenAt) { el.hidden = true; el.textContent = ""; return; }
  el.hidden = false;
  el.textContent = t.last_seen(formatSeen(lastSeenAt));
}

// Push the values currently in lastDp back into the freshly-built controls, so
// the tiles/read-outs reflect the stored snapshot after a rebuild.
function refillFromLastDp() {
  const ids = [...lastDp.keys()].sort((a, b) => a - b);
  for (const id of ids) {
    const v = lastDp.get(id);
    observed.add(id);
    addObservedTile(id);
    const handlers = dpUi.get(id);
    if (handlers) for (const fn of handlers) fn(v);
    updateRideCard(id, v);
    updateGear(id, v, undefined);
    updateLock(id, v, undefined);
    updateHeadlight(id, v, undefined);
    updateCruise(id, v, undefined);
    updateStartMode(id, v, undefined);
    updatePanelUnit(id, v, undefined);
    updateOffline(id, v);
  }
}

// Reset the on-screen state and, while offline, fill it from the stored snapshot.
function showDeviceState(dev) {
  lastSeenAt = null;
  lastDp.clear();
  observed.clear();
  lastBatteryPct = null;
  lastVoltageV = null;
  currentGear = null;
  currentLock = null;
  currentLight = null;
  headlightSeen = false;
  lastLightHintAt = 0;
  currentCruise = null;
  currentStartMode = null;
  currentPanelUnit = null;

  buildControls(deviceSpec);
  buildRideCards();
  buildModeButtons();
  renderLock();
  renderLight();
  renderCruise();
  renderLastSeenNote();
  if (tuya) return;

  const key = stateKeyFor(dev);
  if (!key) return;
  Promise.resolve(lastSeen_get(key)).then(rec => {
    // Bail if we connected or switched scooter while the read was in flight.
    if (tuya || stateKeyFor(importedDevices[activeIndex]) !== key) return;
    if (!rec || !rec.dps) return;
    lastSeenAt = rec.at || null;
    const ids = Object.keys(rec.dps).map(Number);
    for (const id of ids) lastDp.set(id, rec.dps[id]);
    refillFromLastDp();
    renderLastSeenNote();
    log("restored last-seen state (" + ids.length + " dp) from " + formatSeen(lastSeenAt));
  });
}

// Restore the saved scooter list from this browser.
function restoreDevices() {
  try {
    const saved = JSON.parse(localStorage.getItem(LS_DEVICES) || "[]");
    if (Array.isArray(saved) && saved.length) importedDevices = saved;
  } catch (_) {}
  const hadSavedList = importedDevices.length > 0;
  ensureDevices();

  // One-time migration: older versions stored a single scooter's credentials in
  // escooter.local_key / .device_id / .uuid. Fold them into the list so the
  // chosen profile still has its keys after this multi-device refactor.
  const legacy = {
    local_key: localStorage.getItem(LS_KEY) || "",
    device_id: localStorage.getItem(LS_DEVID) || "",
    uuid: localStorage.getItem(LS_UUID) || "",
  };
  const hasLegacy = !!(legacy.local_key || legacy.device_id || legacy.uuid);
  if (hasLegacy && !hadSavedList) {
    Object.assign(importedDevices[0], legacy, {
      device_name: localStorage.getItem(LS_NAME) || importedDevices[0].device_name || "Scooter 1",
    });
    persistDevices();
    log("migrated your saved credentials into profile 1");
  } else if (hasLegacy && legacy.device_id) {
    const match = importedDevices.find(d => !d.local_key && deviceKey(d) === legacy.device_id.toLowerCase());
    if (match) { match.local_key = legacy.local_key; match.uuid = match.uuid || legacy.uuid; persistDevices(); }
  }

  // Pick the last active profile. Match by device id or uuid, and guard against
  // an empty saved id matching a blank profile (which would override the saved
  // active index).
  const savedId = (localStorage.getItem(LS_DEVID) || "").toLowerCase();
  let idx = savedId
    ? importedDevices.findIndex(d => deviceKey(d) === savedId || deviceUuid(d) === savedId)
    : -1;
  if (idx < 0) idx = Number(localStorage.getItem(LS_ACTIVE) || 0);
  if (!(idx >= 0 && idx < importedDevices.length)) idx = 0;
  selectDevice(idx);
  const dev = importedDevices[activeIndex];
  if (dev && (dev.functions || dev.status)) {
    deviceSpec = { functions: dev.functions || [], status: dev.status || [], name: deviceLabel(dev, activeIndex) };
  }
}

// -------------------------
// 8. Datapoint spec -> UI
// -------------------------
const DT = TuyaDT;
const DT_NAMES = Object.fromEntries(Object.entries(DT).map(([k, v]) => [v, k]));
const dpUi = new Map(); // dp_id -> [update fn]

// Friendly names for datapoints we have identified, so Debug shows e.g.
// "dp 1 (lock)" instead of a bare "dp 1".
const KNOWN_DPS = {
  1: "dp_lock",
  2: "dp_panel_speed",
  3: "dp_battery",
  5: "dp_trip_dist",
  6: "dp_trip_time",
  8: "dp_headlight",
  11: "dp_panel_unit",
  12: "dp_odometer",
  13: "dp_cruise",
  15: "dp_gear",
  16: "dp_start_mode",
  18: "dp_temp",
  20: "dp_voltage",
  101: "dp_speed_eco",
  102: "dp_speed_d",
  103: "dp_speed_s",
  104: "dp_offline",
};
function dpLabel(id, code) {
  const key = KNOWN_DPS[id];
  if (key && t[key]) return "dp " + id + " (" + t[key] + ")";
  return code || ("dp " + id);
}

function specToDt(type) {
  switch (String(type || "").toLowerCase()) {
    case "boolean": return DT.BOOL;
    case "enum": return DT.ENUM;
    case "value":
    case "integer": return DT.VALUE;
    case "string": return DT.STRING;
    case "bitmap": return DT.BITMAP;
    case "json":
    case "raw": return DT.RAW;
    default: return DT.VALUE;
  }
}

function parseValues(spec) {
  try { return JSON.parse(spec.values || "{}") || {}; } catch (_) { return {}; }
}

function registerDpEl(dpId, update) {
  if (!dpUi.has(dpId)) dpUi.set(dpId, []);
  dpUi.get(dpId).push(update);
  if (lastDp.has(dpId)) update(lastDp.get(dpId)); // replay the last known value
}

function rawToDisplay(v, scale) { return scale ? v / Math.pow(10, scale) : v; }
function displayToRaw(v, scale) { return scale ? Math.round(v * Math.pow(10, scale)) : Math.round(v); }

function formatDpValue(dpDef, v) {
  const dt = specToDt(dpDef.type);
  const values = parseValues(dpDef);
  if (v instanceof Uint8Array) return hex(v);
  if (dt === DT.BOOL) return v ? t.on : t.off;
  if (dt === DT.ENUM) {
    const range = Array.isArray(values.range) ? values.range : [];
    return (range[v] !== undefined ? range[v] : v) + (values.unit ? " " + values.unit : "");
  }
  if (dt === DT.VALUE) {
    return rawToDisplay(v, Number(values.scale || 0)) + (values.unit ? " " + values.unit : "");
  }
  return String(v) + (values.unit ? " " + values.unit : "");
}

// Read-only tile: shows a datapoint's identity and its live reported value.
// Used for status datapoints and for every datapoint while commands are disarmed.
function makeTile(dpDef) {
  const dpId = dpDef.dp_id;
  const tile = document.createElement("div");
  tile.className = "tile";

  const lab = document.createElement("div");
  lab.className = "tile-label";
  lab.textContent = dpLabel(dpId, dpDef.code);

  const meta = document.createElement("div");
  meta.className = "tile-meta";
  meta.textContent = "dp " + dpId + " · " + (dpDef.type || "?") + " · " + t.read_only;

  const val = document.createElement("div");
  val.className = "tile-value";
  val.textContent = "–";

  tile.appendChild(lab);
  tile.appendChild(meta);
  tile.appendChild(val);
  registerDpEl(dpId, v => { val.textContent = formatDpValue(dpDef, v); });
  return tile;
}

function sectionTitle(text) {
  const h = document.createElement("h2");
  h.textContent = text;
  return h;
}

// ---- confirmation for outgoing commands (non-blocking) ----
let _confirmResolve = null;
function askConfirm(label, valueText) {
  if (!tuya) return Promise.resolve(false);
  confirmBody.textContent = t.confirm_body(label, valueText);
  confirmOverlay.hidden = false;
  requestAnimationFrame(() => confirmOverlay.classList.add("open"));
  return new Promise(resolve => { _confirmResolve = resolve; });
}
function closeConfirm(result) {
  confirmOverlay.classList.remove("open");
  setTimeout(() => { confirmOverlay.hidden = true; }, 250);
  const r = _confirmResolve; _confirmResolve = null;
  if (r) r(result);
}
$("confirmCancelBtn").onclick = () => closeConfirm(false);
$("confirmSendBtn").onclick = () => closeConfirm(true);
confirmOverlay.addEventListener("click", e => { if (e.target === confirmOverlay) closeConfirm(false); });

// Generic yes/no prompt that reuses the confirm overlay and restores the
// command-confirmation labels afterwards (e.g. "remember this Bluetooth name?").
function askPrompt(title, body, okLabel, cancelLabel) {
  $("confirmTitle").textContent = title;
  confirmBody.textContent = body;
  $("confirmSendBtn").textContent = okLabel || t.confirm_send;
  $("confirmCancelBtn").textContent = cancelLabel || t.confirm_cancel;
  confirmOverlay.hidden = false;
  requestAnimationFrame(() => confirmOverlay.classList.add("open"));
  return new Promise(resolve => {
    _confirmResolve = (result) => {
      $("confirmTitle").textContent = t.confirm_title;
      $("confirmSendBtn").textContent = t.confirm_send;
      $("confirmCancelBtn").textContent = t.confirm_cancel;
      resolve(result);
    };
  });
}

// The ONLY function that writes datapoints to the scooter. It requires the
// arm-switch to be on (tuya.allowWrites). `confirm` adds one confirmation first,
// used only by the raw Debug controls; the normal Ride / Settings controls send
// directly. Declining reverts the control.
function requestSend(dpId, dt, rawValue, displayText, revert, onSent, confirm, opts) {
  if (!tuya) { toast(t.status_disconnected); return; }
  if (!armed) { toast(t.arm_needed); return; }
  const doSend = () => {
    log("→ dp " + dpId + " (" + (DT_NAMES[dt] || dt) + ") = " + (rawValue instanceof Uint8Array ? hex(rawValue) : rawValue));
    try {
      tuya.sendDp(dpId, dt, rawValue, opts);
      if (onSent) onSent();
      toast(t.sent);
      // Ask the scooter to re-report shortly after, so the log/UI shows the
      // value it actually settled on (not just the echo we wrote).
      setTimeout(() => { if (tuya) tuya.requestStatus(); }, 600);
    } catch (e) {
      log("send failed: " + (e && e.message ? e.message : e));
      toast("send failed: " + (e && e.message ? e.message : e));
    }
  };
  if (!confirm) { doSend(); return; }
  askConfirm("dp " + dpId, displayText).then(ok => {
    if (!ok) { if (revert) revert(); return; }
    doSend();
  });
}

// Interactive control for a writable (function) datapoint.
function makeControl(dpDef) {
  const dpId = dpDef.dp_id;
  const dt = specToDt(dpDef.type);
  const values = parseValues(dpDef);

  const tile = document.createElement("div");
  tile.className = "tile tile-control";

  const lab = document.createElement("div");
  lab.className = "tile-label";
  lab.textContent = dpLabel(dpId, dpDef.code);

  const meta = document.createElement("div");
  meta.className = "tile-meta";
  meta.textContent = "dp " + dpId + " · " + (dpDef.type || "?") + " · " + t.writable;

  const val = document.createElement("div");
  val.className = "tile-value";
  val.textContent = "–";

  tile.appendChild(lab);
  tile.appendChild(meta);

  let apply = function () {};

  if (dt === DT.BOOL) {
    const wrap = document.createElement("label");
    wrap.className = "switch";
    const input = document.createElement("input");
    input.type = "checkbox";
    const knob = document.createElement("span");
    knob.className = "slider";
    wrap.appendChild(input);
    wrap.appendChild(knob);
    input.addEventListener("change", () => {
      const want = input.checked ? 1 : 0;
      requestSend(dpId, DT.BOOL, want, input.checked ? t.on : t.off,
        () => { input.checked = !input.checked; }, null, true, { raw: true });
    });
    apply = v => { input.checked = !!v; };
    tile.appendChild(wrap);
    tile.appendChild(val);
  } else if (dt === DT.ENUM) {
    const range = Array.isArray(values.range) ? values.range : [];
    const sel = document.createElement("select");
    sel.className = "control-select";
    range.forEach((label, i) => {
      const o = document.createElement("option");
      o.value = String(i);
      o.textContent = label;
      sel.appendChild(o);
    });
    sel.addEventListener("change", () => {
      const v = Number(sel.value);
      requestSend(dpId, DT.ENUM, v, formatDpValue(dpDef, v), null, null, true, { raw: true });
    });
    apply = v => { sel.value = String(v); };
    tile.appendChild(sel);
    tile.appendChild(val);
  } else if (dt === DT.VALUE || dt === DT.BITMAP) {
    const scale = Number(values.scale || 0);
    const step = scale ? Math.pow(10, -scale) : 1;
    const num = document.createElement("input");
    num.type = "number";
    num.className = "control-num";
    num.step = String(step);
    if (values.min !== undefined) num.min = String(rawToDisplay(Number(values.min), scale));
    if (values.max !== undefined) num.max = String(rawToDisplay(Number(values.max), scale));
    const btn = document.createElement("button");
    btn.className = "ghost";
    btn.textContent = t.send;
    btn.onclick = () => {
      const raw = displayToRaw(Number(num.value), scale);
      requestSend(dpId, dt, raw, formatDpValue(dpDef, raw), null, null, true, { raw: true });
    };
    apply = v => { if (document.activeElement !== num) num.value = String(rawToDisplay(v, scale)); };
    const row = document.createElement("div");
    row.className = "control-row";
    row.appendChild(num);
    row.appendChild(btn);
    tile.appendChild(row);
    tile.appendChild(val);
  } else {
    // string / raw: free-form bytes
    const inp = document.createElement("input");
    inp.type = "text";
    inp.className = "control-num";
    const btn = document.createElement("button");
    btn.className = "ghost";
    btn.textContent = t.send;
    btn.onclick = () => {
      const bytes = new TextEncoder().encode(inp.value);
      requestSend(dpId, dt, bytes, inp.value, null, null, true, { raw: true });
    };
    apply = v => { if (document.activeElement !== inp) inp.value = v instanceof Uint8Array ? hex(v) : String(v); };
    const row = document.createElement("div");
    row.className = "control-row";
    row.appendChild(inp);
    row.appendChild(btn);
    tile.appendChild(row);
    tile.appendChild(val);
  }

  registerDpEl(dpId, v => { val.textContent = formatDpValue(dpDef, v); apply(v); });
  return tile;
}

// ---- global control state ----
// Sending is armed by default; the user can turn it off and that choice is
// remembered. Each send still shows a confirmation.
let armed = localStorage.getItem("escooter.armed") !== "0";
const lastDp = new Map();        // dp_id -> last reported value
const observed = new Set();      // dp_ids seen on the wire
let specIds = new Set();         // dp_ids described by the loaded spec

function armSwitchEl() {
  const tile = document.createElement("div");
  tile.className = "tile tile-control arm" + (armed ? " on" : "");

  const lab = document.createElement("div");
  lab.className = "tile-label";
  lab.textContent = t.arm_label;

  const hint = document.createElement("div");
  hint.className = "tile-meta";
  hint.textContent = t.arm_hint;

  const wrap = document.createElement("label");
  wrap.className = "switch";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = armed;
  input.disabled = !tuya;
  const knob = document.createElement("span");
  knob.className = "slider";
  wrap.appendChild(input);
  wrap.appendChild(knob);
  input.addEventListener("change", () => {
    armed = input.checked;
    localStorage.setItem("escooter.armed", armed ? "1" : "0");
    if (tuya) tuya.allowWrites = armed;
    log("commands " + (armed ? "ENABLED" : "disabled"));
    buildControls(deviceSpec);
  });

  tile.appendChild(lab);
  tile.appendChild(hint);
  tile.appendChild(wrap);
  return tile;
}

function addObservedTile(id) {
  if (specIds.has(id)) return; // already shown via the spec
  const el = document.getElementById("observedTiles");
  if (!el || el.querySelector('[data-dp="' + id + '"]')) return;
  const tile = makeTile({ dp_id: id, type: "observed", code: "" });
  tile.dataset.dp = String(id);
  el.appendChild(tile);
}

function buildManual() {
  const sec = document.createElement("section");
  sec.className = "section";
  sec.appendChild(sectionTitle(t.manual_title));

  const hint = document.createElement("div");
  hint.className = "tile-meta manual-hint";
  hint.textContent = t.manual_hint;
  sec.appendChild(hint);

  const idIn = document.createElement("input");
  idIn.type = "number";
  idIn.className = "control-num small";
  idIn.placeholder = t.manual_id;

  const typeSel = document.createElement("select");
  typeSel.className = "control-select";
  for (const name of ["boolean", "value", "enum", "string", "bitmap", "raw"]) {
    const o = document.createElement("option");
    o.value = name;
    o.textContent = name;
    typeSel.appendChild(o);
  }

  const valIn = document.createElement("input");
  valIn.type = "text";
  valIn.className = "control-num";
  valIn.placeholder = t.manual_value;

  const btn = document.createElement("button");
  btn.className = "ghost";
  btn.textContent = t.manual_send;
  btn.disabled = !armed;
  btn.onclick = () => {
    const id = Number(idIn.value);
    if (!armed || !tuya || !Number.isFinite(id)) return;
    const dt = specToDt(typeSel.value);
    let raw;
    if (dt === DT.BOOL) raw = /^(1|true|on|yes)$/i.test(valIn.value.trim()) ? 1 : 0;
    else if (dt === DT.VALUE || dt === DT.ENUM || dt === DT.BITMAP) raw = parseInt(valIn.value, 10) || 0;
    else raw = new TextEncoder().encode(valIn.value);
    requestSend(id, dt, raw, valIn.value, null, null, true, { raw: true });
  };

  const queryBtn = document.createElement("button");
  queryBtn.className = "ghost";
  queryBtn.textContent = t.query_status;
  queryBtn.disabled = !tuya;
  queryBtn.onclick = () => {
    if (!tuya) { toast(t.status_disconnected); return; }
    log("query: requesting current datapoints from the scooter");
    tuya.requestStatus();
    toast(t.query_status);
    setTimeout(() => { if (tuya) tuya.requestStatus(); }, 400);
  };

  const dumpBtn = document.createElement("button");
  dumpBtn.className = "ghost";
  dumpBtn.textContent = t.dump_dps;
  dumpBtn.onclick = dumpDps;

  const fields = document.createElement("div");
  fields.className = "control-fields";
  fields.appendChild(idIn);
  fields.appendChild(typeSel);
  fields.appendChild(valIn);
  fields.appendChild(btn);
  fields.appendChild(queryBtn);
  fields.appendChild(dumpBtn);
  sec.appendChild(fields);

  // Raw frame console for the AOVO/Zydtech protocol. It is intentionally
  // Debug-only and always asks for confirmation like the other raw controls.
  if (tuya && tuya.kind === "zydtech") {
    const rawTitle = document.createElement("h3");
    rawTitle.className = "sheet-section-title";
    rawTitle.textContent = t.raw_title;
    const rawHint = document.createElement("div");
    rawHint.className = "tile-meta manual-hint";
    rawHint.textContent = t.raw_hint;
    const rawIn = document.createElement("input");
    rawIn.type = "text";
    rawIn.className = "control-num";
    rawIn.placeholder = "ab 00 0a ...";
    const rawTarget = document.createElement("select");
    rawTarget.className = "control-select";
    for (const [value, label] of [["data", t.raw_target_data], ["cmd", t.raw_target_cmd]]) {
      const o = document.createElement("option");
      o.value = value;
      o.textContent = label;
      rawTarget.appendChild(o);
    }
    const rawBtn = document.createElement("button");
    rawBtn.className = "ghost";
    rawBtn.textContent = t.raw_send;
    rawBtn.disabled = !armed;
    rawBtn.onclick = async () => {
      if (!armed || !tuya || tuya.kind !== "zydtech") return;
      const ok = await askConfirm(t.raw_title, rawIn.value);
      if (!ok) return;
      try {
        await tuya.sendRaw(rawIn.value, rawTarget.value);
        toast(t.sent);
      } catch (e) {
        toast("send failed: " + (e && e.message ? e.message : e));
      }
    };
    const rawFields = document.createElement("div");
    rawFields.className = "control-fields";
    rawFields.appendChild(rawIn);
    rawFields.appendChild(rawTarget);
    rawFields.appendChild(rawBtn);
    sec.appendChild(rawTitle);
    sec.appendChild(rawHint);
    sec.appendChild(rawFields);
  }
  return sec;
}

// Build the whole controls area: the arm-switch, then spec-driven controls
// (interactive only when armed), status tiles, live observed tiles, and a
// manual sender for datapoints we don't have a spec for yet.
function buildControls(spec) {
  controlsEl.textContent = "";
  dpUi.clear();

  const funcs = (spec && spec.functions) || [];
  const status = (spec && spec.status) || [];
  specIds = new Set([...funcs, ...status].map(d => d.dp_id));

  const armSec = document.createElement("section");
  armSec.className = "section";
  const armWrap = document.createElement("div");
  armWrap.className = "tiles";
  armWrap.appendChild(armSwitchEl());
  armSec.appendChild(armWrap);
  controlsEl.appendChild(armSec);

  if (funcs.length) {
    const sec = document.createElement("section");
    sec.className = "section";
    sec.appendChild(sectionTitle(t.section_controls));
    const tiles = document.createElement("div");
    tiles.className = "tiles";
    for (const dp of funcs) tiles.appendChild(armed ? makeControl(dp) : makeTile(dp));
    sec.appendChild(tiles);
    controlsEl.appendChild(sec);
  }

  if (status.length) {
    const sec = document.createElement("section");
    sec.className = "section";
    sec.appendChild(sectionTitle(t.section_status));
    const tiles = document.createElement("div");
    tiles.className = "tiles";
    for (const dp of status) tiles.appendChild(makeTile(dp));
    sec.appendChild(tiles);
    controlsEl.appendChild(sec);
  }

  const obsSec = document.createElement("section");
  obsSec.className = "section";
  obsSec.appendChild(sectionTitle(t.section_datapoints));
  const obsTiles = document.createElement("div");
  obsTiles.className = "tiles";
  obsTiles.id = "observedTiles";
  obsSec.appendChild(obsTiles);
  controlsEl.appendChild(obsSec);
  for (const id of observed) addObservedTile(id);

  controlsEl.appendChild(buildManual());
}

function onDp(dp) {
  lastDp.set(dp.id, dp.value);
  observed.add(dp.id);
  lastDpAt = new Date().toISOString();
  scheduleLastSeenSave();
  log("← dp " + dp.id + " (" + (DT_NAMES[dp.type] || dp.type) + ") = " +
    (dp.value instanceof Uint8Array ? hex(dp.value) : dp.value));
  const handlers = dpUi.get(dp.id);
  if (handlers) for (const fn of handlers) fn(dp.value);
  addObservedTile(dp.id);
  updateRideCard(dp.id, dp.value);
  updateGear(dp.id, dp.value, dp.type);
  updateLock(dp.id, dp.value, dp.type);
  updateHeadlight(dp.id, dp.value, dp.type);
  updateCruise(dp.id, dp.value, dp.type);
  updateStartMode(dp.id, dp.value, dp.type);
  updatePanelUnit(dp.id, dp.value, dp.type);
  updateSpeedFromDp(dp.id, dp.value);
  updateOffline(dp.id, dp.value);
}

// -------------------------
// 8b. Ride view: GPS speed, units, scooter read-outs, voice
// -------------------------
const unitBtns = { kmh: $("unitKmh"), mph: $("unitMph"), ms: $("unitMs") };
function setUnit(u) {
  if (!UNITS[u]) return;
  unit = u;
  localStorage.setItem(LS_UNIT, u);
  for (const [k, b] of Object.entries(unitBtns)) b.classList.toggle("is-active", k === u);
  $("rideSpeedUnit").textContent = UNITS[u].speedLabel;
  $("rideMaxUnit").textContent = UNITS[u].speedLabel;
  $("rideAvgUnit").textContent = UNITS[u].speedLabel;
  $("rideTripUnit").textContent = UNITS[u].distLabel;
  for (const [id, e] of rideCards) if (e.raw !== undefined) updateRideCard(id, e.raw);
  Geo.render();
  renderModeLimits();
  renderGearHelp();
  updateRangeEstimate();
  if (typeof updateWarnUi === "function") updateWarnUi();
}
for (const [u, b] of Object.entries(unitBtns)) b.onclick = () => setUnit(u);

// ---- speed warning ----
const LS_WARN = "escooter.warn";
const LS_WARNKMH = "escooter.warn_kmh";
const Warn = {
  on: localStorage.getItem(LS_WARN) === "1",
  kmh: Number(localStorage.getItem(LS_WARNKMH)) || 25,
  was: false,
};
const warnToggle = $("warnToggle");
const warnSpeed = $("warnSpeed");
function warnDisplay() { return Math.round(Warn.kmh * UNITS[unit].speed); }
function updateWarnUi() {
  $("warnUnit").textContent = UNITS[unit].speedLabel;
  if (document.activeElement !== warnSpeed) warnSpeed.value = String(warnDisplay());
  warnToggle.checked = Warn.on;
  $("warnState").textContent = Warn.on ? t.warn_at(warnDisplay(), UNITS[unit].speedLabel) : t.warn_off;
}
warnToggle.addEventListener("change", () => {
  Warn.on = warnToggle.checked;
  localStorage.setItem(LS_WARN, Warn.on ? "1" : "0");
  Warn.was = false;
  updateWarnUi();
});
warnSpeed.addEventListener("change", () => {
  const v = Math.max(1, Number(warnSpeed.value) || 1);
  Warn.kmh = v / UNITS[unit].speed;
  localStorage.setItem(LS_WARNKMH, String(Warn.kmh));
  updateWarnUi();
});
function checkSpeedWarn() {
  const U = UNITS[unit];
  const over = Warn.on && Geo.running && Geo.speedKmh > Warn.kmh;
  $("rideSpeed").classList.toggle("is-warn", over);
  if (over && !Warn.was) {
    Warn.was = true;
    toast(t.warn_over(Math.round(Geo.speedKmh * U.speed), U.speedLabel));
    if (navigator.vibrate) { try { navigator.vibrate(200); } catch (_) {} }
  } else if (!over) {
    Warn.was = false;
  }
}
updateWarnUi();

function haversine(a, b) {
  const R = 6371000, rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function fmtTime(secs) {
  const m = Math.floor(secs / 60), s = Math.floor(secs % 60);
  return m + ":" + String(s).padStart(2, "0");
}
// Longer durations for the range estimate: "48 min" or "1 h 12 min".
function fmtDuration(secs) {
  const total = Math.max(0, Math.round(secs / 60));
  const h = Math.floor(total / 60), m = total % 60;
  return h > 0 ? h + " h " + m + " min" : m + " min";
}
// One decimal for speeds, but plain "0" when stopped (not "0.0").
function fmtSpeed(x) {
  return x <= 0 ? "0" : x.toFixed(1);
}
// Fixed decimals for distances, but plain "0" when none (not "0.00").
function fmtDist(x, dec) {
  return x <= 0 ? "0" : x.toFixed(dec);
}

// Fallback speed (only when coords.speed is null), mirroring pwa-geolocation:
// speed from an averaged start point → the current fix, then the average of the
// recent samples over a 30 s window.
const GEO_START_WINDOW = 30000;
function geoStartPoint(hist, now) {
  if (!hist.length) return { lat: 0, lon: 0, t: now };
  const pts = (now - hist[0].t < GEO_START_WINDOW && hist.length > 1) ? hist.slice(0, -1) : hist;
  let lat = 0, lon = 0, tt = 0;
  for (const p of pts) { lat += p.lat; lon += p.lon; tt += p.t; }
  const n = pts.length;
  return { lat: lat / n, lon: lon / n, t: tt / n };
}

const Geo = {
  watchId: null, running: false, lastPos: null, timer: null,
  tripM: 0, maxKmh: 0, sumKmh: 0, samples: 0, startedAt: 0, speedKmh: 0,
  hist: [], speedSamples: [],
  start() {
    if (!("geolocation" in navigator)) { log(t.gps_unsupported); return; }
    this.tripM = 0; this.maxKmh = 0; this.sumKmh = 0; this.samples = 0;
    this.speedKmh = 0; this.lastPos = null; this.hist = []; this.speedSamples = [];
    this.startedAt = Date.now(); this.running = true;
    $("gpsBtn").textContent = t.gps_stop;
    $("rideGpsState").textContent = t.gps_waiting;
    $("rideGpsCoords").textContent = "";
    this.timer = setInterval(() => this.render(), 1000);
    this.watchId = navigator.geolocation.watchPosition(
      (p) => this.onPos(p),
      (e) => { log("gps error: " + (e && e.message)); $("rideGpsState").textContent = t.gps_error + (e && e.message ? ": " + e.message : ""); },
      { enableHighAccuracy: true, maximumAge: 500, timeout: 15000 }
    );
    this.render();
  },
  stop() {
    if (this.watchId != null && navigator.geolocation) navigator.geolocation.clearWatch(this.watchId);
    this.watchId = null; this.running = false;
    clearInterval(this.timer); this.timer = null;
    $("gpsBtn").textContent = t.gps_start;
    $("rideGpsState").textContent = t.gps_off;
    $("rideGpsCoords").textContent = "";
    this.render();
  },
  onPos(pos) {
    const c = pos.coords, tms = pos.timestamp || Date.now();
    const native = (typeof c.speed === "number" && isFinite(c.speed) && c.speed >= 0) ? c.speed : null;
    const cur = { t: tms, lat: c.latitude, lon: c.longitude };
    // Keep the fixes inside the averaging window.
    this.hist.push(cur);
    this.hist = this.hist.filter(p => tms - p.t <= GEO_START_WINDOW);

    // Distance moved since the previous fix (used for the trip odometer).
    let moved = 0, dt = 0;
    if (this.lastPos) {
      dt = (tms - this.lastPos.t) / 1000;
      if (dt > 0) {
        const d = haversine(this.lastPos, cur);
        if (dt <= 10 && d <= 300) moved = d;   // reject teleports / stale fixes
      }
    }

    if (native != null) {
      // The device's own GNSS speed (coords.speed, m/s) is authoritative — use
      // it directly, even if it reads above the scooter's panel speed.
      this.speedKmh = native * 3.6;
    } else {
      // No coords.speed: estimate from an averaged start point → current fix,
      // then average the recent samples (pwa-geolocation's method).
      const start = geoStartPoint(this.hist, tms);
      const sdt = (tms - start.t) / 1000;
      const vSample = sdt > 0 ? haversine(start, cur) / sdt : 0;
      const nowMs = Date.now();
      this.speedSamples.push({ t: nowMs, v: vSample });
      this.speedSamples = this.speedSamples.filter(s => nowMs - s.t <= GEO_START_WINDOW);
      const avgV = this.speedSamples.reduce((s, x) => s + x.v, 0) / this.speedSamples.length;
      // GPS speed is never gated by the scooter's own panel value.
      this.speedKmh = avgV * 3.6;
    }

    if (this.speedKmh < 1) this.speedKmh = 0;
    if (this.speedKmh > this.maxKmh) this.maxKmh = this.speedKmh;
    if (this.speedKmh > 0) { this.sumKmh += this.speedKmh; this.samples++; }
    if (moved > 0 && this.speedKmh >= 1) this.tripM += moved;  // only while moving
    this.lastPos = { lat: c.latitude, lon: c.longitude, t: tms };
    $("rideGpsState").textContent = t.gps_tracking + (c.accuracy ? "  ±" + Math.round(c.accuracy) + " m" : "");
    $("rideGpsCoords").textContent = "\ud83d\udccd " + c.latitude.toFixed(6) + ", " + c.longitude.toFixed(6);
    this.render();
  },
  render() {
    const U = UNITS[unit];
    $("rideSpeed").textContent = fmtSpeed(this.speedKmh * U.speed);
    $("rideTrip").textContent = fmtDist(this.tripM * U.dist, U.distDec);
    $("rideMax").textContent = fmtSpeed(this.maxKmh * U.speed);
    $("rideAvg").textContent = this.samples ? fmtSpeed(this.sumKmh / this.samples * U.speed) : "0";
    $("rideTime").textContent = fmtTime(this.running ? (Date.now() - this.startedAt) / 1000 : 0);
    checkSpeedWarn();
  },
};
$("gpsBtn").onclick = () => (Geo.running ? Geo.stop() : Geo.start());

// Scooter read-outs on the Ride screen. dp ids are the ones this scooter
// reports; scale is decoded from the value (voltage /100, temp /10). dp 3 is a
// best guess for battery percentage until the DP spec confirms it.
// The remaining-range card is not a datapoint: it is computed from battery %,
// voltage and the active gear (see updateRangeEstimate).
const RANGE_CARD_ID = "range";
const RANGE_TIME_CARD_ID = "rangeTime";
let lastBatteryPct = null;
let lastVoltageV = null;
const RIDE_CARDS = [
  { id: 2, label: () => t.panel_speed, scale: 0, speed: true }, // scooter's own panel speed
  { id: 3, label: () => t.batt, scale: 0, unit: "%" },
  { id: 20, label: () => t.volt, scale: 2, unit: "V" },
  { id: 18, label: () => t.temp, scale: 1, unit: "°C" },
  { id: 12, label: () => t.odo, scale: 1, odo: true }, // total distance since purchase (raw/10 km)
  { id: 5, label: () => t.scooter_trip, scale: 0, trip: true }, // this trip's distance (raw/10 km)
  { id: 6, label: () => t.scooter_time, scale: 0, dur: true },  // this trip's time (seconds)
  { id: RANGE_CARD_ID, label: () => t.est_range, est: true },   // estimated remaining range
  { id: RANGE_TIME_CARD_ID, label: () => t.est_time, est: true }, // estimated remaining time
];
const rideCards = new Map();
function buildRideCards() {
  const host = $("rideCards");
  host.textContent = "";
  rideCards.clear();
  for (const c of RIDE_CARDS) {
    const tile = document.createElement("div"); tile.className = "tile";
    const lab = document.createElement("div"); lab.className = "tile-label";
    // Keep the datapoint id visible on every scooter read-out, so the value can
    // be matched to a dp in the Debug view / a spec. The estimate is not a dp.
    lab.textContent = c.est ? c.label() : c.label() + " (dp " + c.id + ")";
    const val = document.createElement("div"); val.className = "tile-value"; val.textContent = "–";
    tile.appendChild(lab); tile.appendChild(val);
    host.appendChild(tile);
    rideCards.set(c.id, { el: val, scale: c.scale, unit: c.unit, odo: !!c.odo, speed: !!c.speed, trip: !!c.trip, dur: !!c.dur, est: !!c.est, raw: undefined });
  }
  updateRangeEstimate();
}
function updateRideCard(id, v) {
  if (id === 3) lastBatteryPct = typeof v === "number" ? v : null;
  if (id === 20) lastVoltageV = typeof v === "number" ? v / 100 : null;
  const e = rideCards.get(id);
  if (!e || typeof v !== "number") return;
  e.raw = v;
  if (e.speed) {
    // dp 2 is the scooter's own panel speed (km/h); show it in the app's unit.
    const u = UNITS[unit];
    e.el.textContent = Math.round((v / Math.pow(10, e.scale)) * u.speed) + " " + u.speedLabel;
    return;
  }
  if (e.odo) {
    // dp 12 is ten times the kilometre value (24034 -> 2403.4 km).
    const u = UNITS[unit];
    e.el.textContent = ((v / 10) * u.distKm).toFixed(1) + " " + u.distLabel;
    return;
  }
  if (e.trip) {
    // dp 5 is this trip's distance, also ten times the kilometre value.
    const u = UNITS[unit];
    e.el.textContent = ((v / 10) * u.distKm).toFixed(1) + " " + u.distLabel;
    return;
  }
  if (e.dur) {
    // dp 6 is this trip's time in seconds (2316 -> 38:36).
    e.el.textContent = fmtTime(v);
    return;
  }
  const num = v / Math.pow(10, e.scale);
  e.el.textContent = (e.scale ? num.toFixed(e.scale) : num) + (e.unit ? " " + e.unit : "");
  if (id === 3 || id === 20) updateRangeEstimate();
}

// Remaining-range estimate. The scooter does not report one, so this is derived:
//   - base is the rider's full-charge distance in Eco (per profile, default 30 km);
//   - SoC blends the reported battery percentage (70%) with a 10S voltage curve
//     (30%), so one noisy source cannot dominate;
//   - D consumes ~40% more than Eco and S ~100% more, so their range is divided
//     by 1.4 / 2; Walk is treated like Eco;
//   - the result is reduced by 10% for hills, wind, weight and tyre pressure.
function updateRangeEstimate() {
  const e = rideCards.get(RANGE_CARD_ID);
  if (!e) return;
  const dev = importedDevices[activeIndex] || {};
  const model = DEVICE_MODELS[dev.profile] || DEVICE_MODELS[DEFAULT_MODEL];
  const base = Number(dev.rangeKm) > 0 ? Number(dev.rangeKm) : (model.rangeKm || 30);
  let soc = Number.isFinite(lastBatteryPct) ? lastBatteryPct : null;
  const pack = model.pack;
  if (pack && Number.isFinite(lastVoltageV)) {
    const voltPct = Math.max(0, Math.min(100,
      ((lastVoltageV - pack.empty) / (pack.full - pack.empty)) * 100));
    soc = soc == null ? voltPct : (0.7 * soc + 0.3 * voltPct);
  }
  if (soc == null) { e.el.textContent = "–"; return; }
  soc = Math.max(0, Math.min(100, soc));
  const gearKey = currentGear === "walk" || currentGear === "d" || currentGear === "s" ? currentGear : "eco";
  const factor = gearKey === "d" ? 1.4 : gearKey === "s" ? 2 : 1;
  // The headlight is a real load: take another 5% off when it is on.
  const lightTax = currentLight === true ? 0.95 : 1;
  const km = base * (soc / 100) / factor * 0.9 * lightTax;
  const u = UNITS[unit];
  e.el.textContent = (km * u.distKm).toFixed(1) + " " + u.distLabel;
  const timeEl = rideCards.get(RANGE_TIME_CARD_ID);
  if (timeEl) {
    const maxKmh = gearLimitKmh(dev, gearKey);
    // Range divided by this gear's top speed, then +10% because the average
    // speed is below the limit (stops, junctions, speed changes).
    timeEl.el.textContent = maxKmh > 0
      ? fmtDuration((km / maxKmh) * 3600 * 1.1)
      : "–";
  }
}

// Ride mode (Walk / Eco / D / S). DP 15 is the gear-selector candidate; its
// value may be a number or a Tuya ENUM string. The selector writes dp 15 and
// sends directly (no confirmation gate — switching gear is routine).
const GEAR_DP = 15;
let gearType = null; // the DP type the scooter actually reports for dp 15
const MODE_BTNS = [
  { key: "walk", id: "modeWalk", value: 0 },
  { key: "eco", id: "modeEco", value: 1 },
  { key: "d", id: "modeD", value: 2 },
  { key: "s", id: "modeS", value: 3 },
];
const MODE_ICONS = { walk: "🚶", eco: "🍃", d: "🛴", s: "⚡" };
const WALK_LIMIT_KMH = 6; // the scooter's fixed Walk-assist speed
const MODE_LABELS = { walk: () => t.mode_walk, eco: () => t.mode_eco, d: () => t.mode_d, s: () => t.mode_s };
const GEAR_ALIASES = {
  "0": "walk", walk: "walk", pedestrian: "walk",
  "1": "eco", eco: "eco", economy: "eco",
  "2": "d", d: "d", drive: "d", normal: "d",
  "3": "s", s: "s", sport: "s", turbo: "s",
};
let currentGear = null;
// Set right after a gear write; the next real dp-15 read-back is compared
// against it to tell the user whether the scooter actually switched.
let gearExpect = null;

function gearLabel(v) {
  const key = GEAR_ALIASES[String(v).toLowerCase()] || GEAR_ALIASES[String(Number(v))];
  return key ? MODE_ICONS[key] + " " + MODE_LABELS[key]() : t.mode_unknown(v);
}

// The max speed configured for each gear: the value the scooter reported for
// dp 101/102/103 when known, otherwise the profile's model/custom range.
function gearLimitKmh(dev, key) {
  if (key === "walk") return WALK_LIMIT_KMH;
  const s = dev && dev.speeds ? Number(dev.speeds[key]) : NaN;
  if (Number.isFinite(s) && s > 0) return Math.round(s);
  const r = speedRange(dev, key);
  return Math.round(r.max);
}
function renderModeLimits() {
  const dev = importedDevices[activeIndex] || {};
  const u = UNITS[unit];
  for (const b of MODE_BTNS) {
    const btn = $(b.id);
    if (!btn) continue;
    let el = btn.querySelector(".mode-limit");
    const kmh = gearLimitKmh(dev, b.key);
    if (kmh === null) {
      if (el) el.remove();
      continue;
    }
    if (!el) {
      el = document.createElement("span");
      el.className = "mode-limit";
      btn.appendChild(el);
    }
    el.textContent = String(Math.round(kmh * u.speed));
  }
}

function buildModeButtons() {
  const hideWalk = walkHidden(importedDevices[activeIndex]);
  for (const b of MODE_BTNS) {
    const btn = $(b.id);
    // Fill the label first, then hide: a hidden button must never be left as an
    // empty pill if some style keeps it displayed.
    btn.textContent = "";
    const ic = document.createElement("span");
    ic.className = "mode-emoji";
    ic.textContent = MODE_ICONS[b.key];
    const tx = document.createElement("span");
    tx.textContent = MODE_LABELS[b.key]();
    btn.appendChild(ic);
    btn.appendChild(tx);
    btn.classList.toggle("is-active", b.key === currentGear);
    btn.onclick = () => onModeClick(b);
    btn.hidden = !!(hideWalk && b.key === "walk");
  }
  // The CSS grid has four columns; shrink it when Walk is hidden so the three
  // remaining modes fill the row instead of leaving an empty gap.
  const seg = $("modeSeg");
  if (seg) seg.style.gridTemplateColumns = "repeat(" + (hideWalk ? 3 : 4) + ", 1fr)";
  renderModeLimits();
}
function onModeClick(b) {
  if (!tuya) { toast(t.status_disconnected); return; }
  if (!armed) { toast(t.arm_needed); return; }
  requestSend(GEAR_DP, gearType || DT.ENUM, b.value, MODE_ICONS[b.key] + " " + MODE_LABELS[b.key](), null,
    () => {
      gearExpect = { value: b.value, at: Date.now() };
      setTimeout(() => {
        if (gearExpect && gearExpect.value === b.value) {
          gearExpect = null;
          log("gear read-back: no matching report after 3 s");
          toast(t.gear_rejected(gearLabel(currentGear === null ? b.value : currentGear)));
        }
      }, 3000);
    });
}
function updateGear(id, v, type) {
  if (id !== GEAR_DP) return;
  if (type != null) gearType = type;
  if (v == null) return;
  const vk = String(v).toLowerCase();
  currentGear = GEAR_ALIASES[vk] || GEAR_ALIASES[String(Number(v))] || null;
  for (const b of MODE_BTNS) $(b.id).classList.toggle("is-active", b.key === currentGear);
  updateRangeEstimate();
  // The display streams continuously, so the first report after a control frame
  // can still be one that was already in flight with the old gear. Only a
  // matching report confirms the change; onModeClick's 3 s timer is the failure
  // path, so do not reject a stale report here.
  if (gearExpect && Number(v) === Number(gearExpect.value)) {
    gearExpect = null;
    log("gear read-back: dp 15 = " + v + " — scooter applied the change");
    toast(t.gear_applied(gearLabel(v)));
  }
}

// ---- lock (dp 1) ----
// On this family of Tuya scooters dp 1 is the lock boolean (true = locked).
// It is the control the rider cares about most, so it gets a first-class
// toggle in the Ride view; the real read-back after a write tells us whether
// the scooter actually obeyed.
const LOCK_DP = 1;
let lockType = null;
let currentLock = null;
let lockExpect = null;

function renderLock() {
  const btn = $("lockBtn");
  if (!btn) return;
  const locked = currentLock === true;
  btn.classList.toggle("is-locked", locked);
  btn.classList.toggle("is-unlocked", currentLock !== null && !locked);
  $("lockIcon").textContent = currentLock === null ? "🔒" : (locked ? "🔒" : "🔓");
  $("lockText").textContent = currentLock === null
    ? t.lock_unknown
    : (locked ? t.lock_locked : t.lock_unlocked);
}

function onLockClick() {
  if (!tuya) { toast(t.status_disconnected); return; }
  if (!armed) { toast(t.arm_needed); return; }
  const want = currentLock ? 0 : 1; // toggle
  const label = want ? "🔒 " + t.lock_locked : "🔓 " + t.lock_unlocked;
  requestSend(LOCK_DP, lockType || DT.BOOL, want, label, null,
    () => {
      lockExpect = { value: want, at: Date.now() };
      // The keyless display only reports on change, so a command it ignored
      // produces no frame at all. Say so instead of leaving the button silent.
      setTimeout(() => {
        if (lockExpect && lockExpect.value === want) {
          lockExpect = null;
          log("lock read-back: no report after 3 s");
          toast(t.lock_rejected(currentLock ? t.lock_locked : t.lock_unlocked));
        }
      }, 3000);
    });
}

function updateLock(id, v, type) {
  if (id !== LOCK_DP) return;
  if (type != null) lockType = type;
  if (v == null) return;
  const wasLocked = currentLock === true;
  currentLock = (typeof v === "boolean") ? v : !!Number(v);
  renderLock();
  // Unlocking at night is a good moment for the light reminder.
  if (wasLocked && currentLock === false) maybeSuggestHeadlight();
  // The keyless display streams its real lock flag in the telemetry frame, so
  // the first report after a write can still be a frame that was already in
  // flight with the old value. Only a matching value is a confirmation; the
  // command is only called rejected once the scooter has had time to apply it.
  if (lockExpect) {
    const want = lockExpect.value;
    const got = currentLock ? 1 : 0;
    if (got === want) {
      lockExpect = null;
      log("lock read-back: dp 1 = " + got + " — scooter applied it");
      toast(t.lock_applied(got ? t.lock_locked : t.lock_unlocked));
    } else if (Date.now() - lockExpect.at > 2500) {
      lockExpect = null;
      log("lock read-back: dp 1 = " + got + " (asked for " + want + ") — scooter did NOT apply it");
      toast(t.lock_rejected(got ? t.lock_locked : t.lock_unlocked));
    }
  }
}
$("lockBtn").addEventListener("click", onLockClick);

// ---- headlight (dp 8) ----
// dp 8 is the headlight boolean (true = on). Same pattern as the lock: a
// first-class toggle in the Ride view, verified against the real read-back.
const HEADLIGHT_DP = 8;
let headlightType = null;
let currentLight = null;
let lightExpect = null;
let headlightSeen = false;  // have we received dp 8 at least once this session?
let lastLightHintAt = 0;    // throttle the night reminder

// Night reminders are a per-profile opt-out (default on).
function nightLightReminder(dev) {
  const d = dev || importedDevices[activeIndex] || {};
  return typeof d.lightReminder === "boolean" ? d.lightReminder : true;
}

function renderLight() {
  const btn = $("lightBtn");
  if (!btn) return;
  const on = currentLight === true;
  btn.classList.toggle("is-on", on);
  $("lightIcon").textContent = currentLight === null ? "💡" : (on ? "💡" : "🔌");
  $("lightText").textContent = currentLight === null
    ? t.light_unknown
    : (on ? t.light_on : t.light_off);
}

// 18:00–06:00 local time.
function isNight() {
  const h = new Date().getHours();
  return h >= 18 || h < 6;
}

// When it is night and the headlight is not known to be on, gently suggest
// turning it on. Called on connect, on unlock, and on the first dp-8 report.
// The 60 s cooldown stops a connect-then-unlock sequence from nagging twice.
function maybeSuggestHeadlight() {
  if (!tuya) return;
  if (!nightLightReminder(importedDevices[activeIndex])) return;
  if (!isNight()) return;
  if (currentLight === true) return;
  const now = Date.now();
  if (now - lastLightHintAt < 60000) return;
  lastLightHintAt = now;
  log("night reminder: it is dark and the headlight is off — suggesting turning it on");
  toast("🌙 " + t.light_night_hint);
  const btn = $("lightBtn");
  if (btn) {
    btn.classList.add("night-hint");
    setTimeout(() => btn.classList.remove("night-hint"), 12000);
  }
}

function onLightClick() {
  if (!tuya) { toast(t.status_disconnected); return; }
  if (!armed) { toast(t.arm_needed); return; }
  const want = currentLight ? 0 : 1; // toggle
  const label = want ? t.light_on_label() : t.light_off_label();
  requestSend(HEADLIGHT_DP, headlightType || DT.BOOL, want, label, null,
    () => {
      lightExpect = { value: want, at: Date.now() };
      setTimeout(() => {
        if (lightExpect && lightExpect.value === want) {
          lightExpect = null;
          log("headlight read-back: no matching report after 3 s");
          toast(t.light_rejected(currentLight ? t.light_on : t.light_off));
        }
      }, 3000);
    });
}

function updateHeadlight(id, v, type) {
  if (id !== HEADLIGHT_DP) return;
  if (type != null) headlightType = type;
  if (v == null) return;
  currentLight = (typeof v === "boolean") ? v : !!Number(v);
  renderLight();
  updateRangeEstimate();
  if (!headlightSeen) { headlightSeen = true; maybeSuggestHeadlight(); }
  // Only a matching report confirms the write; an in-flight frame can still
  // carry the old state, and onLightClick's 3 s timer is the failure path.
  const got = currentLight ? 1 : 0;
  if (lightExpect && got === lightExpect.value) {
    lightExpect = null;
    log("headlight read-back: dp 8 = " + got + " — scooter applied it");
    toast(t.light_applied(got ? t.light_on : t.light_off));
  }
}
$("lightBtn").addEventListener("click", onLightClick);

// ---- cruise control (dp 13) ----
// dp 13 is the cruise-control enable setting (a persistent setting, not a live
// "cruise active" state). Treated as a normal toggle and verified against the
// real read-back like lock/light.
const CRUISE_DP = 13;
let cruiseType = null;
let currentCruise = null;
let cruiseExpect = null;

function renderCruise() {
  const btn = $("cruiseBtn");
  if (!btn) return;
  const on = currentCruise === true;
  btn.classList.toggle("is-on", on);
  $("cruiseIcon").textContent = currentCruise === null ? "\u2754" : (on ? "\ud83d\udfe2" : "\ud83d\udd18");
  $("cruiseText").textContent = currentCruise === null
    ? t.cruise_label
    : (on ? t.cruise_on : t.cruise_off);
}

function onCruiseClick() {
  if (!tuya) { toast(t.status_disconnected); return; }
  if (!armed) { toast(t.arm_needed); return; }
  const want = currentCruise ? 0 : 1; // toggle
  const label = want ? t.cruise_on : t.cruise_off;
  requestSend(CRUISE_DP, cruiseType || DT.BOOL, want, label, null,
    () => {
      cruiseExpect = { value: want, at: Date.now() };
      setTimeout(() => {
        if (cruiseExpect && cruiseExpect.value === want) {
          cruiseExpect = null;
          log("cruise read-back: no matching report after 3 s");
          toast(t.cruise_rejected(currentCruise ? t.cruise_on : t.cruise_off));
        }
      }, 3000);
    });
}

function updateCruise(id, v, type) {
  if (id !== CRUISE_DP) return;
  if (type != null) cruiseType = type;
  if (v == null) return;
  currentCruise = (typeof v === "boolean") ? v : !!Number(v);
  renderCruise();
  // Only a matching report confirms the write; an in-flight frame can still
  // carry the old state, and onCruiseClick's 3 s timer is the failure path.
  const got = currentCruise ? 1 : 0;
  if (cruiseExpect && got === cruiseExpect.value) {
    cruiseExpect = null;
    log("cruise read-back: dp 13 = " + got + " — scooter applied it");
    toast(t.cruise_applied(got ? t.cruise_on : t.cruise_off));
  }
}
$("cruiseBtn").addEventListener("click", onCruiseClick);

// ---- start mode (dp 16) ----
// ENUM: 0 = start directly (throttle from standstill), 1 = run/push to start.
// A scooter setting shown on the Ride dashboard (Scooter controls); sends
// directly and verifies with a read-back like the other controls.
const START_MODE_DP = 16;
let startModeType = null;
let currentStartMode = null;
let startModeExpect = null;

function startModeLabel(v) {
  return Number(v) === 1 ? t.start_run : t.start_direct;
}

function renderStartMode() {
  const sel = $("startSelect");
  if (!sel) return;
  if (currentStartMode === null) { sel.value = ""; return; }
  sel.value = String(currentStartMode);
}

function onStartModeChange() {
  if (!tuya) { toast(t.status_disconnected); renderStartMode(); return; }
  if (!armed) { toast(t.arm_needed); renderStartMode(); return; }
  const sel = $("startSelect");
  const want = Number(sel.value);
  requestSend(START_MODE_DP, startModeType || DT.ENUM, want, startModeLabel(want), () => renderStartMode(),
    () => {
      startModeExpect = { value: want, at: Date.now() };
      setTimeout(() => {
        if (startModeExpect && startModeExpect.value === want) {
          startModeExpect = null;
          log("start mode read-back: no matching report after 3 s");
          toast(t.start_rejected(startModeLabel(currentStartMode === null ? want : currentStartMode)));
        }
      }, 3000);
    });
  $("startStatus").textContent = t.start_sent;
  setTimeout(() => { $("startStatus").textContent = ""; }, 2500);
}
$("startSelect").addEventListener("change", onStartModeChange);

function updateStartMode(id, v, type) {
  if (id !== START_MODE_DP) return;
  if (type != null) startModeType = type;
  if (v == null) return;
  currentStartMode = Number(v);
  renderStartMode();
  // Only a matching report confirms the write; an in-flight frame can still
  // carry the old value, and onStartModeChange's 3 s timer is the failure path.
  if (startModeExpect && currentStartMode === startModeExpect.value) {
    startModeExpect = null;
    log("start mode read-back: dp 16 = " + currentStartMode + " — scooter applied it");
    toast(t.start_applied(startModeLabel(currentStartMode)));
  }
}

// ---- panel units (dp 11) ----
// BOOL: false (0) = km/h, true (1) = mph on the scooter's own display. This is
// the scooter panel's own unit, independent of the app's speed unit.
const PANEL_UNIT_DP = 11;
let currentPanelUnit = null;
let panelUnitExpect = null;

function panelUnitLabel(v) {
  return Number(v) === 1 ? t.panel_unit_mph : t.panel_unit_kmh;
}

function renderPanelUnit() {
  const sel = $("panelUnitSelect");
  if (!sel) return;
  if (currentPanelUnit === null) { sel.value = ""; return; }
  sel.value = String(currentPanelUnit);
}

function onPanelUnitChange() {
  if (!tuya) { toast(t.status_disconnected); renderPanelUnit(); return; }
  if (!armed) { toast(t.arm_needed); renderPanelUnit(); return; }
  const sel = $("panelUnitSelect");
  const want = Number(sel.value);
  requestSend(PANEL_UNIT_DP, DT.BOOL, want, panelUnitLabel(want), () => renderPanelUnit(),
    () => {
      panelUnitExpect = { value: want, at: Date.now() };
      setTimeout(() => {
        if (panelUnitExpect && panelUnitExpect.value === want) {
          panelUnitExpect = null;
          log("panel unit read-back: no matching report after 3 s");
          toast(t.panel_unit_rejected(panelUnitLabel(currentPanelUnit === null ? want : currentPanelUnit)));
        }
      }, 3000);
    });
  $("panelUnitStatus").textContent = t.panel_unit_sent;
  setTimeout(() => { $("panelUnitStatus").textContent = ""; }, 2500);
}
$("panelUnitSelect").addEventListener("change", onPanelUnitChange);

function updatePanelUnit(id, v, type) {
  if (id !== PANEL_UNIT_DP) return;
  if (v == null) return;
  currentPanelUnit = (typeof v === "boolean") ? (v ? 1 : 0) : (Number(v) ? 1 : 0);
  renderPanelUnit();
  // Only a matching report confirms the write; an in-flight frame can still
  // carry the old value, and onPanelUnitChange's 3 s timer is the failure path.
  if (panelUnitExpect && currentPanelUnit === panelUnitExpect.value) {
    panelUnitExpect = null;
    log("panel unit read-back: dp 11 = " + currentPanelUnit + " — scooter applied it");
    toast(t.panel_unit_applied(panelUnitLabel(currentPanelUnit)));
  }
}

// ---- auto-off time (dp 104) ----
// Idle minutes before the scooter powers its radios off (range 5-90, default 60).
// Config-style, so it lives in Settings and sends directly (no confirm gate).
const OFFLINE_DP = 104;
let currentOffline = null;

function loadOfflineInput(dev) {
  const v = Number(dev && dev.offline_min);
  $("offlineMin").value = Number.isFinite(v) && v > 0 ? String(Math.round(v)) : "";
}

$("offlineSaveBtn").addEventListener("click", () => {
  const dev = importedDevices[activeIndex] || {};
  const el = $("offlineMin");
  let v = Math.round(Number(el.value));
  const done = () => {
    $("offlineStatus").textContent = t.offline_saved;
    setTimeout(() => { $("offlineStatus").textContent = ""; }, 2500);
  };
  if (!Number.isFinite(v)) { el.value = ""; toast(t.offline_saved); return; }
  v = Math.max(5, Math.min(90, v));
  el.value = String(v);
  updateActiveDevice({ offline_min: v });
  if (!tuya) { done(); toast(t.status_disconnected); return; }
  if (!armed) { done(); toast(t.arm_needed); return; }
  requestSend(OFFLINE_DP, DT.VALUE, v, v + " min", null, null);
  $("offlineStatus").textContent = t.offline_sent;
  setTimeout(() => { $("offlineStatus").textContent = ""; }, 2500);
});

function updateOffline(id, v) {
  if (id !== OFFLINE_DP || typeof v !== "number") return;
  currentOffline = v;
  const el = $("offlineMin");
  if (el && document.activeElement !== el) el.value = String(v);
}

// ---- voice speed announcements (Web Speech API) ----
const LS_TTS = "escooter.tts";
const ttsToggle = $("ttsToggle"), ttsEvery = $("ttsEvery"), ttsMax = $("ttsMax");
try {
  const s = JSON.parse(localStorage.getItem(LS_TTS) || "{}");
  if (s.every) ttsEvery.value = s.every;
  if (s.max !== undefined) ttsMax.value = s.max;
} catch (_) {}
function saveTts() {
  localStorage.setItem(LS_TTS, JSON.stringify({
    every: Math.max(5, Number(ttsEvery.value) || 30),
    max: Math.max(0, Number(ttsMax.value) || 0),
  }));
}
ttsEvery.addEventListener("change", saveTts);
ttsMax.addEventListener("change", saveTts);

// ---- speech-voice selection ----
const LS_VOICE = "escooter.voice";
const voiceSelect = $("voiceSelect");
function populateVoices() {
  if (!("speechSynthesis" in window) || !voiceSelect) return;
  const voices = window.speechSynthesis.getVoices() || [];
  const saved = localStorage.getItem(LS_VOICE) || "";
  voiceSelect.textContent = "";
  const def = document.createElement("option");
  def.value = "";
  def.textContent = t.voice_default;
  voiceSelect.appendChild(def);
  const sorted = [...voices].sort((a, b) => {
    const pa = (a.lang || "").toLowerCase().startsWith(lang) ? 0 : 1;
    const pb = (b.lang || "").toLowerCase().startsWith(lang) ? 0 : 1;
    return pa - pb || (a.name || "").localeCompare(b.name || "");
  });
  for (const v of sorted) {
    const o = document.createElement("option");
    o.value = v.voiceURI || v.name;
    o.textContent = v.name + " (" + v.lang + ")";
    voiceSelect.appendChild(o);
  }
  const has = [...voiceSelect.children].some(c => c.value === saved);
  voiceSelect.value = saved && has ? saved : "";
}
function selectedVoice() {
  if (!("speechSynthesis" in window) || !voiceSelect || !voiceSelect.value) return null;
  const uri = voiceSelect.value;
  return (window.speechSynthesis.getVoices() || []).find(v => (v.voiceURI || v.name) === uri) || null;
}
voiceSelect.addEventListener("change", () => {
  localStorage.setItem(LS_VOICE, voiceSelect.value);
  // The chosen voice also selects the announcement language, so the spoken
  // words match the voice instead of being read by a mismatched engine.
  const v = selectedVoice();
  const base = v ? String(v.lang || "").toLowerCase().split("-")[0] : "";
  if (base && i18n[base] && base !== lang) setLang(base);
  else populateVoices();
});
if ("speechSynthesis" in window) {
  populateVoices();
  window.speechSynthesis.onvoiceschanged = populateVoices;
}

const Announce = {
  on: false, count: 0, timer: null,
  start() {
    if (!("speechSynthesis" in window)) { log(t.tts_unavailable); ttsToggle.checked = false; updateTtsState(); return; }
    this.on = true; this.count = 0;
    this.tick();
  },
  tick() {
    if (!this.on) return;
    const max = Math.max(0, Number(ttsMax.value) || 0);
    if (max > 0 && this.count >= max) { this.stop(false); return; }
    this.speak();
    const every = Math.max(5, Number(ttsEvery.value) || 30);
    this.timer = setTimeout(() => this.tick(), every * 1000);
    updateTtsState();
  },
  speak() {
    this.count++;
    const U = UNITS[unit];
    const v = fmtSpeed(Geo.speedKmh * U.speed);
    const spoken = (U.speak && (U.speak[lang] || U.speak.en)) || U.speedLabel;
    const text = v + " " + spoken;   // e.g. "22 kilometers per hour"
    log("tts " + this.count + ": " + text);
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voice = selectedVoice();
      if (voice) { u.voice = voice; u.lang = voice.lang; }
      window.speechSynthesis.speak(u);
    } catch (e) { log("tts error: " + e.message); }
  },
  stop(flipToggle) {
    this.on = false;
    clearTimeout(this.timer); this.timer = null;
    if (flipToggle !== false) ttsToggle.checked = false;
    updateTtsState();
  },
};
function updateTtsState() {
  if (!Announce.on) { $("ttsState").textContent = t.tts_off; return; }
  const every = Math.max(5, Number(ttsEvery.value) || 30);
  const max = Math.max(0, Number(ttsMax.value) || 0);
  $("ttsState").textContent = t.tts_on(every, max) + " · " + Announce.count + (max > 0 ? "/" + max : "");
}
ttsToggle.addEventListener("change", () => {
  if (ttsToggle.checked) Announce.start(); else Announce.stop(false);
  saveTts();
});

// -------------------------
// 8c. View switching
// -------------------------
function showView(name) {
  if (name === "debug" && !devMode) name = "ride";
  const ride = name === "ride";
  $("view-ride").hidden = !ride;
  $("view-debug").hidden = ride;
  $("tabRide").classList.toggle("is-active", ride);
  $("tabDebug").classList.toggle("is-active", !ride);
}
$("tabRide").onclick = () => showView("ride");
$("tabDebug").onclick = () => showView("debug");

// -------------------------
// 8c-2. Debug mode (hidden by default)
// -------------------------
// The Debug tab is only revealed after tapping the version five times; another
// five taps hide it again. The flag is persisted in localStorage, so it
// survives reloads — just like a dev mode. While it is off the whole tab bar
// is hidden, leaving just the Ride view.
const LS_DEV = "escooter.dev";
let devMode = localStorage.getItem(LS_DEV) === "1";
const DEV_TAPS = 5;
let devTaps = 0, devTapTimer = null;

function applyDevMode() {
  const tabbar = document.querySelector(".tabbar");
  if (tabbar) tabbar.hidden = !devMode;
  if (!devMode) showView("ride");
  log("debug mode: " + (devMode ? "on" : "off"));
  // The advanced note is only shown in Debug mode, so refresh its visibility.
  applyProtocolUi(importedDevices[activeIndex]);
}

$("version").addEventListener("click", () => {
  devTaps++;
  clearTimeout(devTapTimer);
  devTapTimer = setTimeout(() => { devTaps = 0; }, 1500);
  if (devTaps >= DEV_TAPS) {
    devTaps = 0;
    devMode = !devMode;
    localStorage.setItem(LS_DEV, devMode ? "1" : "0");
    applyDevMode();
    toast(devMode ? t.dev_on : t.dev_off);
  }
});

// -------------------------
// 8d. Language switching
// -------------------------
function setLang(l) {
  if (!i18n[l] || l === lang) return;
  lang = l;
  t = i18n[l];
  localStorage.setItem(LS_LANG, l);
  applyStatic();
  buildControls(deviceSpec);
  buildRideCards();
  buildModeButtons();
  updateTtsState();
  if (Geo.running) {
    $("gpsBtn").textContent = t.gps_stop;
  } else {
    $("gpsBtn").textContent = t.gps_start;
    $("rideGpsState").textContent = t.gps_off;
  }
  Geo.render();
  setConnected(!!tuya);
  populateVoices();
  updateWarnUi();
  renderLock();
  renderLight();
  renderCruise();
  log("language: " + l);
}
$("langSelect").addEventListener("change", () => setLang($("langSelect").value));

// -------------------------
// 9. BLE session
// -------------------------
let tuya = null;
const OPTIONAL_SERVICES = [
  ...TuyaBLE.SERVICE_UUIDS,
  // standard SIG services
  0x1800, 0x1801, 0x1802, 0x1804, 0x1805, 0x1808, 0x1809,
  0x180a, 0x180f, 0x1812, 0x1816, 0x181a, 0x181c, 0x1822,
  "battery_service", "device_information",
  // Tuya BLE
  0x1910, 0xa201, 0xfd50, 0xfd51,
  // AOVO / Zydtech (AovoPRO, 365Scooter)
  0xf1f0, 0xf2f0,
  "0000f1f0-0000-1000-8000-00805f9b34fb",
  "0000f2f0-0000-1000-8000-00805f9b34fb",
  // common vendor / serial / DFU services
  0xfff0, 0xffe0, 0xffe5, 0xffe9, 0xffe1,
  0xfe95, 0xfe59, 0xfee7, 0xfeed,
  0x0001, 0xae00,
  "6e400001-b5a3-f393-e0a9-e50e24dcca9e", // Nordic UART
  "49535343-fe7d-4ae5-8fa9-9fafd205e455", // ISSC transparent serial
  "0000f000-0000-1000-8000-00805f9b34fb",
  "00010203-0405-0607-0809-0a0b0c0d1912", // Telink OTA
  "00010203-0405-0607-0809-0a0b0c0d2b11",
];

function setConnected(connected) {
  connectBtn.textContent = connected ? t.disconnect : t.connect;
  connectBtn.classList.toggle("is-disconnect", connected);
}

const LS_BTID = "escooter.btid"; // BluetoothDevice.id we were last allowed to use

// Web Bluetooth normally forces the device chooser on every launch. If the
// browser supports navigator.bluetooth.getDevices() (i.e. it remembers the
// origin's permission), reuse the last device and skip the chooser entirely.
//
// Per-profile Bluetooth name filter (Settings → Scooter, e.g. "demo"): when
// set, the chooser only lists devices whose advertised name starts with it,
// and the remembered-device search prefers a matching name. Handy when more
// than one scooter is nearby.
function btNameFilter() {
  const dev = (importedDevices && importedDevices[activeIndex]) || null;
  return (dev && dev.bt_name ? String(dev.bt_name) : "").trim();
}
function nameMatchesFilter(d, want) {
  return !want || String(d.name || "").toLowerCase().startsWith(want.toLowerCase());
}

const LS_BT_GRANT = "escooter.bt_grant";
async function acquireDevice() {
  const remembered = localStorage.getItem(LS_BTID) || "";
  const want = btNameFilter();
  const canGet = typeof navigator.bluetooth.getDevices === "function";
  // After an update, optional service permissions may be stale (the browser
  // caches them per device). Open the chooser once so the new services, e.g.
  // AOVO F1F0/F2F0, are granted.
  const grantStale = localStorage.getItem(LS_BT_GRANT) !== APP_VERSION;
  if (grantStale) log("new app version: opening the Bluetooth chooser to refresh service permissions");
  if (remembered && canGet && !grantStale) {
    try {
      const known = await navigator.bluetooth.getDevices();
      let found = known.find(d => d.id === remembered) || null;
      if (!found && want) found = known.find(d => nameMatchesFilter(d, want)) || null;
      if (!found && !want && known.length === 1) found = known[0];
      if (found) {
        log("reusing Bluetooth device: " + (found.name || found.id) + " (no chooser)");
        return found;
      }
      log("remembered device not available; opening the chooser");
    } catch (e) {
      log("getDevices() failed: " + (e && e.message) + " \u2014 opening the chooser");
    }
  } else if (remembered && !canGet) {
    log("this browser has no getDevices(); the chooser is required each time");
  }
  // Fallback: this MUST run inside the click's user gesture, so nothing else
  // may be awaited before it.
  const opts = { optionalServices: OPTIONAL_SERVICES };
  if (want) {
    opts.filters = [{ namePrefix: want }];
    log("Bluetooth chooser filtered by name prefix: \u201c" + want + "\u201d");
  } else {
    opts.acceptAllDevices = true;
  }
  const device = await navigator.bluetooth.requestDevice(opts);
  localStorage.setItem(LS_BT_GRANT, APP_VERSION);
  return device;
}

// After connecting, offer to remember the advertised device name as this
// profile's Bluetooth name filter, so the next chooser can be narrowed to it.
async function maybeOfferNameFilter(name) {
  if (!name) return;
  const dev = importedDevices[activeIndex];
  if (!dev) return;
  const cur = (dev.bt_name || "").trim();
  if (cur && cur.toLowerCase() === name.toLowerCase()) return;
  const ok = await askPrompt(
    t.bt_name_prompt_title,
    t.bt_name_prompt_body(name, cur),
    t.bt_name_prompt_save,
    t.bt_name_prompt_skip
  );
  if (ok) {
    updateActiveDevice({ bt_name: name });
    $("btNameInput").value = name;
    toast(t.bt_name_saved(name));
    log("saved Bluetooth name filter: \u201c" + name + "\u201d");
  }
}

// Auto-detect by looking at the GATT services after connecting. This is a
// read-only probe; the chosen adapter reuses the same GATT connection.
async function detectProtocol(device) {
  try {
    const server = await device.gatt.connect();
    const services = await server.getPrimaryServices();
    const uuids = services.map(s => String(s.uuid).toLowerCase());
    log("GATT services: " + (uuids.join(", ") || "(none)"));
    if (uuids.some(u => u.includes("f1f0") || u.includes("f2f0"))) return "zydtech";
    if (uuids.some(u => /a201|1910|fd50/.test(u))) return "tuya";
  } catch (e) {
    log("protocol detection failed: " + (e && e.message ? e.message : e));
  }
  return null;
}

connectBtn.onclick = async () => {
  if (tuya) {
    tuya.disconnect();
    tuya = null;
    setConnected(false);
    setStatus(t.status_disconnected, "");
    buildControls(deviceSpec);
    refillFromLastDp();
    saveLastSeenNow();
    lastSeenAt = lastDpAt || lastSeenAt;
    renderLastSeenNote();
    return;
  }

  const dev = importedDevices[activeIndex] || {};
  let proto = configuredProtocol(dev);
  const creds = loadCreds();

  if (!("bluetooth" in navigator)) {
    setStatus(t.bt_unsupported, "is-error");
    log("navigator.bluetooth is undefined (insecure context or unsupported browser)");
    return;
  }

  try {
    setStatus(t.status_scanning, "is-busy");
    logEl.textContent = "";

    const device = await acquireDevice();
    if (device.id) localStorage.setItem(LS_BTID, device.id);
    setStatus(t.status_selected(device.name || device.id), "is-busy");

    if (proto === "auto") {
      const found = await detectProtocol(device);
      proto = found || modelProtocol(dev);
      log("protocol: " + proto + (found ? " (detected)" : " (from model)"));
    } else {
      log("protocol: " + proto + " (selected)");
    }

    if (proto === "tuya") {
      if (!creds.localKey || !creds.deviceId || !creds.uuid) {
        setStatus(t.missing, "is-error");
        try { device.gatt.disconnect(); } catch (_) {}
        openSettings();
        return;
      }
      if (!Crypto.ex) {
        setStatus(t.failed("crypto module not loaded"), "is-error");
        try { device.gatt.disconnect(); } catch (_) {}
        return;
      }
    }

    tuya = proto === "zydtech"
      ? new ZydtechBLE({ onLog: log, onDp, onReady: onScooterReady })
      : new TuyaBLE(Crypto, { onLog: log, onDp, onReady: onScooterReady });
    tuya.allowWrites = armed; // hard guard in the library mirrors the UI arm-switch

    function onScooterReady() {
      connectedProtocol = proto;
      setStatus(t.status_connected(device.name || device.id), "is-connected");
      setConnected(true);
      buildControls(deviceSpec); // enable the arm-switch / manual sender now we're connected
      buildModeButtons();        // hide Walk only for the keyless three-gear scooter
      applyProtocolUi(importedDevices[activeIndex]);
      headlightSeen = false;     // re-check the headlight on the first dp-8 report of this session
      lastLightHintAt = 0;
      renderLastSeenNote();      // we're live now — hide the offline snapshot note
      // The scooter does not push its datapoints on its own, so ask for the
      // full state once we're up; otherwise controls (headlight, lock, gear…)
      // would stay "unknown" until the rider queries manually.
      log("requesting scooter state after connect");
      setTimeout(() => { if (tuya) tuya.requestStatus(); }, 400);
      setTimeout(() => { if (tuya) tuya.requestStatus(); }, 1100);
      // Give the first telemetry a moment to report the real light state, then
      // remind the rider if it is night and the light is still off.
      setTimeout(() => maybeSuggestHeadlight(), 1600);
      maybeOfferNameFilter(device.name).catch(() => {});
    }

    device.addEventListener("gattserverdisconnected", () => {
      setStatus(t.status_disconnected, "");
      setConnected(false);
      // Stop the adapter before dropping the reference: leaving its keep-alive
      // timer running would keep issuing GATT writes that collide with the next
      // connection ("GATT operation already in progress").
      if (tuya) { try { tuya.disconnect(); } catch (_) {} }
      tuya = null;
      connectedProtocol = null;
      buildControls(deviceSpec);
      buildModeButtons();
      applyProtocolUi(importedDevices[activeIndex]);
      refillFromLastDp();          // keep showing the values we last received
      saveLastSeenNow();
      lastSeenAt = lastDpAt || lastSeenAt;
      renderLastSeenNote();
    });

    setStatus(t.status_connGatt, "is-busy");
    await tuya.connect(device, creds);
  } catch (err) {
    log("error: " + err.name + ": " + err.message);
    if (err.name === "NotFoundError" && /cancel/i.test(err.message)) {
      // The chooser was dismissed (or showed no devices) — not a real failure.
      setStatus(t.status_cancelled, "");
    } else if (err.name === "NotFoundError") {
      setStatus(t.bt_off, "is-error");
    } else if (err.name === "SecurityError") {
      setStatus(t.bt_gesture, "is-error");
    } else {
      setStatus(t.failed(err.message), "is-error");
    }
    setConnected(false);
    if (tuya) { try { tuya.disconnect(); } catch (_) {} }
    tuya = null;
    connectedProtocol = null;
    buildModeButtons();
  }
};

$("clearLogBtn").onclick = () => { logEl.textContent = ""; };

$("copyLogBtn").onclick = async () => {
  const btn = $("copyLogBtn");
  try {
    await navigator.clipboard.writeText(logEl.textContent);
    btn.textContent = t.copied;
  } catch (_) {
    // Clipboard API needs HTTPS/permission; fall back to selecting the text.
    const r = document.createRange();
    r.selectNodeContents(logEl);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(r);
    btn.textContent = t.copied;
  }
  setTimeout(() => { btn.textContent = t.copy_log; }, 1500);
};

// -------------------------
// 10. Boot
// -------------------------
(async function boot() {
  log("app v" + APP_VERSION);
  const ok = await Crypto.load();
  fillModelSelect();
  restoreDevices(); // builds the controls and, when offline, restores the last-seen state
  setUnit(unit);
  applyDevMode();
  populateVoices();
  if (!ok) log("(connect is disabled until the crypto module loads)");
  log("secure context: " + window.isSecureContext);
  if (!("bluetooth" in navigator)) {
    log(t.bt_unsupported);
  } else if (navigator.bluetooth.getAvailability) {
    navigator.bluetooth.getAvailability().then(a => { if (!a) log(t.bt_off); });
    if (navigator.bluetooth.addEventListener) {
      navigator.bluetooth.addEventListener("availabilitychanged", e => {
        log("bluetooth availability changed: " + e.value);
        if (!e.value) log(t.bt_off);
      });
    }
  }
})();
