/*
 * Hamlet Irrigation Card v2
 * Home Assistant Lovelace card for the Hamlet ESP32 irrigation controller.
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
 *   show_settings: true         # the Schedule and Settings tabs
 *   confirm_start: false        # ask before starting a zone from its tile
 *   scene: true                 # the animated estate picture
 *   tab: zones                  # tab to open on: zones | dam | schedule | settings
 */

const CARD_VERSION = "2.1.0";

const HAMLET_LOGO = "data:image/png;base64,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";

const T = {
  bg: "#0f1419", panel: "#161d24", panel2: "#1c252e", line: "#2a3440", text: "#e8edf2", dim: "#8a96a3",
  amber: "#f5b301", red: "#e5484d", green: "#2fbf71", water: "#38b6ff", pipe: "#56636f",
};
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const NA = ["unknown", "unavailable", "", undefined, null];
const RING = 2 * Math.PI * 52;

class HamletIrrigationCard extends HTMLElement {
  static getStubConfig() { return {}; }

  setConfig(config) {
    this._config = { show_controls: true, show_settings: true, confirm_start: false, scene: true, ...config };
    if (!this._config.show_controls) this._config.show_settings = false;
    this._built = false;
    this._prefix = null;
    this._dur = {};
    this._tab = this._config.tab || "zones";
  }

  getCardSize() { return 10; }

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
  _buzz() { try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) { /* not supported */ } }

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
  _hasBore() { return !!this._s("switch", "bore"); }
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
        :host { display:block; -webkit-tap-highlight-color:transparent; }
        ha-card { container-type:inline-size; background:${T.bg}; color:${T.text}; border-radius:18px; overflow:hidden;
                  font-family: var(--paper-font-body1_-_font-family, Roboto, Arial, sans-serif); }
        button { font:inherit; -webkit-user-select:none; user-select:none; touch-action:manipulation; }
        .head { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 16px; }
        .logo-img { height:36px; max-width:46%; object-fit:contain; object-position:left center; display:block; }
        .brand { font-size:15px; font-weight:600; letter-spacing:.06em; }
        .title { text-align:right; min-width:0; }
        .title .n { font-size:15px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .title .s { font-size:12px; color:${T.dim}; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .dot { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:6px; vertical-align:middle; }
        .dot.live { animation:pulse 1.4s infinite; }

        /* ---------- estate scene ---------- */
        svg.scene { display:block; width:100%; height:auto; }
        svg.scene text { font-family:inherit; }
        .lbl-s { font-size:9px; fill:#e8edf2; opacity:.85; font-weight:600; paint-order:stroke; stroke:rgba(0,0,0,.45); stroke-width:2.5px; }
        .drift1 { animation:drift 70s linear infinite; }
        .drift2 { animation:drift 95s linear infinite; animation-delay:-40s; }
        @keyframes drift { from { transform:translateX(-120px); } to { transform:translateX(520px); } }
        .twinkle { animation:tw 3s ease-in-out infinite; }
        @keyframes tw { 50% { opacity:.25; } }
        .wave { animation:wave 4s ease-in-out infinite; }
        .wave.b { animation-duration:5.5s; animation-delay:-2s; }
        @keyframes wave { 50% { transform:translateX(6px); } }
        .flow { stroke-dasharray:5 7; animation:flow .8s linear infinite; }
        @keyframes flow { to { stroke-dashoffset:-12; } }
        .spin { transform-box:fill-box; transform-origin:center; animation:spin .9s linear infinite; }
        @keyframes spin { to { transform:rotate(360deg); } }
        .drip { animation:drip 1s ease-in infinite; }
        @keyframes drip { from { transform:translateY(0); opacity:1; } to { transform:translateY(10px); opacity:0; } }
        .spray { transform-box:fill-box; transform-origin:50% 100%; animation:spray 1.6s ease-out infinite; }
        .spray.b { animation-delay:.8s; }
        @keyframes spray { 0% { transform:scale(.3); opacity:.95; } 100% { transform:scale(1.25); opacity:0; } }
        .rot { transform-box:fill-box; transform-origin:50% 100%; animation:rot 2.4s ease-in-out infinite alternate; }
        @keyframes rot { from { transform:rotate(-35deg); } to { transform:rotate(35deg); } }
        .ripple { transform-box:fill-box; transform-origin:center; animation:ripple 2s ease-out infinite; }
        .ripple.b { animation-delay:1s; }
        @keyframes ripple { from { transform:scale(.2); opacity:.9; } to { transform:scale(1.6); opacity:0; } }
        .rain line { animation:rain .7s linear infinite; }
        @keyframes rain { from { transform:translateY(-8px); opacity:0; } 30% { opacity:.8; } to { transform:translateY(22px); opacity:0; } }
        .glow { animation:glow 2.4s ease-in-out infinite; }
        @keyframes glow { 50% { opacity:.55; } }
        /* farm animals: walk along the ridge while a pump runs */
        .herd { transition:opacity 1.2s; }
        .herd.off { opacity:0; }
        .herd.off * { animation-play-state:paused !important; }
        .walkS { animation:walkS 46s linear infinite; }
        .walkC { animation:walkC 64s linear infinite; animation-delay:-20s; }
        @keyframes walkS { 0% { transform:translateX(0); } 50% { transform:translateX(150px); } 100% { transform:translateX(0); } }
        @keyframes walkC { 0% { transform:translateX(140px); } 50% { transform:translateX(0); } 100% { transform:translateX(140px); } }
        .faceS { transform-box:fill-box; transform-origin:center; animation:faceS 46s steps(1) infinite; }
        .faceC { transform-box:fill-box; transform-origin:center; animation:faceC 64s steps(1) infinite; animation-delay:-20s; }
        @keyframes faceS { 0% { transform:scaleX(1); } 50% { transform:scaleX(-1); } }
        @keyframes faceC { 0% { transform:scaleX(-1); } 50% { transform:scaleX(1); } }
        .legA, .legB { transform-box:fill-box; transform-origin:50% 0; animation:leg .45s ease-in-out infinite alternate; }
        .legB { animation-delay:-.45s; }
        @keyframes leg { from { transform:rotate(-22deg); } to { transform:rotate(22deg); } }
        .bob { animation:bob .45s ease-in-out infinite alternate; }
        @keyframes bob { to { transform:translateY(-.7px); } }
        .nod { transform-box:fill-box; transform-origin:0 50%; animation:nod 1.8s ease-in-out infinite; }
        @keyframes nod { 50% { transform:rotate(10deg); } }
        .hide { display:none; }
        .fade { transition:opacity .6s, fill .6s; }

        /* ---------- now ---------- */
        .now { display:flex; align-items:center; gap:14px; padding:14px 16px 12px; }
        .ring { position:relative; width:116px; height:116px; flex:none; }
        .ring svg { width:100%; height:100%; transform:rotate(-90deg); }
        .ring .c { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; }
        .ring .t { font-size:24px; font-weight:700; font-variant-numeric:tabular-nums; line-height:1.05; }
        .ring .t.w { color:${T.water}; }
        .ring .u2 { font-size:11px; color:${T.dim}; margin-top:2px; }
        #ringP { transition:stroke-dashoffset 1s linear, stroke .4s; }
        .nowtx { min-width:0; flex:1; }
        .lbl { font-size:11px; text-transform:uppercase; letter-spacing:.09em; color:${T.dim}; }
        .zn { font-size:22px; font-weight:700; margin-top:3px; line-height:1.15; overflow:hidden; text-overflow:ellipsis; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
        .nsub { font-size:13px; color:${T.dim}; margin-top:4px; }
        .stopbig { margin-top:10px; width:100%; min-height:44px; border:0; border-radius:12px; background:${T.red}; color:#fff; font-weight:700;
                   font-size:15px; cursor:pointer; box-shadow:0 4px 14px rgba(229,72,77,.35); }
        .stopbig:active { transform:scale(.98); }

        /* ---------- tabs ---------- */
        .tabs { display:flex; gap:4px; margin:0 12px; padding:4px; background:${T.panel}; border-radius:14px; position:sticky; top:0; z-index:2; }
        .tabs button { flex:1; min-height:42px; border:0; border-radius:10px; background:transparent; color:${T.dim}; font-size:13px; font-weight:600;
                       cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1px; position:relative; }
        .tabs button svg { width:18px; height:18px; fill:currentColor; }
        .tabs button.on { background:${T.panel2}; color:${T.text}; box-shadow:0 1px 0 rgba(255,255,255,.04) inset; }
        .tabs button .badge { position:absolute; top:6px; right:calc(50% - 18px); width:7px; height:7px; border-radius:50%; background:${T.water}; display:none; }
        .tabs button .badge.show { display:block; animation:pulse 1.4s infinite; }
        .pane { display:none; padding:12px 12px 16px; animation:fadein .2s ease; }
        .pane.on { display:block; }
        @keyframes fadein { from { opacity:0; transform:translateY(4px); } }

        /* ---------- zones ---------- */
        .zones { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
        .tile { position:relative; overflow:hidden; background:${T.panel}; border:1px solid ${T.line}; border-radius:14px; padding:12px 12px 12px 52px;
                min-height:64px; color:${T.text}; text-align:left; cursor:pointer; min-width:0; transition:border-color .3s, background .3s, transform .1s; }
        .tile:active { transform:scale(.97); }
        .tile .ic { position:absolute; left:10px; top:50%; transform:translateY(-50%); width:32px; height:32px; border-radius:50%;
                    background:${T.panel2}; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:700; color:${T.dim}; }
        .tile .nm { font-size:14px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .tile .tm { font-size:12px; color:${T.dim}; margin-top:3px; font-variant-numeric:tabular-nums; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .tile .pg { position:absolute; left:0; bottom:0; height:3px; width:0; background:${T.water}; transition:width 1s linear; }
        .tile.on { border-color:${T.water}; background:linear-gradient(135deg,#0f2a3d,#10202c); }
        .tile.on .ic { background:${T.water}; color:#06202f; animation:pulse 1.4s infinite; }
        .tile.on .tm { color:${T.water}; font-weight:600; }
        @keyframes pulse { 0% { box-shadow:0 0 0 0 rgba(56,182,255,.6); } 70% { box-shadow:0 0 0 9px rgba(56,182,255,0); } 100% { box-shadow:0 0 0 0 rgba(56,182,255,0); } }
        .ro .tile { cursor:default; }
        .acts { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; margin-top:10px; }
        .btn { min-height:46px; background:${T.panel}; color:${T.text}; border:1px solid ${T.line}; border-radius:12px; padding:8px 10px;
               font-size:14px; font-weight:600; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; transition:transform .1s; }
        .btn:active { transform:scale(.97); }
        .btn svg { width:18px; height:18px; fill:${T.water}; flex:none; }
        .btn.stop { background:${T.red}; border-color:${T.red}; color:#fff; }
        .btn.stop svg { fill:#fff; }
        .btn.amber { background:${T.amber}; border-color:${T.amber}; color:#111; }
        .btn.wide { grid-column:1 / -1; }
        .chips { display:flex; flex-wrap:wrap; gap:6px; margin-top:12px; }
        .chip { background:${T.panel}; border:1px solid ${T.line}; border-radius:999px; padding:5px 11px; font-size:12px; color:${T.dim}; white-space:nowrap; }
        .chip b { color:${T.text}; font-weight:600; }
        .chip.warn { color:${T.amber}; border-color:${T.amber}; }

        /* ---------- dam ---------- */
        .damhero { display:flex; align-items:center; gap:16px; background:${T.panel}; border:1px solid ${T.line}; border-radius:16px; padding:14px; }
        .power { width:84px; height:84px; flex:none; border-radius:50%; border:3px solid ${T.line}; background:${T.panel2}; cursor:pointer;
                 display:flex; align-items:center; justify-content:center; transition:all .3s; }
        .power svg { width:38px; height:38px; fill:${T.dim}; transition:fill .3s; }
        .power.on { border-color:${T.water}; background:#0f2a3d; animation:pulse 1.6s infinite; }
        .power.on svg { fill:${T.water}; }
        .power:active { transform:scale(.95); }
        .damtx .big { font-size:26px; font-weight:700; font-variant-numeric:tabular-nums; }
        .damtx .big.w { color:${T.water}; }
        .damtx .s { font-size:13px; color:${T.dim}; margin-top:3px; }

        /* ---------- forms ---------- */
        .card2 { background:${T.panel}; border:1px solid ${T.line}; border-radius:16px; padding:4px 14px; margin-top:10px; }
        .card2 h4 { margin:12px 0 4px; font-size:11px; text-transform:uppercase; letter-spacing:.09em; color:${T.water}; font-weight:700;
                    display:flex; justify-content:space-between; align-items:center; min-height:28px; }
        .row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 0; border-bottom:1px solid ${T.line}; font-size:14px; min-height:36px; }
        .row:last-child { border-bottom:0; }
        .row .v { color:${T.dim}; font-size:13px; text-align:right; }
        .row > span:last-child:not(:first-child) { white-space:nowrap; flex:none; }
        .seg { display:flex; gap:4px; }
        .seg button { min-height:36px; min-width:44px; background:${T.panel2}; color:${T.text}; border:1px solid ${T.line}; border-radius:9px; padding:6px 10px; font-size:13px; cursor:pointer; }
        .seg button.on { background:${T.water}; border-color:${T.water}; color:#06202f; font-weight:700; }
        input[type=number], input[type=time], input[type=text] { background:${T.panel2}; color:${T.text}; border:1px solid ${T.line};
               border-radius:9px; padding:8px 10px; font:inherit; font-size:16px; min-height:38px; box-sizing:border-box; }
        input[type=number] { width:80px; text-align:right; }
        input[type=text] { width:100%; }
        .u { color:${T.dim}; font-size:12px; margin-left:5px; }
        .tog { width:52px; height:30px; border-radius:15px; background:${T.line}; border:0; position:relative; cursor:pointer; flex:none; }
        .tog::after { content:""; position:absolute; top:3px; left:3px; width:24px; height:24px; border-radius:50%; background:#cfd6dd; transition:left .18s; }
        .tog.on { background:${T.water}; } .tog.on::after { left:25px; background:#06202f; }
        .days { display:flex; gap:4px; flex-wrap:wrap; justify-content:flex-end; }
        .days button { width:40px; min-height:34px; border-radius:9px; border:1px solid ${T.line}; background:${T.panel2}; color:${T.dim}; font-size:12px; cursor:pointer; }
        .days button.on { background:${T.water}; border-color:${T.water}; color:#06202f; font-weight:700; }
        .zgrid { display:grid; grid-template-columns:minmax(0,1fr); gap:2px; padding:6px 0; border-bottom:1px solid ${T.line}; }
        .zgrid label { display:flex; align-items:center; justify-content:space-between; gap:6px; font-size:14px; padding:4px 0; min-width:0; }
        .zgrid label span:first-child { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .tot { font-size:12px; color:${T.dim}; padding:8px 0; }
        .muted { opacity:.45; pointer-events:none; }
        .missing { padding:24px 16px; color:${T.dim}; font-size:14px; line-height:1.5; }
        @media (prefers-reduced-motion: reduce) { *, *::after { animation:none !important; } }
        @container (min-width: 520px) {
          .zones { grid-template-columns:repeat(3,minmax(0,1fr)); }
          .acts { grid-template-columns:repeat(4,minmax(0,1fr)); }
          .zgrid { grid-template-columns:repeat(2,minmax(0,1fr)); column-gap:18px; }
        }
        @container (max-width: 340px) { .ring { width:96px; height:96px; } .ring .t { font-size:20px; } .zn { font-size:18px; } .tabs button span.tl { font-size:11px; } }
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

  // ---------------------------------------------------------- the scene --
  _plots(zs) {
    // two rows of field plots on the right-hand side of the estate
    const cols = Math.ceil(zs.length / 2), x0 = 214, x1 = 394, gap = 6;
    const w = (x1 - x0 - gap * (cols - 1)) / cols;
    return zs.map((z, i) => {
      const r = i < cols ? 0 : 1, c = r ? i - cols : i;
      return { z, x: x0 + c * (w + gap), y: r ? 152 : 118, w, h: r ? 30 : 26 };
    });
  }

  _sceneSvg(zs) {
    const P = this._plots(zs), bore = this._hasBore();
    const plots = P.map((p) => {
      const cx = p.x + p.w / 2, sy = p.y + p.h - 7;
      const rows = [0.3, 0.55, 0.8].map((f) => `<line x1="${p.x + 4}" y1="${p.y + p.h * f}" x2="${p.x + p.w - 4}" y2="${p.y + p.h * f}" stroke="#2f6b3e" stroke-width="1.2" opacity=".6"/>`).join("");
      return `
        <g>
          <rect id="pl${p.z}" class="fade" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="5" fill="#2a5a36" stroke="#1d4428" stroke-width="1"/>
          ${rows}
          <line x1="${cx}" y1="${p.y < 140 ? p.y + p.h : p.y}" x2="${cx}" y2="144" stroke="${T.pipe}" stroke-width="2"/>
          <g id="sp${p.z}" class="hide">
            <g class="rot"><path d="M${cx} ${sy} L${cx - 2} ${sy - 18} M${cx} ${sy} L${cx + 2} ${sy - 18}" stroke="#bfe6ff" stroke-width="1.2" stroke-linecap="round"/></g>
            <path class="spray" d="M${cx - 13} ${sy} Q${cx} ${sy - 24} ${cx + 13} ${sy}" fill="none" stroke="#7fd0ff" stroke-width="1.6"/>
            <path class="spray b" d="M${cx - 13} ${sy} Q${cx} ${sy - 24} ${cx + 13} ${sy}" fill="none" stroke="#bfe6ff" stroke-width="1.2"/>
            <circle cx="${cx - 7}" cy="${sy - 8}" r="1.3" fill="#bfe6ff" class="drip"/>
            <circle cx="${cx + 8}" cy="${sy - 10}" r="1.1" fill="#bfe6ff" class="drip" style="animation-delay:.4s"/>
          </g>
          <circle id="hd${p.z}" cx="${cx}" cy="${sy}" r="2.6" fill="#9aa6b1"/>
          <text class="lbl-s" x="${p.x + 4}" y="${p.y + 9}">${p.z}</text>
        </g>`;
    }).join("");
    return `
      <svg class="scene" viewBox="0 0 400 190" aria-hidden="true">
        <defs>
          <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b8fd6"/><stop offset="1" stop-color="#a9d8f5"/></linearGradient>
          <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f7a"/><stop offset=".6" stop-color="#d9736a"/><stop offset="1" stop-color="#f7b267"/></linearGradient>
          <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b1a"/><stop offset="1" stop-color="#1b2a4a"/></linearGradient>
          <linearGradient id="skyRain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5866"/><stop offset="1" stop-color="#8b98a5"/></linearGradient>
          <linearGradient id="damW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cc3ff"/><stop offset="1" stop-color="#1667a8"/></linearGradient>
          <radialGradient id="sunG"><stop offset="0" stop-color="#fff6c2"/><stop offset=".5" stop-color="#ffd54a"/><stop offset="1" stop-color="#ffd54a" stop-opacity="0"/></radialGradient>
          <clipPath id="damClip"><ellipse cx="78" cy="134" rx="52" ry="15"/></clipPath>
        </defs>
        <rect id="sky" width="400" height="190" fill="url(#skyDay)" class="fade"/>
        <g id="stars" class="hide">
          ${[[30, 20], [70, 38], [120, 14], [160, 44], [210, 22], [260, 36], [300, 12], [350, 30], [380, 50], [95, 60]]
            .map(([x, y], i) => `<circle class="twinkle" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="${i % 3 ? 0.9 : 1.3}" fill="#fff"/>`).join("")}
        </g>
        <g id="sun"><circle r="26" fill="url(#sunG)" class="glow"/><circle r="10" fill="#ffe27a"/></g>
        <g id="moon" class="hide"><circle r="9" fill="#e9eef7"/><circle r="9" cx="4" cy="-3" fill="#111a33"/></g>
        <g class="drift1" opacity=".9"><g transform="translate(0,30)"><ellipse cx="0" cy="0" rx="22" ry="8" fill="#fff" opacity=".85"/><ellipse cx="14" cy="-5" rx="14" ry="8" fill="#fff" opacity=".85"/></g></g>
        <g class="drift2" opacity=".75"><g transform="translate(0,58)"><ellipse cx="0" cy="0" rx="18" ry="6" fill="#fff" opacity=".8"/><ellipse cx="-10" cy="-4" rx="11" ry="6" fill="#fff" opacity=".8"/></g></g>
        <g id="rain" class="hide">
          <g fill="#5d6b78"><ellipse cx="120" cy="34" rx="46" ry="14"/><ellipse cx="160" cy="26" rx="30" ry="13"/><ellipse cx="290" cy="30" rx="50" ry="14"/><ellipse cx="330" cy="22" rx="28" ry="11"/></g>
          <g class="rain" stroke="#a9c7e0" stroke-width="1.2">
            ${[95, 115, 135, 155, 175, 260, 280, 300, 320, 340].map((x, i) => `<line x1="${x}" y1="46" x2="${x - 3}" y2="54" style="animation-delay:${(i % 5) * 0.14}s"/>`).join("")}
          </g>
        </g>
        <path d="M0 108 Q60 78 130 98 T260 92 T400 96 V190 H0 Z" fill="#1f4a2d" opacity=".9"/>
        <g id="herd" class="herd off">
          <!-- sheep -->
          <g transform="translate(214 99)"><g class="walkS"><g class="faceS"><g class="bob">
            <line class="legA" x1="3" y1="7" x2="3" y2="13" stroke="#2b2b2b" stroke-width="1.6" stroke-linecap="round"/>
            <line class="legB" x1="6" y1="7" x2="6" y2="13" stroke="#2b2b2b" stroke-width="1.6" stroke-linecap="round"/>
            <line class="legB" x1="11" y1="7" x2="11" y2="13" stroke="#2b2b2b" stroke-width="1.6" stroke-linecap="round"/>
            <line class="legA" x1="14" y1="7" x2="14" y2="13" stroke="#2b2b2b" stroke-width="1.6" stroke-linecap="round"/>
            <g fill="#f4f2ec"><circle cx="4" cy="5" r="3.6"/><circle cx="8.5" cy="3.6" r="4"/><circle cx="13" cy="5" r="3.6"/><circle cx="8.5" cy="7" r="3.6"/><circle cx="1.6" cy="6.4" r="2.2"/></g>
            <g class="nod"><ellipse cx="18.3" cy="4.4" rx="2.8" ry="2.2" fill="#2b2b2b"/><ellipse cx="16.6" cy="2.6" rx="1.4" ry=".8" fill="#2b2b2b"/><circle cx="19.2" cy="3.8" r=".45" fill="#fff"/></g>
          </g></g></g></g>
          <!-- cow -->
          <g transform="translate(232 95)"><g class="walkC"><g class="faceC"><g class="bob">
            <line class="legA" x1="4" y1="11" x2="4" y2="18" stroke="#3a2e26" stroke-width="2" stroke-linecap="round"/>
            <line class="legB" x1="7.5" y1="11" x2="7.5" y2="18" stroke="#3a2e26" stroke-width="2" stroke-linecap="round"/>
            <line class="legB" x1="16" y1="11" x2="16" y2="18" stroke="#3a2e26" stroke-width="2" stroke-linecap="round"/>
            <line class="legA" x1="19.5" y1="11" x2="19.5" y2="18" stroke="#3a2e26" stroke-width="2" stroke-linecap="round"/>
            <path d="M1 4 Q-2 8 -1 12" fill="none" stroke="#3a2e26" stroke-width="1.1" stroke-linecap="round"/>
            <rect x="1" y="2" width="21" height="10.5" rx="4.5" fill="#f5f1ea"/>
            <path d="M5 2.2 q3 3 0 6 q-3 1 -4 -1 V5 q0 -2.6 4 -2.8z" fill="#2b2b2b"/>
            <path d="M13 2.1 q4 1 3 5 q-2 3 -5 0 q-1 -3 2 -5z" fill="#2b2b2b"/>
            <ellipse cx="12" cy="12.4" rx="2.2" ry="1.1" fill="#f2a7b8"/>
            <g class="nod"><rect x="21" y="1" width="7" height="7.5" rx="2.6" fill="#f5f1ea"/><path d="M22.5 1.2 l-1 -2 M26.5 1.2 l1 -2" stroke="#d8cfbf" stroke-width="1.1" stroke-linecap="round"/>
              <rect x="23" y="5.6" width="5.6" height="3.6" rx="1.6" fill="#f2a7b8"/><circle cx="25.6" cy="3.4" r=".6" fill="#222"/><ellipse cx="21.4" cy="2.6" rx="1.6" ry=".9" fill="#2b2b2b"/></g>
          </g></g></g></g>
        </g>
        <path d="M0 118 Q90 104 190 114 T400 110 V190 H0 Z" fill="#2c5e37"/>
        <rect x="0" y="146" width="400" height="44" fill="#2a5733"/>

        <!-- borehole + dam -->
        ${bore ? `
        <g>
          <rect x="10" y="104" width="10" height="34" fill="#6b7783" rx="2"/>
          <rect x="7" y="100" width="16" height="6" fill="#8a96a3" rx="2"/>
          <circle id="boreLed" cx="15" cy="112" r="2.2" fill="#55606b"/>
          <path d="M20 108 H40 Q46 108 46 116 V122" fill="none" stroke="${T.pipe}" stroke-width="4" stroke-linecap="round"/>
          <path id="boreFlow" class="hide flow" d="M20 108 H40 Q46 108 46 116 V122" fill="none" stroke="${T.water}" stroke-width="2.2" stroke-linecap="round"/>
          <text class="lbl-s" x="4" y="96">Borehole</text>
        </g>` : ""}
        <ellipse cx="78" cy="136" rx="56" ry="18" fill="#6b5a3f"/>
        <ellipse cx="78" cy="134" rx="52" ry="15" fill="url(#damW)"/>
        <g clip-path="url(#damClip)">
          <path class="wave" d="M22 130 q8 -3 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#bfe9ff" stroke-width="1.2" opacity=".7"/>
          <path class="wave b" d="M18 138 q8 -3 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#bfe9ff" stroke-width="1" opacity=".5"/>
          ${bore ? `<g id="boreRip" class="hide"><circle class="ripple" cx="48" cy="128" r="6" fill="none" stroke="#e5f6ff" stroke-width="1.2"/><circle class="ripple b" cx="48" cy="128" r="6" fill="none" stroke="#e5f6ff" stroke-width="1"/></g>` : ""}
        </g>
        <text class="lbl-s" x="66" y="160">Dam</text>

        <!-- suction, pump house, filter, main line -->
        <path d="M128 136 H146" stroke="${T.pipe}" stroke-width="4"/>
        <path id="sucFlow" class="hide flow" d="M128 136 H146" stroke="${T.water}" stroke-width="2.2"/>
        <rect x="146" y="114" width="34" height="30" fill="#c9b79c" rx="1"/>
        <path d="M142 116 L163 100 L184 116 Z" fill="#8f3b2e"/>
        <rect x="150" y="126" width="10" height="18" fill="#7b6a52"/>
        <circle cx="171" cy="127" r="7" fill="#1b2a38" stroke="#5d6a76" stroke-width="1.5"/>
        <g id="imp"><path d="M171 121.5 V132.5 M165.5 127 H176.5 M167 123 L175 131 M175 123 L167 131" stroke="#8a96a3" stroke-width="1.6" stroke-linecap="round"/></g>
        <text class="lbl-s" x="148" y="97">Pump</text>
        <path d="M180 136 H190" stroke="${T.pipe}" stroke-width="4"/>
        <rect id="fbox" x="190" y="118" width="12" height="26" rx="5" fill="#3c4955" stroke="#5d6a76" stroke-width="1.5" class="fade"/>
        <g id="fdrip" class="hide"><circle class="drip" cx="196" cy="148" r="1.6" fill="#7fd0ff"/><circle class="drip" style="animation-delay:.5s" cx="196" cy="148" r="1.3" fill="#7fd0ff"/></g>
        <text class="lbl-s" x="186" y="112">Filter</text>
        <path d="M202 144 H394" stroke="${T.pipe}" stroke-width="4"/>
        <path id="mainFlow" class="hide flow" d="M180 136 H190 M202 144 H394" stroke="${T.water}" stroke-width="2.2"/>
        ${plots}
      </svg>`;
  }

  // --------------------------------------------------------------- body --
  _icon(name) {
    const p = {
      zones: "M12 2C9 6 6 9.5 6 13a6 6 0 0 0 12 0c0-3.5-3-7-6-11z",
      dam: "M2 16c2 0 2-1.5 4-1.5S8 16 10 16s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5V19c-2 0-2 1.5-4 1.5S16 19 14 19s-2 1.5-4 1.5S8 19 6 19s-2 1.5-4 1.5zM11 3h2v9h-2z M8 8h8v2H8z",
      schedule: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.6 3.5 2-1 1.7L11 13V6h2z",
      settings: "M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.7 1.7 1L11 21h4l.4-2.9c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z",
      play: "M8 5v14l11-7z", stop: "M6 6h12v12H6z", flush: "M7 2h10l-1 7h-8zM9 11h6v4l-3 3-3-3z M11 20h2v2h-2z",
      pump: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 3 2 4h-4zm-5 7 4-2v4zm10 0-4 2v-4z",
      power: "M11 2h2v10h-2zM16.6 5.4l1.4-1.4A9.97 9.97 0 0 1 12 22 10 10 0 0 1 6 4l1.4 1.4A8 8 0 1 0 16.6 5.4z",
    }[name];
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
  }

  _buildBody() {
    const zs = this._zones(), c = this._config, bore = this._hasBore();
    const tabs = [["zones", "Water"], bore ? ["dam", "Dam"] : null, c.show_settings ? ["schedule", "Schedule"] : null, c.show_settings ? ["settings", "Settings"] : null].filter(Boolean);
    if (!tabs.some((t) => t[0] === this._tab)) this._tab = "zones";
    const tiles = zs.map((z) => `<button class="tile" data-z="${z}" id="t${z}"><span class="ic">${z}</span><div class="nm" id="tn${z}"></div><div class="tm" id="tt${z}"></div><i class="pg" id="tp${z}"></i></button>`).join("");
    const days = (key) => `<div class="days" data-days="${key}">${DAYS.map((d, i) => `<button data-d="${i + 1}">${d}</button>`).join("")}</div>`;
    const num = (k, label) => `<div class="row"><span>${label}</span><span><input type="number" inputmode="numeric" data-num="${k}"><span class="u" data-unit="${k}"></span></span></div>`;
    const sw = (k, label) => `<div class="row"><span>${label}</span><button class="tog" data-sw="${k}" aria-label="${label}"></button></div>`;

    this.shadowRoot.getElementById("body").innerHTML = `
      ${c.scene !== false ? this._sceneSvg(zs) : ""}
      <div class="now">
        <div class="ring">
          <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="${T.panel2}" stroke-width="9"/>
            <circle id="ringP" cx="60" cy="60" r="52" fill="none" stroke="${T.water}" stroke-width="9" stroke-linecap="round"
              stroke-dasharray="${RING}" stroke-dashoffset="${RING}"/></svg>
          <div class="c"><div class="t" id="nowT">—</div><div class="u2" id="nowU"></div></div>
        </div>
        <div class="nowtx">
          <div class="lbl" id="nowL">—</div>
          <div class="zn" id="nowZ">—</div>
          <div class="nsub" id="nowS"></div>
          ${c.show_controls ? `<button class="stopbig hide" id="stopBig" data-press="stop">■ Stop all</button>` : ""}
        </div>
      </div>

      <div class="tabs" role="tablist">
        ${tabs.map(([k, l]) => `<button data-tab="${k}" class="${k === this._tab ? "on" : ""}" role="tab">${this._icon(k)}<span class="tl">${l}</span><i class="badge" id="bd_${k}"></i></button>`).join("")}
      </div>

      <div class="pane ${this._tab === "zones" ? "on" : ""}" data-pane="zones">
        <div class="zones ${c.show_controls ? "" : "ro"}" id="zones">${tiles}</div>
        ${c.show_controls ? `<div class="acts" id="acts">
          <button class="btn" data-press="p1_run" data-confirm="Run program A now?">${this._icon("play")}Program A</button>
          <button class="btn" data-press="p2_run" data-confirm="Run program B now?">${this._icon("play")}Program B</button>
          <button class="btn" data-press="flush_now">${this._icon("flush")}Flush filter</button>
          ${this._s("button", "pump_only") ? `<button class="btn" data-press="pump_only" data-confirm="pump_only">${this._icon("pump")}Pump only</button>` : ""}
        </div>` : ""}
        <div class="chips" id="chips"></div>
      </div>

      ${bore ? `<div class="pane ${this._tab === "dam" ? "on" : ""}" data-pane="dam">
        <div class="damhero" id="damhero">
          ${c.show_controls ? `<button class="power" id="boreBtn" data-sw="bore" aria-label="Borehole pump on or off">${this._icon("power")}</button>` : ""}
          <div class="damtx"><div class="lbl">Borehole pump → dam</div><div class="big" id="boreT">Off</div><div class="s" id="boreS"></div></div>
        </div>
        ${c.show_controls ? `<div class="card2">
          <h4><span>Borehole timer</span><button class="tog" data-sw="bore_en" aria-label="Borehole timer on or off"></button></h4>
          <div class="row"><span>Start time</span><input type="time" data-text="bore_start"></div>
          <div class="row"><span>Days</span>${days("bore_days")}</div>
          ${num("bore_min", "Run time")}
        </div>` : ""}
      </div>` : ""}

      ${c.show_settings ? `<div class="pane ${this._tab === "schedule" ? "on" : ""}" data-pane="schedule">
        <div class="card2" id="ctrl">
          ${sw("enabled", "Schedules on")}
          <div class="row"><span>Rain delay</span><div class="seg" id="rain">
            <button data-rain="0">Off</button><button data-rain="24">24h</button><button data-rain="48">48h</button><button data-rain="72">72h</button></div></div>
          ${num("manual_min", "Manual run time (per tap)")}
        </div>
        ${[1, 2].map((p) => {
          const L = p === 1 ? "A" : "B";
          return `<div class="card2">
            <h4><span>Program ${L}</span><button class="tog" data-sw="p${p}_en" aria-label="Program ${L} on or off"></button></h4>
            <div class="row"><span>Start time</span><input type="time" data-text="p${p}_start"></div>
            <div class="row"><span>Days</span>${days(`p${p}_days`)}</div>
            ${num(`p${p}_budget`, "Water budget")}
            <div class="zgrid">${zs.map((z) => `<label><span data-zn="${z}">Zone ${z}</span><span><input type="number" inputmode="numeric" data-num="p${p}_z${z}"><span class="u">min</span></span></label>`).join("")}</div>
            <div class="tot" id="tot${p}"></div>
          </div>`;
        }).join("")}
      </div>

      <div class="pane ${this._tab === "settings" ? "on" : ""}" data-pane="settings">
        <div class="card2"><h4>Filter flush</h4>${sw("flush_start", "Flush at every pump start")}${num("flush_secs", "Flush time")}${num("flush_int", "Flush again every (0 = off)")}</div>
        <div class="card2"><h4>Pump &amp; valves</h4>${sw("pump_enabled", "Pump enabled")}${num("pump_delay", "Pump start delay")}${num("pump_lead", "Valve close delay")}${num("max_min", "Max zone run time")}${num("pump_only_min", "Pump-only run time")}</div>
        <div class="card2"><h4>System</h4>
          <div class="row"><span>Firmware</span><span class="v" data-val="fw"></span></div>
          <div class="row"><span>IP address</span><span class="v" data-val="ip"></span></div>
          <div class="row"><span>Wi-Fi signal</span><span class="v" data-val="rssi"></span></div>
          <div class="row" style="display:block"><div style="margin-bottom:6px">Firmware URL</div><input type="text" data-text="fw_url"></div>
          <div class="row"><button class="btn" data-press="restart" data-confirm="Restart the controller now? Any watering stops.">Restart</button>
            <button class="btn amber" data-press="ota" data-confirm="Download and install firmware from the Firmware URL now? Watering stops during the update.">Update firmware</button></div>
        </div>
        <div class="tot" style="text-align:center">Hamlet Irrigation Card v${CARD_VERSION}</div>
      </div>` : ""}`;
    this._bodyBuilt = true;
  }

  // ------------------------------------------------------------- events --
  _click(e) {
    const t = e.target.closest("button");
    if (!t || !this._prefix) return;
    const d = t.dataset;
    if (d.tab) {
      this._tab = d.tab;
      const sr = this.shadowRoot;
      sr.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b.dataset.tab === d.tab));
      sr.querySelectorAll("[data-pane]").forEach((p) => p.classList.toggle("on", p.dataset.pane === d.tab));
      this._buzz();
      return;
    }
    if (d.press) {
      const msg = d.confirm === "pump_only"
        ? `Run the pump only (no valves) for ${this._num("number", "pump_only_min") || 30} min? Make sure the other outlet is open.` : d.confirm;
      if (msg && !window.confirm(msg)) return;
      this._buzz();
      this._call("button", "press", { entity_id: this._id("button", d.press) });
    } else if (d.sw) {
      const on = this._st("switch", d.sw) === "on";
      if (d.sw === "bore" && !on && !window.confirm(`Start the borehole pump for ${this._num("number", "bore_min") || "?"} min?`)) return;
      this._buzz();
      this._call("switch", on ? "turn_off" : "turn_on", { entity_id: this._id("switch", d.sw) });
    } else if (d.z) {
      if (!this._config.show_controls) return;
      const on = this._st("switch", `zone_${d.z}`) === "on";
      if (!on && this._config.confirm_start && !window.confirm(`Start ${this._zoneName(+d.z)}?`)) return;
      this._buzz();
      this._call("switch", on ? "turn_off" : "turn_on", { entity_id: this._id("switch", `zone_${d.z}`) });
    } else if (d.rain !== undefined) {
      this._buzz();
      this._call("number", "set_value", { entity_id: this._id("number", "rain_delay"), value: +d.rain });
    } else if (d.d) {
      const box = t.closest("[data-days]"), key = box.dataset.days;
      const cur = (this._st("text", key) || "").replace(/[^1-7]/g, "");
      const set = new Set(cur.split("").filter(Boolean));
      set.has(d.d) ? set.delete(d.d) : set.add(d.d);
      this._buzz();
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
    if (!this._bodyBuilt || this._boreBuilt !== this._hasBore()) { this._boreBuilt = this._hasBore(); this._buildBody(); }

    const status = this._st("sensor", "status") || "";
    const avail = status !== "unavailable";
    const pump = this._st("binary_sensor", "pump") === "on";
    const flush = this._st("binary_sensor", "flush") === "on";
    const active = this._num("sensor", "active_zone") || 0;
    const rain = this._num("number", "rain_delay") || 0;
    const enabled = this._st("switch", "enabled") === "on";
    const boreOn = this._st("switch", "bore") === "on";
    const watering = active > 0 || pump || flush;

    const col = !avail ? T.dim : watering || boreOn ? T.water : (!enabled || rain > 0) ? T.amber : T.green;
    sr.getElementById("sub").innerHTML = `<span class="dot${watering || boreOn ? " live" : ""}" style="background:${col}"></span>${avail ? this._esc(status) : "Offline"}`;

    // ---- scene
    const cls = (id, c, on) => { const el = sr.getElementById(id); if (el) el.classList.toggle(c, on); };
    const attr = (id, a, v) => { const el = sr.getElementById(id); if (el) el.setAttribute(a, v); };
    const now = new Date(), h = now.getHours() + now.getMinutes() / 60;
    const night = h < 5.5 || h >= 19.5, dusk = !night && (h < 7 || h >= 18);
    attr("sky", "fill", rain > 0 ? "url(#skyRain)" : night ? "url(#skyNight)" : dusk ? "url(#skyDusk)" : "url(#skyDay)");
    cls("stars", "hide", !night);
    cls("rain", "hide", !(rain > 0));
    // sun / moon travel across the sky
    const arc = (f) => ({ x: 30 + f * 340, y: 74 - Math.sin(f * Math.PI) * 54 });
    if (!night) { const p = arc(Math.min(1, Math.max(0, (h - 5.5) / 14))); attr("sun", "transform", `translate(${p.x} ${p.y})`); }
    else { const f = ((h + 24 - 19.5) % 24) / 10; const p = arc(Math.min(1, f)); attr("moon", "transform", `translate(${p.x} ${p.y})`); }
    cls("sun", "hide", night || rain > 0);
    cls("moon", "hide", !night);
    cls("imp", "spin", pump);
    cls("herd", "off", !(pump || boreOn));
    cls("sucFlow", "hide", !pump); cls("mainFlow", "hide", !pump);
    attr("fbox", "fill", flush ? "#1f6fa6" : "#3c4955");
    cls("fdrip", "hide", !flush);
    cls("boreFlow", "hide", !boreOn); cls("boreRip", "hide", !boreOn);
    attr("boreLed", "fill", boreOn ? T.green : "#55606b");

    this._zones().forEach((z) => {
      const on = this._st("switch", `zone_${z}`) === "on";
      cls(`sp${z}`, "hide", !on);
      attr(`pl${z}`, "fill", on ? "#3f8a4f" : "#2a5a36");
      attr(`hd${z}`, "fill", on ? T.water : "#9aa6b1");
      const t = sr.getElementById(`t${z}`);
      if (t) t.classList.toggle("on", on);
      const n = sr.getElementById(`tn${z}`);
      if (n) n.textContent = this._zoneName(z);
      sr.querySelectorAll(`[data-zn="${z}"]`).forEach((el) => { el.textContent = this._zoneName(z); });
    });

    // ---- tab badges
    cls("bd_zones", "show", watering);
    cls("bd_dam", "show", boreOn);
    const sb = sr.getElementById("stopBig");
    if (sb) sb.classList.toggle("hide", !(watering && avail));

    // ---- chips
    const chip = (l, v, w) => `<div class="chip${w ? " warn" : ""}">${l} <b>${v}</b></div>`;
    const pA = this._st("switch", "p1_en") === "on", pB = this._st("switch", "p2_en") === "on";
    const chips = sr.getElementById("chips");
    if (chips) chips.innerHTML = [
      chip("Next", enabled ? this._when(this._st("sensor", "next_run")) : "schedules off", !enabled),
      chip("Last", this._when(this._st("sensor", "last_run"))),
      rain > 0 ? chip("Rain delay", `${rain} h left`, true) : "",
      chip("Programs", [pA ? "A" : "", pB ? "B" : ""].filter(Boolean).join(" + ") || "off", !pA && !pB),
      this._st("switch", "pump_enabled") === "off" ? chip("Pump", "disabled", true) : "",
    ].join("");

    sr.querySelectorAll("#rain button").forEach((b) => {
      const v = +b.dataset.rain;
      b.classList.toggle("on", v === 0 ? rain === 0 : rain > 0 && Math.abs(rain - v) < 12 && rain <= v);
    });
    sr.querySelectorAll("#zones, #acts, #ctrl, #damhero").forEach((el) => el.classList.toggle("muted", !avail));

    // ---- generic entity-bound inputs
    sr.querySelectorAll("[data-num]").forEach((el) => {
      const s = this._s("number", el.dataset.num);
      const row = el.closest(".row, label");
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
    sr.querySelectorAll("[data-val]").forEach((el) => {
      const k = el.dataset.val, v = this._st("sensor", k);
      el.textContent = NA.includes(v) ? "—" : k === "rssi" ? `${Math.round(+v)} dBm` : v;
    });
    [1, 2].forEach((p) => {
      const el = sr.getElementById(`tot${p}`);
      if (!el) return;
      const b = (this._num("number", `p${p}_budget`) || 100) / 100, mx = this._num("number", "max_min") || 240;
      const n = this._zones().map((z) => Math.min(mx, Math.floor((this._num("number", `p${p}_z${z}`) || 0) * b)));
      const tot = n.reduce((a, x) => a + x, 0), cnt = n.filter((x) => x > 0).length;
      el.textContent = cnt ? `${cnt} zone${cnt > 1 ? "s" : ""}, about ${this._dur2(tot)} per run at ${Math.round(b * 100)} %` : "No zones set: this program won't water.";
    });

    this._timer();
  }

  _ring(frac, color) {
    const r = this.shadowRoot.getElementById("ringP");
    if (!r) return;
    r.setAttribute("stroke-dashoffset", String(RING * (1 - Math.max(0, Math.min(1, frac)))));
    r.setAttribute("stroke", color);
  }

  _timer() {
    if (!this._hass || !this._bodyBuilt) return;
    const sr = this.shadowRoot;
    const status = this._st("sensor", "status") || "";
    const active = this._num("sensor", "active_zone") || 0;
    const flush = this._st("binary_sensor", "flush") === "on";
    const zl = this._left("zone_left"), tl = this._left("total_left");
    const L = sr.getElementById("nowL"), Z = sr.getElementById("nowZ"), Tm = sr.getElementById("nowT"),
      U = sr.getElementById("nowU"), S = sr.getElementById("nowS");
    if (!L) return;
    const frac = (key, left) => { if (!this._dur[key] || left > this._dur[key]) this._dur[key] = left; return this._dur[key] ? 1 - left / this._dur[key] : 0; };

    if (active > 0) {
      const src = (status.match(/Program [AB]|Manual/) || [""])[0];
      L.textContent = `Watering${src ? " · " + src : ""}${flush ? " · flushing" : ""}`;
      Z.textContent = this._zoneName(active);
      Tm.textContent = this._mmss(zl); Tm.classList.add("w"); U.textContent = "left";
      S.textContent = tl > zl + 1 ? `${this._mmss(tl)} for the whole run` : "last zone";
      this._ring(frac(`z${active}`, zl), T.water);
    } else if (/^Pump only/.test(status)) {
      L.textContent = "Pump only · valves closed";
      Z.textContent = flush ? "Pump + filter flush" : "Pump running";
      Tm.textContent = this._mmss(zl); Tm.classList.add("w"); U.textContent = "left";
      S.textContent = "to the other outlet";
      this._ring(frac("p", zl), T.water);
    } else {
      this._dur = {};
      const starting = /^Starting/.test(status);
      L.textContent = flush ? "Flushing filter" : starting ? "Starting" : status === "unavailable" ? "Offline" : "Not watering";
      Z.textContent = flush ? "Filter" : starting ? status.replace(/^Starting /, "") : status === "unavailable" ? "Controller offline" : status;
      const nx = this._st("sensor", "next_run"), nd = new Date(nx);
      const hasNext = !flush && this._st("switch", "enabled") === "on" && !NA.includes(nx) && !isNaN(nd);
      const nt = hasNext ? nd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
      const ap = (nt.match(/\s?([AaPp]\.?[Mm]\.?)$/) || ["", ""]);
      Tm.textContent = flush && zl ? this._mmss(zl) : hasNext ? nt.replace(ap[0], "") : "—";
      Tm.classList.toggle("w", flush);
      U.textContent = flush ? "left" : hasNext ? `${ap[1] ? ap[1] + " · " : ""}next run` : "";
      S.textContent = hasNext ? this._when(nx).replace(/\s\S+(\s[AP]M)?$/i, "") : "";
      this._ring(hasNext ? 1 : 0, flush ? T.water : T.green);
    }

    // dam
    const bt = sr.getElementById("boreT");
    if (bt) {
      const on = this._st("switch", "bore") === "on", left = this._left("bore_left");
      const nx = this._st("sensor", "bore_next"), tOn = this._st("switch", "bore_en") === "on";
      bt.textContent = on ? this._mmss(left) : "Off";
      bt.classList.toggle("w", on);
      sr.getElementById("boreS").textContent = on ? "filling the dam · time left"
        : tOn && !NA.includes(nx) && nx ? `next ${this._when(nx)} for ${this._dur2(this._num("number", "bore_min") || 0)}` : "timer off";
      const pw = sr.getElementById("boreBtn");
      if (pw) pw.classList.toggle("on", on);
    }

    // zone tiles
    this._zones().forEach((z) => {
      const el = sr.getElementById(`tt${z}`), pg = sr.getElementById(`tp${z}`);
      if (!el) return;
      if (z === active) {
        el.textContent = `${this._mmss(zl)} left`;
        if (pg) pg.style.width = `${Math.round(frac(`z${z}`, zl) * 100)}%`;
      } else {
        if (pg) pg.style.width = "0";
        const a = this._num("number", `p1_z${z}`) || 0, b = this._num("number", `p2_z${z}`) || 0;
        el.textContent = a || b ? [a ? `A ${a} min` : "", b ? `B ${b} min` : ""].filter(Boolean).join(" · ") : "tap to water";
      }
    });
  }
}

customElements.define("hamlet-irrigation-card", HamletIrrigationCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "hamlet-irrigation-card",
  name: "Hamlet Irrigation Card",
  description: "Animated estate view: zones, pump, filter flush, borehole and dam, programs and settings for the Hamlet ESP32 irrigation controller",
  preview: true,
});
console.info(`%c HAMLET-IRRIGATION-CARD %c v${CARD_VERSION} `,
  "color:#06202f;background:#38b6ff;font-weight:700", "color:#38b6ff;background:#0f1419");
