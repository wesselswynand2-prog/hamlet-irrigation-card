/*
 * Hamlet Irrigation Card
 * Home Assistant Lovelace card for the Hamlet ESP32 8-zone irrigation controller.
 * (c) Hamlet Elektries – https://github.com/wesselswynand2-prog/hamlet-irrigation-card
 *
 * Minimal config:
 *   type: custom:hamlet-irrigation-card
 * Optional:
 *   controller: 7740            # 4-char ID from the entity ids (irrigation_7740_…); auto-detected if omitted
 *   name: Estate irrigation     # title (default: the device name in HA)
 *   zones: 6                    # show only the first N zones (default: all the controller has)
 *   zone_names: [Lawn, Roses]   # names per zone (default: the zone switch names in HA)
 *   logo: /local/client-logo.png  # another logo ("none" to hide)
 *   brand: Van Wyk Boerdery     # text shown when logo: none
 *   show_controls: true         # false = view only (for clients)
 *   show_settings: true         # the "Programs & settings" drop-down
 *   confirm_start: false        # ask before starting a zone from its tile
 */

const CARD_VERSION = "1.2.0";

const HAMLET_LOGO = "data:image/png;base64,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";

const T = {
  bg: "#0f1419", panel: "#161d24", line: "#2a3440", text: "#e8edf2", dim: "#8a96a3",
  amber: "#f5b301", red: "#e5484d", green: "#2fbf71", water: "#38b6ff", pipe: "#3a4652",
};
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const NA = ["unknown", "unavailable", "", undefined, null];

class HamletIrrigationCard extends HTMLElement {
  static getStubConfig() { return {}; }

  setConfig(config) {
    this._config = { show_controls: true, show_settings: true, confirm_start: false, ...config };
    if (!this._config.show_controls) this._config.show_settings = false;
    this._built = false;
    this._prefix = null;
    this._dur = {};
  }

  getCardSize() { return 9; }

  connectedCallback() { this._tick = setInterval(() => this._timer(), 1000); }
  disconnectedCallback() { clearInterval(this._tick); }

  set hass(hass) {
    this._hass = hass;
    if (!this._prefix) this._prefix = this._findPrefix();
    if (!this._built) this._build();
    this._update();
  }

  // ------------------------------------------------------------ helpers --
  _findPrefix() {
    if (this._config.controller) return `irrigation_${String(this._config.controller).toLowerCase()}`;
    const hit = Object.keys(this._hass.states).find((id) => /^sensor\.irrigation_[a-z0-9]+_zone_left$/.test(id));
    return hit ? hit.slice(7, -10) : null;
  }
  _id(d, k) { return `${d}.${this._prefix}_${k}`; }
  _s(d, k) { return this._hass.states[this._id(d, k)]; }
  _st(d, k) { const s = this._s(d, k); return s ? s.state : undefined; }
  _num(d, k) { const v = parseFloat(this._st(d, k)); return isNaN(v) ? null : v; }
  _call(d, svc, data) { this._hass.callService(d, svc, data); }
  _esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  _devName() {
    const s = this._s("sensor", "status");
    const fn = (s && s.attributes.friendly_name) || "";
    return fn.replace(/\s*Status$/, "") || "Irrigation";
  }
  _zoneName(i) {
    const n = this._config.zone_names;
    if (Array.isArray(n) && n[i - 1]) return String(n[i - 1]);
    const s = this._s("switch", `zone_${i}`);
    const fn = (s && s.attributes.friendly_name) || `Zone ${i}`;
    const dn = this._devName();
    return fn.startsWith(dn + " ") ? fn.slice(dn.length + 1) : fn;
  }
  _zones() {
    const z = parseInt(this._config.zones, 10);
    let n = isNaN(z) ? 0 : Math.min(8, Math.max(1, z));
    if (!n) {                        // default: as many zones as the controller reports
      while (n < 8 && this._hass && this._s("switch", `zone_${n + 1}`)) n++;
      if (!n) n = 8;
    }
    return Array.from({ length: n }, (_, i) => i + 1);
  }
  _left(key) {                       // seconds left, counted down locally between MQTT updates
    const s = this._s("sensor", key);
    if (!s) return 0;
    const v = parseFloat(s.state);
    if (isNaN(v) || v <= 0) return 0;
    const age = (Date.now() - Date.parse(s.last_updated)) / 1000;
    return Math.max(0, v - (isNaN(age) ? 0 : Math.max(0, age)));
  }
  _mmss(sec) {
    sec = Math.round(sec);
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`;
  }
  _dur2(min) { const h = Math.floor(min / 60), m = Math.round(min % 60); return h ? `${h} h ${m} min` : `${m} min`; }
  _when(iso) {
    if (NA.includes(iso)) return "—";
    const d = new Date(iso); if (isNaN(d)) return "—";
    const now = new Date(), t = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((day(d) - day(now)) / 86400000);
    if (diff === 0) return `today ${t}`;
    if (diff === 1) return `tomorrow ${t}`;
    if (diff === -1) return `yesterday ${t}`;
    return `${d.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })} ${t}`;
  }

  // -------------------------------------------------------------- build --
  _build() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const lg = this._config.logo;
    const logo = lg === false || lg === "none"
      ? (this._config.brand ? `<div class="brand">${this._esc(this._config.brand)}</div>` : "<div></div>")
      : `<img class="logo-img" src="${lg ? this._esc(lg) : HAMLET_LOGO}" alt="Hamlet Elektries">`;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; }
        ha-card { container-type:inline-size; background:${T.bg}; color:${T.text}; border-radius:16px; overflow:hidden;
                  font-family: var(--paper-font-body1_-_font-family, Roboto, Arial, sans-serif); }
        .head { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:12px 16px; border-bottom:1px solid ${T.line}; }
        .logo-img { height:40px; max-width:50%; object-fit:contain; object-position:left center; display:block; }
        .brand { font-size:15px; font-weight:600; letter-spacing:.06em; }
        .title { text-align:right; min-width:0; }
        .title .n { font-size:15px; font-weight:500; }
        .title .s { font-size:12px; color:${T.dim}; margin-top:2px; }
        .dot { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:6px; vertical-align:middle; }
        svg.sys { display:block; width:100%; height:auto; background:linear-gradient(#121a22,#0f1419); }
        svg.sys text { font-size:11px; fill:${T.dim}; font-family:inherit; }
        .flow { stroke-dasharray:6 8; animation:flow .9s linear infinite; }
        .spin { transform-box:fill-box; transform-origin:center; animation:spin 1s linear infinite; }
        .drip { animation:drip 1s ease-in infinite; }
        @keyframes flow { to { stroke-dashoffset:-14; } }
        @keyframes spin { to { transform:rotate(360deg); } }
        @keyframes drip { from { transform:translateY(0); opacity:1; } to { transform:translateY(12px); opacity:0; } }
        .now { display:grid; grid-template-columns:1fr auto; gap:4px 12px; padding:12px 16px 14px; border-top:1px solid ${T.line}; }
        .lbl { font-size:11px; text-transform:uppercase; letter-spacing:.08em; color:${T.dim}; }
        .zn { font-size:22px; font-weight:600; margin-top:2px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .big { font-size:30px; font-weight:600; font-variant-numeric:tabular-nums; text-align:right; line-height:1.1; }
        .big.w { color:${T.water}; }
        .sub { font-size:12px; color:${T.dim}; text-align:right; }
        .bar { grid-column:1 / -1; height:6px; border-radius:3px; background:${T.panel}; overflow:hidden; margin-top:6px; }
        .bar i { display:block; height:100%; width:0; background:${T.water}; transition:width 1s linear; }
        .zones { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; padding:0 16px 12px; }
        .tile { background:${T.panel}; border:1px solid ${T.line}; border-radius:12px; padding:10px 8px 9px; color:${T.text};
                text-align:left; cursor:pointer; font:inherit; min-width:0; position:relative; }
        .tile .ix { font-size:11px; color:${T.dim}; }
        .tile .nm { font-size:13px; font-weight:500; margin-top:2px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .tile .tm { font-size:12px; color:${T.dim}; margin-top:4px; font-variant-numeric:tabular-nums; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .tile.on { border-color:${T.water}; background:#0f2a3d; }
        .tile.on .tm { color:${T.water}; font-weight:600; }
        .tile.on::after { content:""; position:absolute; top:9px; right:9px; width:8px; height:8px; border-radius:50%;
                          background:${T.water}; box-shadow:0 0 0 0 ${T.water}; animation:pulse 1.4s infinite; }
        @keyframes pulse { 70% { box-shadow:0 0 0 7px rgba(56,182,255,0); } 100% { box-shadow:0 0 0 0 rgba(56,182,255,0); } }
        .ro .tile { cursor:default; }
        .acts { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; padding:0 16px 12px; }
        .btn { background:${T.panel}; color:${T.text}; border:1px solid ${T.line}; border-radius:10px; padding:10px 4px;
               font:inherit; font-size:13px; cursor:pointer; white-space:nowrap; }
        .btn.stop { background:${T.red}; border-color:${T.red}; color:#fff; font-weight:600; }
        .btn.wide { grid-column:1 / -1; }
        .btn.amber { background:${T.amber}; border-color:${T.amber}; color:#111; font-weight:600; }
        .chips { display:flex; flex-wrap:wrap; gap:6px; padding:10px 16px; border-top:1px solid ${T.line}; }
        .chip { background:${T.panel}; border:1px solid ${T.line}; border-radius:999px; padding:4px 10px; font-size:12px; color:${T.dim}; white-space:nowrap; }
        .chip b { color:${T.text}; font-weight:500; }
        .chip.warn { color:${T.amber}; border-color:${T.amber}; }
        .ctrl { padding:10px 16px 14px; border-top:1px solid ${T.line}; display:grid; gap:10px; }
        .bh small { display:block; color:${T.dim}; font-size:12px; margin-top:2px; }
        .bh small.w { color:${T.water}; }
        .crow { display:flex; align-items:center; justify-content:space-between; gap:10px; font-size:14px; flex-wrap:wrap; }
        .seg { display:flex; gap:4px; }
        .seg button { background:${T.panel}; color:${T.text}; border:1px solid ${T.line}; border-radius:8px; padding:6px 10px; font:inherit; font-size:13px; cursor:pointer; }
        .seg button.on { background:${T.water}; border-color:${T.water}; color:#06202f; font-weight:600; }
        input[type=number], input[type=time], input[type=text] { background:${T.panel}; color:${T.text}; border:1px solid ${T.line};
               border-radius:8px; padding:6px 8px; font:inherit; font-size:14px; }
        input[type=number] { width:72px; text-align:right; }
        input[type=text] { width:100%; }
        .u { color:${T.dim}; font-size:12px; margin-left:4px; }
        .tog { width:44px; height:24px; border-radius:12px; background:${T.line}; border:0; position:relative; cursor:pointer; flex:none; }
        .tog::after { content:""; position:absolute; top:3px; left:3px; width:18px; height:18px; border-radius:50%; background:#cfd6dd; transition:left .15s; }
        .tog.on { background:${T.water}; } .tog.on::after { left:23px; background:#06202f; }
        details.set { border-top:1px solid ${T.line}; }
        details.set > summary { list-style:none; cursor:pointer; padding:12px 16px; font-size:14px; color:${T.dim}; display:flex; justify-content:space-between; }
        details.set > summary::-webkit-details-marker { display:none; }
        details.set[open] > summary { color:${T.text}; }
        .sec { padding:2px 16px 12px; }
        .sec h4 { margin:12px 0 6px; font-size:11px; text-transform:uppercase; letter-spacing:.08em; color:${T.water}; font-weight:600;
                  display:flex; justify-content:space-between; align-items:center; }
        .row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:6px 0; border-bottom:1px solid ${T.line}; font-size:14px; }
        .row:last-child { border-bottom:0; }
        .row .v { color:${T.dim}; font-size:13px; text-align:right; }
        .days { display:flex; gap:4px; flex-wrap:wrap; justify-content:flex-end; }
        .days button { width:38px; padding:5px 0; border-radius:7px; border:1px solid ${T.line}; background:${T.panel}; color:${T.dim}; font:inherit; font-size:12px; cursor:pointer; }
        .days button.on { background:${T.water}; border-color:${T.water}; color:#06202f; font-weight:600; }
        .zgrid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:4px 14px; padding:6px 0; border-bottom:1px solid ${T.line}; }
        .zgrid label { display:flex; align-items:center; justify-content:space-between; gap:6px; font-size:13px; padding:3px 0; min-width:0; }
        .zgrid label span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .zgrid input { width:58px; }
        .tot { font-size:12px; color:${T.dim}; padding:6px 0; }
        .muted { opacity:.45; pointer-events:none; }
        .missing { padding:24px 16px; color:${T.dim}; font-size:14px; line-height:1.5; }
        @media (prefers-reduced-motion: reduce) { .flow, .spin, .drip, .tile.on::after { animation:none; } }
        @container (max-width: 359px) { .zones, .acts { grid-template-columns:repeat(2,minmax(0,1fr)); } }
        @container (max-width: 399px) { .zgrid { grid-template-columns:minmax(0,1fr); } }
      </style>
      <ha-card>
        <div class="head">${logo}<div class="title"><div class="n" id="name"></div><div class="s" id="sub"></div></div></div>
        <div id="body"></div>
      </ha-card>`;
    const sr = this.shadowRoot;
    sr.addEventListener("click", (e) => this._click(e));
    sr.addEventListener("change", (e) => this._change(e));
    this._built = true;
    this._bodyBuilt = false;
  }

  _buildBody() {
    const zs = this._zones(), c = this._config, step = zs.length > 1 ? 168 / (zs.length - 1) : 0;
    const vx = (i) => 216 + i * step;
    const valves = zs.map((z, i) => `
        <line x1="${vx(i)}" y1="52" x2="${vx(i)}" y2="68" stroke="${T.pipe}" stroke-width="4"/>
        <circle id="v${z}" cx="${vx(i)}" cy="70" r="6" fill="${T.panel}" stroke="${T.pipe}" stroke-width="2"/>
        <g id="sp${z}" opacity="0">
          <path d="M${vx(i) - 7} 62 q7 -14 14 0" fill="none" stroke="${T.water}" stroke-width="1.6"/>
          <path d="M${vx(i) - 11} 60 q11 -22 22 0" fill="none" stroke="${T.water}" stroke-width="1.2" opacity=".6"/>
        </g>
        <text x="${vx(i)}" y="90" text-anchor="middle">${z}</text>`).join("");
    const tiles = zs.map((z) => `<button class="tile" data-z="${z}" id="t${z}"><div class="ix">Zone ${z}</div><div class="nm" id="tn${z}"></div><div class="tm" id="tt${z}"></div></button>`).join("");
    this.shadowRoot.getElementById("body").innerHTML = `
      <svg class="sys" viewBox="0 0 400 98" aria-hidden="true">
        <rect x="64" y="48" width="86" height="8" rx="3" fill="${T.pipe}"/>
        <rect x="178" y="48" width="${Math.max(10, vx(zs.length - 1) - 174)}" height="8" rx="3" fill="${T.pipe}"/>
        <line id="f1" x1="66" y1="52" x2="148" y2="52" stroke="${T.water}" stroke-width="4" opacity="0"/>
        <line id="f2" x1="180" y1="52" x2="${vx(zs.length - 1) + 2}" y2="52" stroke="${T.water}" stroke-width="4" opacity="0"/>
        <circle cx="44" cy="52" r="20" fill="${T.panel}" stroke="${T.pipe}" stroke-width="3" id="pb"/>
        <g id="imp"><path d="M44 38 L44 66 M30 52 L58 52 M34 42 L54 62 M54 42 L34 62" stroke="${T.dim}" stroke-width="2.5" stroke-linecap="round"/></g>
        <text x="44" y="90" text-anchor="middle">Pump</text>
        <rect x="150" y="28" width="28" height="44" rx="7" fill="${T.panel}" stroke="${T.pipe}" stroke-width="3" id="fb"/>
        <path d="M156 38 h16 M156 46 h16 M156 54 h16 M156 62 h16" stroke="${T.line}" stroke-width="2"/>
        <line x1="164" y1="72" x2="164" y2="80" stroke="${T.pipe}" stroke-width="4"/>
        <g id="fl" opacity="0"><circle class="drip" cx="164" cy="84" r="2.4" fill="${T.water}"/><circle class="drip" style="animation-delay:.5s" cx="164" cy="84" r="2" fill="${T.water}"/></g>
        <text x="164" y="20" text-anchor="middle">Filter</text>
        <text id="flt" x="152" y="92" text-anchor="end" opacity="0" style="fill:${T.water}">flushing</text>
        ${valves}
      </svg>
      <div class="now">
        <div><div class="lbl" id="nowL">Idle</div><div class="zn" id="nowZ">—</div></div>
        <div><div class="big" id="nowT">—</div><div class="sub" id="nowS"></div></div>
        <div class="bar"><i id="bar"></i></div>
      </div>
      <div class="zones ${c.show_controls ? "" : "ro"}" id="zones">${tiles}</div>
      ${c.show_controls ? `<div class="acts">
        <button class="btn" data-press="p1_run" data-confirm="Run program A now?">▶ Prog A</button>
        <button class="btn" data-press="p2_run" data-confirm="Run program B now?">▶ Prog B</button>
        <button class="btn" data-press="flush_now">Flush filter</button>
        ${this._s("button", "pump_only") ? `<button class="btn" data-press="pump_only" data-confirm="pump_only">Pump only</button>
        <button class="btn stop wide" data-press="stop">■ Stop</button>` : `<button class="btn stop" data-press="stop">■ Stop</button>`}
      </div>` : ""}
      ${this._s("switch", "bore") ? `<div class="ctrl bh" id="bh">
        <div class="crow"><span>Borehole pump → dam<small id="boreS"></small></span>${c.show_controls ? `<button class="tog" data-sw="bore" aria-label="Borehole pump on or off"></button>` : ""}</div>
      </div>` : ""}
      <div class="chips" id="chips"></div>
      ${c.show_controls ? `<div class="ctrl" id="ctrl">
        <div class="crow"><span>Schedules</span><button class="tog" data-sw="enabled" aria-label="Schedules on or off"></button></div>
        <div class="crow"><span>Rain delay</span><div class="seg" id="rain">
          <button data-rain="0">Off</button><button data-rain="24">24 h</button><button data-rain="48">48 h</button><button data-rain="72">72 h</button></div></div>
        <div class="crow"><span>Manual run time</span><span><input type="number" data-num="manual_min"><span class="u">min per tap</span></span></div>
      </div>` : ""}
      ${c.show_settings ? this._settingsHtml(zs) : ""}`;
    this._bodyBuilt = true;
  }

  _settingsHtml(zs) {
    const num = (k, label) => `<div class="row"><span>${label}</span><span><input type="number" data-num="${k}"><span class="u" data-unit="${k}"></span></span></div>`;
    const sw = (k, label) => `<div class="row"><span>${label}</span><button class="tog" data-sw="${k}" aria-label="${label}"></button></div>`;
    const prog = (p, L) => `
      <div class="sec"><h4><span>Program ${L}</span><button class="tog" data-sw="p${p}_en" aria-label="Program ${L} on or off"></button></h4>
        <div class="row"><span>Start time</span><input type="time" data-text="p${p}_start"></div>
        <div class="row"><span>Days</span><div class="days" data-days="p${p}_days">${DAYS.map((d, i) => `<button data-d="${i + 1}">${d}</button>`).join("")}</div></div>
        ${num(`p${p}_budget`, "Water budget")}
        <div class="zgrid">${zs.map((z) => `<label><span data-zn="${z}">Zone ${z}</span><span><input type="number" data-num="p${p}_z${z}"><span class="u">min</span></span></label>`).join("")}</div>
        <div class="tot" id="tot${p}"></div>
      </div>`;
    return `<details class="set" id="set"><summary><span>⚙ Programs &amp; settings</span><span>▾</span></summary>
      ${prog(1, "A")}${prog(2, "B")}
      ${this._s("switch", "bore") ? `<div class="sec"><h4><span>Borehole timer (dam)</span><button class="tog" data-sw="bore_en" aria-label="Borehole timer on or off"></button></h4>
        <div class="row"><span>Start time</span><input type="time" data-text="bore_start"></div>
        <div class="row"><span>Days</span><div class="days" data-days="bore_days">${DAYS.map((d, i) => `<button data-d="${i + 1}">${d}</button>`).join("")}</div></div>
        ${num("bore_min", "Run time (also for the on switch)")}
      </div>` : ""}
      <div class="sec"><h4>Filter flush</h4>${sw("flush_start", "Flush at every pump start")}${num("flush_secs", "Flush time")}${num("flush_int", "Flush again every (pump time, 0 = off)")}</div>
      <div class="sec"><h4>Pump &amp; valves</h4>${sw("pump_enabled", "Pump enabled")}${num("pump_delay", "Pump start delay")}${num("pump_lead", "Valve close delay")}${num("max_min", "Max zone run time")}${this._s("number", "pump_only_min") ? num("pump_only_min", "Pump-only run time") : ""}</div>
      <div class="sec"><h4>System</h4>
        <div class="row"><span>Firmware</span><span class="v" data-val="fw"></span></div>
        <div class="row"><span>IP address</span><span class="v" data-val="ip"></span></div>
        <div class="row" style="display:block"><div style="margin-bottom:6px">Firmware URL</div><input type="text" data-text="fw_url"></div>
        <div class="row"><button class="btn" data-press="restart" data-confirm="Restart the controller now? Any watering stops.">Restart</button>
          <button class="btn amber" data-press="ota" data-confirm="Download and install firmware from the Firmware URL now? Watering stops during the update.">Update firmware</button></div>
      </div></details>`;
  }

  // ------------------------------------------------------------- events --
  _click(e) {
    const t = e.target.closest("button");
    if (!t || !this._prefix) return;
    const d = t.dataset;
    if (d.press) {
      const msg = d.confirm === "pump_only"
        ? `Run the pump only (no valves) for ${this._num("number", "pump_only_min") || 30} min? Make sure the other outlet is open.` : d.confirm;
      if (msg && !window.confirm(msg)) return;
      this._call("button", "press", { entity_id: this._id("button", d.press) });
    } else if (d.sw) {
      this._call("switch", t.classList.contains("on") ? "turn_off" : "turn_on", { entity_id: this._id("switch", d.sw) });
    } else if (d.z) {
      if (!this._config.show_controls) return;
      const on = this._st("switch", `zone_${d.z}`) === "on";
      if (!on && this._config.confirm_start && !window.confirm(`Start ${this._zoneName(+d.z)}?`)) return;
      this._call("switch", on ? "turn_off" : "turn_on", { entity_id: this._id("switch", `zone_${d.z}`) });
    } else if (d.rain !== undefined) {
      this._call("number", "set_value", { entity_id: this._id("number", "rain_delay"), value: +d.rain });
    } else if (d.d) {
      const box = t.closest("[data-days]"), key = box.dataset.days;
      const cur = (this._st("text", key) || "").replace(/[^1-7]/g, "");
      const set = new Set(cur.split("").filter(Boolean));
      set.has(d.d) ? set.delete(d.d) : set.add(d.d);
      this._call("text", "set_value", { entity_id: this._id("text", key), value: [...set].sort().join("") });
    }
  }

  _change(e) {
    const t = e.target, d = t.dataset;
    if (d.num) {
      const v = parseFloat(t.value);
      if (!isNaN(v)) this._call("number", "set_value", { entity_id: this._id("number", d.num), value: v });
    } else if (d.text) {
      let v = t.value.trim();
      if (t.type === "time") v = v.slice(0, 5);
      if (v) this._call("text", "set_value", { entity_id: this._id("text", d.text), value: v });
    }
  }

  // ------------------------------------------------------------- update --
  _update() {
    const sr = this.shadowRoot;
    sr.getElementById("name").textContent = this._config.name || (this._prefix ? this._devName() : "Irrigation");
    if (!this._prefix || !this._s("sensor", "status")) {
      sr.getElementById("sub").textContent = "not found";
      sr.getElementById("body").innerHTML = `<div class="missing">No Hamlet irrigation controller found in Home Assistant.<br>
        Check that the controller shows MQTT: connected on its web page and appears under Settings → Devices → MQTT.
        With more than one controller, set <code>controller: xxxx</code> in the card config.</div>`;
      this._bodyBuilt = false;
      return;
    }
    if (!this._bodyBuilt) this._buildBody();

    const status = this._st("sensor", "status") || "";
    const avail = status !== "unavailable";
    const pump = this._st("binary_sensor", "pump") === "on";
    const flush = this._st("binary_sensor", "flush") === "on";
    const active = this._num("sensor", "active_zone") || 0;
    const rain = this._num("number", "rain_delay") || 0;
    const enabled = this._st("switch", "enabled") === "on";
    const watering = active > 0 || pump || flush;

    const col = !avail ? T.dim : watering ? T.water : (!enabled || rain > 0) ? T.amber : T.green;
    sr.getElementById("sub").innerHTML = `<span class="dot" style="background:${col}"></span>${avail ? this._esc(status) : "Offline"}`;

    // system drawing
    const set = (id, a, v) => { const el = sr.getElementById(id); if (el) el.setAttribute(a, v); };
    set("f1", "opacity", pump ? 1 : 0); set("f2", "opacity", pump && active ? 1 : 0);
    sr.getElementById("f1").classList.toggle("flow", pump);
    sr.getElementById("f2").classList.toggle("flow", pump && !!active);
    sr.getElementById("imp").classList.toggle("spin", pump);
    set("pb", "stroke", pump ? T.water : T.pipe);
    set("fb", "stroke", flush ? T.water : T.pipe);
    set("fl", "opacity", flush ? 1 : 0); set("flt", "opacity", flush ? 1 : 0);

    this._zones().forEach((z) => {
      const on = this._st("switch", `zone_${z}`) === "on";
      set(`v${z}`, "fill", on ? T.water : T.panel);
      set(`v${z}`, "stroke", on ? T.water : T.pipe);
      set(`sp${z}`, "opacity", on ? 1 : 0);
      sr.getElementById(`t${z}`).classList.toggle("on", on);
      sr.getElementById(`tn${z}`).textContent = this._zoneName(z);
      sr.querySelectorAll(`[data-zn="${z}"]`).forEach((el) => { el.textContent = this._zoneName(z); });
    });

    // chips
    const chip = (l, v, w) => `<div class="chip${w ? " warn" : ""}">${l} <b>${v}</b></div>`;
    const rssi = this._num("sensor", "rssi"), up = this._num("sensor", "uptime");
    const pA = this._st("switch", "p1_en") === "on", pB = this._st("switch", "p2_en") === "on";
    sr.getElementById("chips").innerHTML = [
      chip("Next", enabled ? this._when(this._st("sensor", "next_run")) : "schedules off", !enabled),
      chip("Last", this._when(this._st("sensor", "last_run"))),
      rain > 0 ? chip("Rain delay", `${rain} h left`, true) : "",
      chip("Programs", [pA ? "A" : "", pB ? "B" : ""].filter(Boolean).join(" + ") || "off", !pA && !pB),
      this._st("switch", "pump_enabled") === "off" ? chip("Pump", "disabled", true) : "",
      rssi !== null ? chip("Wi-Fi", `${rssi.toFixed(0)} dBm`) : "",
      up !== null ? chip("Up", up >= 86400 ? `${(up / 86400).toFixed(1)} d` : up >= 3600 ? `${(up / 3600).toFixed(1)} h` : `${Math.round(up / 60)} min`) : "",
    ].join("");

    // controls
    const ctrl = sr.getElementById("ctrl");
    if (ctrl) {
      ctrl.classList.toggle("muted", !avail);
      sr.querySelectorAll("#rain button").forEach((b) => {
        const v = +b.dataset.rain;
        b.classList.toggle("on", v === 0 ? rain === 0 : rain > 0 && Math.abs(rain - v) < 12 && rain <= v);
      });
    }
    sr.querySelectorAll(".acts, #zones").forEach((el) => el.classList.toggle("muted", !avail));

    // generic entity-bound inputs
    sr.querySelectorAll("[data-num]").forEach((el) => {
      const s = this._s("number", el.dataset.num);
      const row = el.closest(".row, label, .crow");
      if (row) row.style.display = s ? "" : "none";
      if (!s) return;
      if (sr.activeElement !== el) el.value = s.state;
      const a = s.attributes;
      if (a.min !== undefined) el.min = a.min;
      if (a.max !== undefined) el.max = a.max;
      if (a.step !== undefined) el.step = a.step;
    });
    sr.querySelectorAll("[data-unit]").forEach((el) => {
      const s = this._s("number", el.dataset.unit);
      el.textContent = (s && s.attributes.unit_of_measurement) || "";
    });
    sr.querySelectorAll("[data-sw]").forEach((el) => el.classList.toggle("on", this._st("switch", el.dataset.sw) === "on"));
    sr.querySelectorAll("[data-text]").forEach((el) => {
      const v = this._st("text", el.dataset.text);
      if (sr.activeElement !== el && !NA.includes(v)) el.value = v;
    });
    sr.querySelectorAll("[data-days]").forEach((box) => {
      const v = this._st("text", box.dataset.days) || "";
      box.querySelectorAll("button").forEach((b) => b.classList.toggle("on", v.includes(b.dataset.d)));
    });
    sr.querySelectorAll("[data-val]").forEach((el) => { el.textContent = this._st("sensor", el.dataset.val) || "—"; });
    [1, 2].forEach((p) => {
      const el = sr.getElementById(`tot${p}`);
      if (!el) return;
      const b = (this._num("number", `p${p}_budget`) || 100) / 100, mx = this._num("number", "max_min") || 240;
      const n = this._zones().map((z) => Math.min(mx, Math.floor((this._num("number", `p${p}_z${z}`) || 0) * b)));
      const tot = n.reduce((a, x) => a + x, 0), cnt = n.filter((x) => x > 0).length;
      el.textContent = cnt ? `${cnt} zone${cnt > 1 ? "s" : ""}, about ${this._dur2(tot)} per run at ${Math.round(b * 100)} %` : "No zones set: this program won't water.";
    });
    const s = sr.getElementById("set");
    if (s) s.classList.toggle("muted", !avail);

    this._timer();
  }

  _timer() {
    if (!this._hass || !this._bodyBuilt) return;
    const sr = this.shadowRoot;
    const status = this._st("sensor", "status") || "";
    const active = this._num("sensor", "active_zone") || 0;
    const flush = this._st("binary_sensor", "flush") === "on";
    const zl = this._left("zone_left"), tl = this._left("total_left");
    const L = sr.getElementById("nowL"), Z = sr.getElementById("nowZ"), Tm = sr.getElementById("nowT"), S = sr.getElementById("nowS"), bar = sr.getElementById("bar");
    if (!L) return;
    if (active > 0) {
      if (!this._dur[active] || zl > this._dur[active]) this._dur[active] = zl;
      const src = (status.match(/Program [AB]|Manual/) || [""])[0];
      L.textContent = `Watering${src ? " · " + src : ""}`;
      Z.textContent = this._zoneName(active);
      Tm.textContent = this._mmss(zl); Tm.classList.add("w");
      S.textContent = tl > zl + 1 ? `${this._mmss(tl)} for the whole run` : "last zone";
      bar.style.width = `${this._dur[active] ? Math.min(100, 100 * (1 - zl / this._dur[active])) : 0}%`;
    } else if (/^Pump only/.test(status)) {
      if (!this._dur.p || zl > this._dur.p) this._dur.p = zl;
      L.textContent = "Pump only · valves closed";
      Z.textContent = flush ? "Pump + filter flush" : "Pump running";
      Tm.textContent = this._mmss(zl); Tm.classList.add("w");
      S.textContent = "to the other outlet";
      bar.style.width = `${this._dur.p ? Math.min(100, 100 * (1 - zl / this._dur.p)) : 0}%`;
    } else {
      this._dur = {};
      const starting = /^Starting/.test(status);
      L.textContent = flush ? "Flushing filter" : starting ? "Starting" : status === "unavailable" ? "Offline" : "Not watering";
      Z.textContent = flush ? "Filter" : starting ? status.replace(/^Starting /, "") : status === "unavailable" ? "—" : status;
      const nx = this._st("sensor", "next_run"), nd = new Date(nx);
      const hasNext = !flush && this._st("switch", "enabled") === "on" && !NA.includes(nx) && !isNaN(nd);
      Tm.textContent = flush && zl ? this._mmss(zl) : hasNext ? nd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—";
      Tm.classList.toggle("w", flush);
      S.textContent = hasNext ? `next run ${this._when(nx).replace(/\s\S+(\s[AP]M)?$/i, "")}` : "";
      bar.style.width = "0%";
    }
    const bs = sr.getElementById("boreS");
    if (bs) {
      const on = this._st("switch", "bore") === "on", left = this._left("bore_left");
      const nx = this._st("sensor", "bore_next"), tOn = this._st("switch", "bore_en") === "on";
      bs.textContent = on ? `Running · ${this._mmss(left)} left`
        : tOn && !NA.includes(nx) && nx ? `Off · next ${this._when(nx)} for ${this._num("number", "bore_min") || "?"} min` : "Off · timer off";
      bs.classList.toggle("w", on);
      sr.getElementById("bh").classList.toggle("muted", status === "unavailable");
    }
    this._zones().forEach((z) => {
      const el = sr.getElementById(`tt${z}`);
      if (!el) return;
      if (z === active) el.textContent = `${this._mmss(zl)} left`;
      else {
        const a = this._num("number", `p1_z${z}`) || 0, b = this._num("number", `p2_z${z}`) || 0;
        el.textContent = a || b ? [a ? `A ${a}′` : "", b ? `B ${b}′` : ""].filter(Boolean).join(" · ") : "no program";
      }
    });
  }
}

customElements.define("hamlet-irrigation-card", HamletIrrigationCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "hamlet-irrigation-card",
  name: "Hamlet Irrigation Card",
  description: "Zones, pump, filter flush, programs and settings for the Hamlet ESP32 irrigation controller",
  preview: true,
});
console.info(`%c HAMLET-IRRIGATION-CARD %c v${CARD_VERSION} `,
  "color:#06202f;background:#38b6ff;font-weight:700", "color:#38b6ff;background:#0f1419");
