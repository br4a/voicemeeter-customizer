// VoiceMeeter Customizer - by br4a
// Recolours the CC0 Catppuccin Mocha atlas for VoiceMeeter Chroma in the browser and exports a ready theme.
"use strict";

const EDITIONS = {
  potato: { files: ["bg", "bg_cassette", "bg_settings"], knobs: [[875, 708, 920, 753], [995, 708, 1040, 753]] },
  banana: { files: ["bg", "bg_cassette", "bg_settings"], knobs: [[24, 286, 69, 331], [184, 286, 229, 331]] },
};

// colour slots the user edits
const SLOTS = [
  { key: "bg",        label: "Background",        group: "base" },
  { key: "panel",     label: "Panels & borders",  group: "base" },
  { key: "text",      label: "Text",              group: "base" },
  { key: "primary",   label: "Main accent",       group: "accent", hint: "Active buttons, faders, highlights" },
  { key: "secondary", label: "Second accent",     group: "accent", hint: "Mute, record, alerts" },
  { key: "peach",     label: "Warm accent",       group: "accent", hint: "Solo and warm details" },
  { key: "yellow",    label: "Bus buttons",       group: "accent", hint: "A1-A5 / B1-B3 routing buttons" },
  { key: "green",     label: "Meters",            group: "accent", hint: "Level meters and play" },
  { key: "teal",      label: "Extra accent",      group: "accent", hint: "Mono, K-buttons, small details" },
];

// presets = the 12 themes from github.com/br4a/voicemeeter-themes
const PRESETS = {
  inferno:        ["Inferno",        "#0a0a0a", "#262626", "#ececec", "#ff1a3c", "#ff4d6d", "#ff7a1a", "#f2f2f2", "#ff1a3c", "#b3001b", "square", 4],
  crimson_night:  ["Crimson Night",  "#0d0707", "#2b1818", "#e8dede", "#c1121f", "#e5383b", "#8d0f1c", "#d9d9d9", "#e5383b", "#660708", "square", 12],
  ronin:          ["Ronin",          "#0f0f0f", "#303030", "#f0f0f0", "#f5f5f5", "#ff2d2d", "#ff2d2d", "#ff2d2d", "#ff2d2d", "#9e9e9e", "square", 4],
  midnight_ocean: ["Midnight Ocean", "#08101f", "#1b2b4a", "#e3ecff", "#3ea6ff", "#7dd3fc", "#ff8f6b", "#ffd166", "#2dd4bf", "#60a5fa", "square", 12],
  toxic:          ["Toxic",          "#070a07", "#1c271c", "#e3ffe3", "#39ff14", "#b6ff3b", "#ffe600", "#e8ffd0", "#39ff14", "#00c853", "square", 4],
  synthwave:      ["Synthwave",      "#120a24", "#2c1f52", "#f3eaff", "#ff2bd6", "#00f0ff", "#ff9e3d", "#fcee0a", "#00f0ff", "#7b5cff", "square", 12],
  gold_rush:      ["Gold Rush",      "#0b0a08", "#29251b", "#fff6dc", "#e8b923", "#f5d76e", "#ff8c42", "#fff1b8", "#c9a227", "#8c6d1f", "square", 4],
  arctic:         ["Arctic",         "#0e1418", "#26333c", "#f2f8fb", "#9be7ff", "#ffffff", "#ffb4a2", "#e0f7ff", "#7ee8c8", "#5fb4d4", "square", 12],
  sakura:         ["Sakura",         "#140c12", "#33212e", "#fff0f6", "#ff9ec7", "#ffc2d9", "#ffb38a", "#fff1c9", "#b8f2c8", "#d8a7ff", "round", 0],
  amethyst:       ["Amethyst",       "#0d0b12", "#271f36", "#f1ebff", "#9d4edd", "#c77dff", "#ff7eb6", "#e0aaff", "#7b2cbf", "#5a189a", "square", 4],
  ember:          ["Ember",          "#0c0a09", "#2a2320", "#fff3ea", "#ff6b00", "#ff9e40", "#ff3d00", "#ffd180", "#ffab40", "#bf360c", "square", 12],
  mono:           ["Mono",           "#0c0c0c", "#262626", "#efefef", "#ffffff", "#cfcfcf", "#a8a8a8", "#e6e6e6", "#bdbdbd", "#7a7a7a", "square", 4],
};

// ---------- colour helpers ----------
const hex2rgb = h => { h = h.replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
const rgb2hex = c => "#" + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
function rgb2hsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
  return [h, mx ? d / mx : 0, mx];
}

// ---------- the recolour engine (same logic as the Python builder used for the 12 themes) ----------
class Engine {
  constructor(s) {
    const bg = hex2rgb(s.bg), panel = hex2rgb(s.panel), text = hex2rgb(s.text);
    this.ramp = [[0, [0, 0, 0]], [0.12, bg], [0.2, mix(bg, panel, 0.45)], [0.35, panel], [0.5, mix(panel, text, 0.12)],
                 [0.65, mix(panel, text, 0.45)], [0.86, text], [1, [255, 255, 255]]];
    this.acc = {}; for (const k of ["primary", "secondary", "peach", "yellow", "green", "teal"]) this.acc[k] = hex2rgb(s[k]);
    this.cache = new Map();
  }
  at(l) {
    l = Math.max(0, Math.min(1, l));
    for (let i = 0; i < this.ramp.length - 1; i++) {
      const [l0, c0] = this.ramp[i], [l1, c1] = this.ramp[i + 1];
      if (l <= l1) return mix(c0, c1, l1 > l0 ? (l - l0) / (l1 - l0) : 0);
    }
    return this.ramp[this.ramp.length - 1][1];
  }
  accent(key, s, v) {
    const a = this.acc[key], k = Math.min(1, Math.max(0, (s - 0.12) / 0.35)) * Math.min(1, v / 0.85);
    return mix(this.at(0.12 + 0.5 * v * (1 - k)), a, k);
  }
  px(r, g, b) {
    const id = (r << 16) | (g << 8) | b; let o = this.cache.get(id);
    if (o) return o;
    const [h, s, v] = rgb2hsv(r, g, b), lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    let c;
    if (this.fromDefault) {          // screenshot of Voicemeeter's own default (blue/slate) look
      if (s < 0.18 || (h >= 185 && h <= 235 && s < 0.55) || v < 0.12) c = this.at(Math.min(1, Math.pow(lum, 0.9) * 1.15));
      else if (h >= 95 && h < 175) c = this.accent("primary", s, v);
      else if (h >= 330 || h < 30) c = this.accent("secondary", s, v);
      else if (h >= 175 && h < 200) c = this.accent("teal", s, v);
      else if (h >= 30 && h < 95) c = this.accent("yellow", s, v);
      else c = this.at(lum * 1.15);
      o = c.map(Math.round); this.cache.set(id, o); return o;
    }
    if (s < 0.16 || (h >= 200 && h < 275 && s < 0.42 && v < 0.6) || (h >= 210 && h < 245 && s < 0.22)) c = this.at(lum);
    else if (h >= 215 && h < 290) c = this.accent("primary", s, v);
    else if (h >= 290 || h < 15) c = this.accent("secondary", s, v);
    else if (h < 35) c = this.accent("peach", s, v);
    else if (h < 70) c = this.accent("yellow", s, v);
    else if (h < 160) c = this.accent("green", s, v);
    else c = this.accent("teal", s, v);
    o = c.map(Math.round); this.cache.set(id, o); return o;
  }
  recolor(src) {   // src: ImageData -> new ImageData
    const out = new ImageData(src.width, src.height), a = src.data, b = out.data;
    for (let i = 0; i < a.length; i += 4) { const c = this.px(a[i], a[i + 1], a[i + 2]); b[i] = c[0]; b[i + 1] = c[1]; b[i + 2] = c[2]; b[i + 3] = 255; }
    return out;
  }
}

// draw square / rounded knobs over the round knob sprites
function drawKnobs(ctx, edition, s, eng) {
  if (s.knob === "round") return;
  const cols = [eng.at(0.45), eng.acc.primary], r = s.knob === "square" ? Number(s.radius) : 0;
  EDITIONS[edition].knobs.forEach(([x0, y0, x1, y1], i) => {
    ctx.fillStyle = rgb2hex(eng.at(0.12)); ctx.fillRect(x0 - 1, y0 - 1, x1 - x0 + 3, y1 - y0 + 3);
    ctx.strokeStyle = rgb2hex(cols[i]); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(x0 + 2.5, y0 + 2.5, x1 - x0 - 4, y1 - y0 - 4, r); ctx.stroke();
  });
}

// ---------- colors.yaml ----------
function buildYaml(template, s, eng) {
  const grey = { text: .86, subtext1: .74, subtext0: .62, overlay2: .5, overlay1: .42, overlay0: .34, surface2: .28, surface1: .22, surface0: .17, base: .12, mantle: .08, crust: .04 };
  const accOf = { mauve: "primary", lavender: "primary", blue: "primary", pink: "secondary", red: "secondary", maroon: "secondary", flamingo: "secondary",
                  rosewater: "secondary", peach: "peach", yellow: "yellow", green: "green", teal: "teal", sky: "teal", sapphire: "teal" };
  let y = template.replace(/(\w+):(\s+&\w+\s+)"(#[0-9a-fA-F]{6})"/g, (m, n, sp, old) => {
    const v = n in grey ? rgb2hex(eng.at(grey[n])) : n in accOf ? s[accOf[n]] : old;
    return `${n}:${sp}"${v}"`;
  });
  y = y.replace('"#6f8ca0": *surface2', `"#6f8ca0": "${rgb2hex(eng.at(0.3 + 0.5 * s.labels / 100))}"`);
  return `# Made with VoiceMeeter Customizer - https://github.com/br4a/voicemeeter-customizer\n` + y;
}

// ---------- BMP (24-bit) + ZIP (stored) writers ----------
function toBmp(imgData) {
  const w = imgData.width, h = imgData.height, rowLen = Math.ceil(w * 3 / 4) * 4, size = 54 + rowLen * h;
  const buf = new Uint8Array(size), dv = new DataView(buf.buffer);
  buf[0] = 0x42; buf[1] = 0x4d; dv.setUint32(2, size, true); dv.setUint32(10, 54, true); dv.setUint32(14, 40, true);
  dv.setInt32(18, w, true); dv.setInt32(22, h, true); dv.setUint16(26, 1, true); dv.setUint16(28, 24, true); dv.setUint32(34, rowLen * h, true);
  const d = imgData.data;
  for (let y = 0; y < h; y++) {
    let o = 54 + (h - 1 - y) * rowLen;
    for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; buf[o++] = d[i + 2]; buf[o++] = d[i + 1]; buf[o++] = d[i]; }
  }
  return buf;
}
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = b => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
async function deflate(data) {      // raw DEFLATE via the browser; falls back to storing
  if (typeof CompressionStream === "undefined") return null;
  const cs = new CompressionStream("deflate-raw"), w = cs.writable.getWriter(); w.write(data); w.close();
  return new Uint8Array(await new Response(cs.readable).arrayBuffer());
}
async function makeZip(files) {   // files: [{name, data:Uint8Array}]
  const enc = new TextEncoder(), parts = [], central = []; let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name), crc = crc32(f.data), packed = await deflate(f.data);
    const useDeflate = packed && packed.length < f.data.length, body = useDeflate ? packed : f.data, method = useDeflate ? 8 : 0;
    const lh = new Uint8Array(30 + name.length), dv = new DataView(lh.buffer);
    dv.setUint32(0, 0x04034b50, true); dv.setUint16(4, 20, true); dv.setUint16(6, 0x0800, true); dv.setUint16(8, method, true); dv.setUint32(14, crc, true);
    dv.setUint32(18, body.length, true); dv.setUint32(22, f.data.length, true); dv.setUint16(26, name.length, true); lh.set(name, 30);
    const ch = new Uint8Array(46 + name.length), cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true); cv.setUint16(8, 0x0800, true); cv.setUint16(10, method, true); cv.setUint32(16, crc, true);
    cv.setUint32(20, body.length, true); cv.setUint32(24, f.data.length, true); cv.setUint16(28, name.length, true); cv.setUint32(42, offset, true); ch.set(name, 46);
    parts.push(lh, body); central.push(ch); offset += lh.length + body.length;
  }
  const cdSize = central.reduce((a, c) => a + c.length, 0), end = new Uint8Array(22), ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true); ev.setUint32(12, cdSize, true); ev.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end], { type: "application/zip" });
}

// ---------- app ----------
const state = { edition: "potato", knob: "square", radius: 4, labels: 52 };
const base = {};          // base[edition][file] = ImageData
let template = "";

function loadImage(url) { return new Promise((ok, err) => { const i = new Image(); i.onload = () => ok(i); i.onerror = err; i.src = url; }); }
async function loadBase() {
  template = await (await fetch("assets/base/colors.template.yaml")).text();
  for (const ed of Object.keys(EDITIONS)) {
    base[ed] = {};
    for (const f of EDITIONS[ed].files) {
      const img = await loadImage(`assets/base/${ed}/${f}.png`), c = document.createElement("canvas");
      c.width = img.width; c.height = img.height; const x = c.getContext("2d"); x.drawImage(img, 0, 0);
      base[ed][f] = x.getImageData(0, 0, img.width, img.height);
    }
  }
}
function render(edition, file, eng) {
  const src = base[edition][file], c = document.createElement("canvas"); c.width = src.width; c.height = src.height;
  const x = c.getContext("2d"); x.putImageData(eng.recolor(src), 0, 0);
  if (file === "bg") drawKnobs(x, edition, state, eng);
  return c;
}
// ---------- "use my Voicemeeter": recolour a screenshot the user pastes / drops ----------
let custom = null;   // { data: ImageData, fromDefault: bool }
function detectDefault(img) {     // Voicemeeter's default look is slate blue (~#2c3d4d), Catppuccin is violet-grey (~#1e1e2e)
  let slate = 0, cat = 0; const d = img.data;
  for (let i = 0; i < d.length; i += 4 * 37) {
    const [h, s, v] = rgb2hsv(d[i], d[i + 1], d[i + 2]);
    if (h >= 195 && h <= 225 && s > 0.25 && s < 0.6 && v > 0.15 && v < 0.45) slate++;
    if (h >= 225 && h <= 255 && s > 0.2 && s < 0.45 && v > 0.1 && v < 0.3) cat++;
  }
  return slate > cat;
}
async function useScreenshot(blob) {
  if (!blob || !blob.type.startsWith("image/")) return;
  const img = await loadImage(URL.createObjectURL(blob)), c = document.createElement("canvas");
  c.width = img.width; c.height = img.height; const x = c.getContext("2d"); x.drawImage(img, 0, 0);
  const data = x.getImageData(0, 0, img.width, img.height);
  custom = lastShot = { data, fromDefault: detectDefault(data) };
  showShotMode();
}
let lastShot = null;   // the last Voicemeeter image (the sample or your own), so you can always switch back to it
function showShotMode() {
  document.getElementById("mode").textContent = `Previewing your Voicemeeter (${custom.fromDefault ? "default look" : "Catppuccin look"} detected)`;
  const b = document.getElementById("sheetBtn"); b.hidden = false; b.textContent = "Show theme sheet"; refresh();
}
function initScreenshotInput() {
  document.addEventListener("paste", e => { const it = [...(e.clipboardData?.items || [])].find(i => i.type.startsWith("image/")); if (it) useScreenshot(it.getAsFile()); });
  const stage = document.getElementById("stage");
  stage.addEventListener("dragover", e => { e.preventDefault(); stage.classList.add("drop"); });
  stage.addEventListener("dragleave", () => stage.classList.remove("drop"));
  stage.addEventListener("drop", e => { e.preventDefault(); stage.classList.remove("drop"); useScreenshot(e.dataTransfer.files[0]); });
  document.getElementById("file").addEventListener("change", e => useScreenshot(e.target.files[0]));
  document.getElementById("sheetBtn").addEventListener("click", () => {   // toggles between the theme sheet and your Voicemeeter
    if (custom) {
      custom = null; document.getElementById("sheetBtn").textContent = "Show my Voicemeeter";
      document.getElementById("mode").textContent = "Previewing the theme sheet"; refresh();
    } else if (lastShot) { custom = lastShot; showShotMode(); }
  });
}

let pending = 0;
function refresh() {
  cancelAnimationFrame(pending);
  pending = requestAnimationFrame(() => {
    const canvas = document.getElementById("preview");
    if (custom) {
      const eng = new Engine(state); eng.fromDefault = custom.fromDefault;
      canvas.width = custom.data.width; canvas.height = custom.data.height; canvas.getContext("2d").putImageData(eng.recolor(custom.data), 0, 0);
      return;
    }
    const eng = new Engine(state), out = render(state.edition, "bg", eng);
    canvas.width = out.width; canvas.height = out.height; canvas.getContext("2d").drawImage(out, 0, 0);
    document.querySelectorAll("[data-swatch]").forEach(el => el.style.background = state[el.dataset.swatch]);
  });
}
function applyPreset(key) {
  const p = PRESETS[key]; SLOTS.forEach((s, i) => state[s.key] = p[i + 1]); state.knob = p[10]; state.radius = p[11];
  syncInputs(); refresh();
}
function syncInputs() {
  SLOTS.forEach(s => { const el = document.getElementById("c_" + s.key); if (el) el.value = state[s.key]; });
  document.querySelectorAll('input[name="knob"]').forEach(r => r.checked = r.value === state.knob);
  document.getElementById("radius").value = state.radius; document.getElementById("labels").value = state.labels;
  document.getElementById("radiusRow").style.opacity = state.knob === "square" ? 1 : .35;
}
function randomTheme() {
  const hue = Math.random() * 360, hsl = (h, s, l) => { const c = document.createElement("canvas").getContext("2d"); c.fillStyle = `hsl(${h},${s}%,${l}%)`; return c.fillStyle; };
  const dark = Math.random() < .5 ? 0 : 6;
  Object.assign(state, {
    bg: hsl(hue, 20, 3 + dark), panel: hsl(hue, 18, 15 + dark), text: hsl(hue, 25, 92),
    primary: hsl(hue, 95, 58), secondary: hsl((hue + 330) % 360, 90, 65), peach: hsl((hue + 30) % 360, 95, 60),
    yellow: hsl((hue + 180) % 360, 70, 75), green: hsl(hue, 90, 55), teal: hsl((hue + 200) % 360, 80, 45),
    knob: ["square", "square", "round"][Math.floor(Math.random() * 3)], radius: [0, 4, 8, 12][Math.floor(Math.random() * 4)],
  });
  syncInputs(); refresh();
}
const INSTALLER_FILES = ["Install.bat", "VoicemeeterThemes.ps1", "vendor/vmchroma/addimport32.exe", "vendor/vmchroma/addimport64.exe",
  "vendor/vmchroma/vmchroma32.dll", "vendor/vmchroma/vmchroma64.dll", "vendor/vmchroma/vmchroma.yaml", "vendor/vmchroma/LICENSE.txt", "vendor/vmchroma/SOURCE.txt"];
async function exportTheme() {
  const btn = document.getElementById("export"), name = (document.getElementById("name").value || "my_theme").toLowerCase().replace(/[^a-z0-9_]+/g, "_").replace(/^_+|_+$/g, "") || "my_theme";
  btn.disabled = true; btn.textContent = "Building...";
  await new Promise(r => setTimeout(r, 30));
  const eng = new Engine(state), enc = new TextEncoder(), root = "", files = [];
  // one-click installer + the bundled VoiceMeeter Chroma mod (same package as VoiceMeeter Themes)
  for (const f of INSTALLER_FILES) {
    const data = new Uint8Array(await (await fetch(`assets/installer/${f}`)).arrayBuffer());
    const dest = f === "Install.bat" ? "Install.bat" : f === "VoicemeeterThemes.ps1" ? "installer/VoicemeeterThemes.ps1" : f;
    files.push({ name: root + dest, data });
  }
  files.push({ name: `${root}themes/${name}/colors.yaml`, data: enc.encode(buildYaml(template, state, eng)) });
  for (const ed of Object.keys(EDITIONS)) for (const f of EDITIONS[ed].files) {
    const c = render(ed, f, eng); files.push({ name: `${root}themes/${name}/${ed}/${f}.bmp`, data: toBmp(c.getContext("2d").getImageData(0, 0, c.width, c.height)) });
  }
  // thumbnail for the installer window
  const pc = document.getElementById("preview"), tc = document.createElement("canvas"); tc.width = 300; tc.height = Math.round(pc.height * 300 / pc.width);
  tc.getContext("2d").drawImage(pc, 0, 0, tc.width, tc.height);
  const thumb = await new Promise(r => tc.toBlob(r, "image/jpeg", 0.88));
  files.push({ name: `${root}installer/thumbs/${name}.jpg`, data: new Uint8Array(await thumb.arrayBuffer()) });
  files.push({ name: `${root}HOW_TO_INSTALL.txt`, data: enc.encode(
`1. Extract this zip (right-click > Extract All).
2. Double-click Install.bat and click Yes.
3. Your theme "${name}" is already selected. Press Apply. Done!

Everything is included (the VoiceMeeter Chroma mod too). Your original Voicemeeter files are never changed,
and "Uninstall" puts everything back.

Made with VoiceMeeter Customizer by br4a - https://github.com/br4a
`) });
  const a = document.createElement("a"); a.href = URL.createObjectURL(await makeZip(files)); a.download = `${name}.zip`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  btn.disabled = false; btn.textContent = "Download theme";
}

function buildUI() {
  const base = document.getElementById("baseColors"), acc = document.getElementById("accentColors");
  for (const s of SLOTS) {
    const row = document.createElement("label"); row.className = "slot"; row.title = s.hint || "";
    row.innerHTML = `<input type="color" id="c_${s.key}"><span><b>${s.label}</b>${s.hint ? `<small>${s.hint}</small>` : ""}</span>`;
    row.querySelector("input").addEventListener("input", e => { state[s.key] = e.target.value; refresh(); });
    (s.group === "base" ? base : acc).appendChild(row);
  }
  const sel = document.getElementById("preset");
  for (const [k, p] of Object.entries(PRESETS)) sel.add(new Option(p[0], k));
  sel.addEventListener("change", () => applyPreset(sel.value));
  document.querySelectorAll('input[name="knob"]').forEach(r => r.addEventListener("change", () => { state.knob = r.value; syncInputs(); refresh(); }));
  document.getElementById("radius").addEventListener("input", e => { state.radius = +e.target.value; refresh(); });
  document.getElementById("labels").addEventListener("input", e => { state.labels = +e.target.value; refresh(); });
  document.querySelectorAll("[data-edition]").forEach(b => b.addEventListener("click", () => {
    state.edition = b.dataset.edition; document.querySelectorAll("[data-edition]").forEach(x => x.classList.toggle("on", x === b)); refresh();
  }));
  document.getElementById("random").addEventListener("click", randomTheme);
  document.getElementById("export").addEventListener("click", exportTheme);
}

(async () => {
  buildUI();
  try { await loadBase(); } catch (e) {
    document.getElementById("stage").innerHTML = `<p class="err">Could not load the base images. Open this page from a web server (GitHub Pages or <code>python -m http.server</code>), not as a local file.</p>`;
    return;
  }
  document.getElementById("loading").remove();
  initScreenshotInput();
  applyPreset("inferno");
  // default preview: a real Voicemeeter screenshot (falls back to the theme sheet if missing)
  try { const r = await fetch("assets/sample_voicemeeter.png"); if (r.ok) await useScreenshot(await r.blob()); } catch (e) {}
  window.studio = { state, randomTheme, syncInputs, refresh, showSheet: () => { if (custom) document.getElementById("sheetBtn").click(); } };
  if (new URLSearchParams(location.search).has("demo")) {
    await new Promise(ok => { const s = document.createElement("script"); s.src = "demo.js"; s.onload = ok; document.body.appendChild(s); });
    await window.runDemo();
  }
})();
