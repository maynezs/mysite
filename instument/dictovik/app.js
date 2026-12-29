/* Диктовик v2.2 — умный диктофон писателя. PWA, офлайн, TinyASR (WASM) на устройстве.
   Основано на dkaraush/tinyasr (GPL-3.0+).
   История — localStorage; модель/движок — IndexedDB (работает и по http(s), и с file://).
   Ключи хранилища chernovik.* сохранены — данные прежних версий не теряются. */
"use strict";

/* ---------- служебное ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const IS_FILE = location.protocol === "file:";
let toastTimer = null;
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 4200);
}
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast("localStorage переполнен — удалите старые записи из истории"); return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
function uid() { return (self.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
function plural(n, one, few, many) { const a = Math.abs(n) % 100, b = a % 10; if (a > 10 && a < 20) return many; if (b > 1 && b < 5) return few; if (b === 1) return one; return many; }
function fmtDur(sec) { sec = Math.max(0, Math.round(sec || 0)); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); }
function fmtDate(ts) { return new Date(ts).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
function countWords(t) { t = (t || "").trim(); return t ? t.split(/\s+/).length : 0; }
const LANGNAMES = { ru: "Русский", uk: "Українська", en: "English" };

/* ---------- настройки и данные ---------- */
const DEF = {
  modelBase: "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/",
  wasmBase: "https://dkaraush.github.io/tinyasr/web/",
  lang: "ru", finalPass: true, typography: true, keepScreen: true, append: false, theme: "auto"
};
const PRESETS = {
  hf: DEF.modelBase,
  gh: "https://raw.githubusercontent.com/dkaraush/tinyasr/main/models/",
  local: "./models/"
};
let settings = Object.assign({}, DEF, LS.get("chernovik.settings", {}));
let records = LS.get("chernovik.records", []);
let assets = LS.get("chernovik.assets", null);
let current = null;
function saveSettings() { LS.set("chernovik.settings", settings); }
function saveRecords() { LS.set("chernovik.records", records); updateStorageInfo(); }

/* ---------- тема ---------- */
const darkMQ = matchMedia("(prefers-color-scheme: dark)");
function applyTheme() {
  const t = settings.theme || "auto";
  if (t === "auto") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = t;
  $("iconAuto").hidden = t !== "auto";
  $("iconSun").hidden = t !== "light";
  $("iconMoon").hidden = t !== "dark";
  $("themeBtn").title = t === "auto" ? "Тема: как в системе" : t === "light" ? "Тема: светлая" : "Тема: тёмная";
  const dark = t === "dark" || (t === "auto" && darkMQ.matches);
  $("metaTheme").content = dark ? "#0b0f17" : "#f4f6fb";
  $("themeSel").value = t;
}
if (darkMQ.addEventListener) darkMQ.addEventListener("change", applyTheme);
else if (darkMQ.addListener) darkMQ.addListener(applyTheme);

/* ---------- хранилище больших файлов: IndexedDB (работает и с file://) ---------- */
let dbP = null;
const memAssets = new Map();
function idb() {
  if (dbP) return dbP;
  dbP = new Promise((res, rej) => {
    let rq;
    try { rq = indexedDB.open("chernovik", 1); } catch (e) { rej(e); return; }
    rq.onupgradeneeded = () => { rq.result.createObjectStore("assets"); };
    rq.onsuccess = () => res(rq.result);
    rq.onerror = () => rej(rq.error || new Error("IndexedDB недоступна"));
    rq.onblocked = () => rej(new Error("IndexedDB заблокирована"));
  });
  return dbP;
}
async function assetPut(name, buf) {
  try {
    const db = await idb();
    await new Promise((res, rej) => {
      const tx = db.transaction("assets", "readwrite");
      tx.objectStore("assets").put(buf, name);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
      tx.onabort = () => rej(tx.error || new Error("запись прервана"));
    });
  } catch (e) { memAssets.set(name, buf); }
}
async function assetGet(name) {
  try {
    const db = await idb();
    const v = await new Promise((res, rej) => {
      const rq = db.transaction("assets").objectStore("assets").get(name);
      rq.onsuccess = () => res(rq.result);
      rq.onerror = () => rej(rq.error);
    });
    if (v) return v;
  } catch (e) {}
  return memAssets.get(name) || null;
}
async function assetDel(name) {
  memAssets.delete(name);
  try {
    const db = await idb();
    await new Promise((res, rej) => {
      const tx = db.transaction("assets", "readwrite");
      tx.objectStore("assets").delete(name);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
  } catch (e) {}
}
async function migrateOldCache() {
  if (!("caches" in window) || IS_FILE) return;
  try {
    const c = await caches.open("chernovik-assets-v1");
    const keys = await c.keys(); if (!keys.length) return;
    let moved = 0;
    for (const k of ["model", "vad", "para", "wasm", "wasm-mt"]) {
      const r = await c.match(new URL("__assets__/" + k, location.href).href);
      if (r && !(await assetGet(k))) { await assetPut(k, await r.arrayBuffer()); moved++; }
    }
    if (moved) { await caches.delete("chernovik-assets-v1"); toast("Модель перенесена в новое хранилище"); }
  } catch (e) {}
}

async function gunzip(buf) {
  const b = new Uint8Array(buf, 0, Math.min(2, buf.byteLength));
  if (b[0] !== 0x1f || b[1] !== 0x8b) return buf;
  if (typeof DecompressionStream !== "function") throw new Error("браузер не поддерживает распаковку gzip (нужен iOS 16.4+ или современный браузер)");
  return await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
}
async function fetchBuf(url, onp) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + " — HTTP " + r.status);
  const total = +r.headers.get("content-length") || 0;
  if (!r.body || !onp) return await r.arrayBuffer();
  const rd = r.body.getReader(), parts = []; let got = 0;
  for (;;) { const x = await rd.read(); if (x.done) break; parts.push(x.value); got += x.value.length; onp(got, total); }
  return await new Blob(parts).arrayBuffer();
}
async function fetchModelAny(url, onp) {
  try { return await fetchBuf(url, onp); }
  catch (e) { return await fetchBuf(url.endsWith(".gz") ? url.slice(0, -3) : url + ".gz", onp); }
}
async function pickWasm(base, name) {
  try {
    const b = await fetchBuf(base + name + "-relaxed.wasm");
    if (WebAssembly.validate(b)) return { buf: b, variant: name + "-relaxed.wasm" };
  } catch (e) {}
  return { buf: await fetchBuf(base + name + ".wasm"), variant: name + ".wasm" };
}
const coiThreads = () => (self.crossOriginIsolated && typeof SharedArrayBuffer === "function") ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;

/* ---------- комплект файлов ---------- */
function normBase(v) { v = (v || "").trim(); return v && !v.endsWith("/") ? v + "/" : v; }
const modelBase = () => normBase(settings.modelBase) || DEF.modelBase;
const wasmBase = () => normBase(settings.wasmBase) || DEF.wasmBase;
function requiredParts() {
  return [
    { key: "model", file: "en-ru-uk.tzf.gz", label: "модель распознавания, ≈33 МБ", url: modelBase() + "en-ru-uk.tzf.gz" },
    { key: "vad", file: "silero_vad.onnx.gz", label: "детектор речи, небольшой", url: modelBase() + "silero_vad.onnx.gz" },
    { key: "wasm", file: "tinyasr.wasm", label: "движок WASM, небольшой", url: wasmBase() + "tinyasr.wasm" }
  ];
}
function missingParts() { return requiredParts().filter(p => !(assets && assets[p.key])); }
function hasPartialAssets() { return !!(assets && (assets.model || assets.vad || assets.wasm || assets.para)); }

function ensureMissingCard() {
  if ($("missingCard")) return;
  const c = document.createElement("div");
  c.className = "card"; c.id = "missingCard"; c.hidden = true;
  $("banner").after(c);
}
function updateMissingUI() {
  ensureMissingCard();
  const card = $("missingCard");
  const miss = missingParts();
  const show = miss.length > 0 && hasPartialAssets();
  card.hidden = !show;
  if (show) {
    $("banner").hidden = true;
    card.innerHTML =
      "<h3>Не хватает файлов (" + miss.length + ")</h3>" +
      "<p>Комплект импортирован не полностью. Нажмите кнопку — недостающее скачается само (кроме модели файлы маленькие). Или скачайте их по ссылкам и добавьте через «Открыть файлы с устройства…» в настройках.</p>" +
      miss.map(p => '<div class="hint">✗ <b>' + esc(p.file) + "</b> — " + esc(p.label) + ' · <a href="' + esc(p.url) + '" target="_blank" rel="noopener">скачать</a></div>').join("") +
      '<div class="row" style="margin-top:10px"><button class="btn primary js-missing">Докачать недостающее</button><button class="btn" id="btnMissSettings">Открыть настройки</button></div>';
    card.querySelector(".js-missing").addEventListener("click", downloadMissing);
    card.querySelector("#btnMissSettings").addEventListener("click", () => switchView("set"));
  }
  const row = $("btnForget").parentElement;
  let b2 = $("btnMissingSettings");
  if (!b2) {
    b2 = document.createElement("button");
    b2.className = "btn primary js-missing"; b2.id = "btnMissingSettings";
    b2.textContent = "Докачать недостающее";
    b2.addEventListener("click", downloadMissing);
    row.appendChild(b2);
  }
  b2.hidden = miss.length === 0;
  let links = $("assetLinks");
  if (!links) {
    links = document.createElement("div");
    links.className = "hint"; links.id = "assetLinks";
    $("fileList").after(links);
  }
  links.innerHTML = "Прямые ссылки: " + requiredParts().map(p => '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.file) + "</a>").join(" · ") +
    ' · <a href="' + esc(modelBase() + "tinypar.tpar.gz") + '" target="_blank" rel="noopener">tinypar.tpar.gz</a> (абзацы, желательно)';
  for (const b of document.querySelectorAll(".js-missing")) b.disabled = missingBusy;
}

/* ---------- индикатор прогресса ---------- */
function setProgress(label, frac) {
  $("progressWrap").hidden = false;
  $("progressLabel").textContent = label + (frac != null ? " " + Math.round(frac * 100) + "%" : "");
  const f = $("progressFill");
  f.classList.toggle("indet", frac == null);
  f.style.width = (frac != null ? Math.round(frac * 100) : 35) + "%";
}
function hideProgress() { $("progressWrap").hidden = true; }
function setStatus(s) { $("status").textContent = s; }

/* ---------- воркер распознавания (Blob из встроенного исходника) ---------- */
let worker = null, engineReady = false, engineThreads = 1;
const waits = {};
function waitMsg(type, ms) {
  return new Promise((res, rej) => {
    const t = setTimeout(() => { delete waits[type]; rej(new Error("таймаут ожидания «" + type + "»")); }, ms || 180000);
    waits[type] = { res: v => { clearTimeout(t); res(v); }, rej: e => { clearTimeout(t); rej(e); } };
  });
}
function rejectWaits(err) { for (const k in waits) { waits[k].rej(err); delete waits[k]; } }
function makeWorker() {
  const src = document.getElementById("asr-worker-src").textContent;
  const url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
  const w = new Worker(url);
  const release = () => URL.revokeObjectURL(url);
  w.addEventListener("message", release, { once: true });
  w.addEventListener("error", release, { once: true });
  return w;
}

function onWorker(ev) {
  const m = ev.data;
  if (m.type === "error") {
    console.error("ASR:", m.text);
    rejectWaits(new Error(m.text));
    toast("Ошибка распознавания: " + m.text);
    if (recording) stopRec(false);
    passBusy = false; hideProgress(); $("edit").readOnly = false; updateRecBtn();
    return;
  }
  const w = waits[m.type]; if (w) { delete waits[m.type]; w.res(m); }
  if (m.type === "ready") engineThreads = m.threads;
  else if (m.type === "events") applyEvents(m.ev);
  else if (m.type === "progress") { if (m.id === passId) setProgress("Уточняю текст (полный контекст)…", m.done); }
  else if (m.type === "pass") { if (m.id === passId) passWords.push.apply(passWords, m.words); }
  else if (m.type === "passdone") {
    passBusy = false; hideProgress(); $("edit").readOnly = false; updateRecBtn();
    if (m.id === passId) finishPass();
  }
}

async function initEngine() {
  if (!assets || !assets.model || !assets.vad || !assets.wasm) { setEngineState("none"); return; }
  if (recording) await stopRec(true);
  setEngineState("loading");
  try {
    let [wasm, mt, vad, para, model] = await Promise.all(["wasm", "wasm-mt", "vad", "para", "model"].map(assetGet));
    if (!wasm || !vad || !model) throw new Error("в хранилище не хватает файлов — скачайте модель заново в настройках");
    const threads = coiThreads();
    if (threads > 1 && !mt && navigator.onLine) {
      try {
        const r = await pickWasm(settings.wasmBase, "tinyasr-mt");
        await assetPut("wasm-mt", r.buf); mt = r.buf;
        assets.mt = { variant: r.variant, bytes: r.buf.byteLength }; LS.set("chernovik.assets", assets);
      } catch (e) {}
    }
    if (worker) { worker.terminate(); worker = null; }
    engineReady = false;
    passBusy = false; passRec = null; hideProgress(); $("edit").readOnly = false;
    worker = makeWorker();
    worker.onmessage = onWorker;
    worker.onerror = e => { rejectWaits(new Error(e.message || "ошибка воркера")); setEngineState("error", e.message); };
    const msg = { type: "init", wasm: wasm, vad: vad, para: para || null, mt: (threads > 1 && mt) ? mt : null, threads: threads };
    const tr = [wasm, vad]; if (para) tr.push(para); if (msg.mt) tr.push(msg.mt);
    worker.postMessage(msg, tr);
    await waitMsg("ready");
    worker.postMessage({ type: "model", buf: model }, [model]);
    await waitMsg("loaded");
    engineReady = true;
    setEngineState("ready");
  } catch (e) { setEngineState("error", e.message); }
}

function setEngineState(st, msg) {
  const el = $("engineStatus");
  if (st === "ready") {
    el.textContent = "Движок готов · " + engineThreads + " " + plural(engineThreads, "поток", "потока", "потоков") +
      " · модель " + (assets.model.bytes / 1048576).toFixed(0) + " МБ · офлайн";
    $("banner").hidden = true;
  } else if (st === "loading") { el.textContent = "Загружаю модель в память…"; $("banner").hidden = true; }
  else if (st === "error") { el.textContent = "Ошибка: " + (msg || ""); $("banner").hidden = false; }
  else { el.textContent = "Модель не загружена"; $("banner").hidden = false; }
  updateRecBtn(); updateAssetInfo();
}
function updateRecBtn() { $("recBtn").disabled = !engineReady || passBusy; }

/* ---------- текст: слова -> абзацы ---------- */
function wordsHTML(ws) {
  let out = "", brk = true;
  for (const w of ws) {
    if (w.text === "\n" || w.text === "\n\n") { out += "\n\n"; brk = true; continue; }
    out += (!brk && !w.join ? " " : "") + esc(w.text); brk = false;
  }
  return out;
}
function wordsToText(paras) {
  let t = paras.filter(p => p.length).map(ws => {
    let out = "", brk = true;
    for (const w of ws) {
      if (w.text === "\n" || w.text === "\n\n") { out += "\n\n"; brk = true; continue; }
      out += (!brk && !w.join ? " " : "") + w.text; brk = false;
    }
    return out;
  }).join("\n\n");
  t = t.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  return settings.typography ? typography(t) : t;
}
function typography(t) {
  return t
    .replace(/[ \t]+-[ \t]+/g, " — ")
    .replace(/^- /gm, "— ")
    .replace(/\.{3}/g, "…")
    .replace(/[ \t]+([,.;:!?…])/g, "$1")
    .replace(/([,;:!?])(?=[A-Za-zА-Яа-яЁё])/g, "$1 ")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/ *\n */g, "\n");
}

/* ---------- живой текст ---------- */
let liveParas = [[]], openW = [], tail = [], follow = true;
const EMPTY_HTML = '<div class="empty"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg><span>Нажмите «Диктовать» и расскажите свою историю.<br>Знаки препинания, заглавные буквы и абзацы появятся сами.</span></div>';
function applyEvents(ev) {
  for (const e of ev) {
    if (e.type === "commit") { liveParas[liveParas.length - 1].push.apply(liveParas[liveParas.length - 1], e.words); openW = []; tail = []; }
    else if (e.type === "replace") { liveParas[liveParas.length - 1] = e.words.slice(); openW = []; tail = []; }
    else if (e.type === "partial") { openW = e.open || []; tail = e.tail || []; }
  }
  renderLive();
}
function renderLive() {
  const live = $("live");
  const frozen = liveParas.filter(p => p.length).map(wordsHTML).join("\n\n");
  if (!frozen && !openW.length && !tail.length) {
    live.innerHTML = recording ? "" : EMPTY_HTML;
    return;
  }
  const open = openW.length ? ((frozen && !openW[0].join) ? " " : "") + wordsHTML(openW) : "";
  const tl = tail.length ? (((frozen || open) && !tail[0].join) ? " " : "") + wordsHTML(tail) : "";
  live.innerHTML = frozen + open + '<span class="tail">' + tl + "</span>";
  if (follow) live.scrollTop = live.scrollHeight;
}
function showLiveMode(on) {
  $("live").hidden = !on;
  $("edit").hidden = on;
  $("meta").hidden = on;
  $("actions").hidden = on;
  if (on) renderLive();
}

/* ---------- визуализатор голоса ---------- */
const WAVE_N = 110;
let waveBuf = new Float32Array(WAVE_N), wavePos = 0, waveRAF = 0;
function pushWave(v) { waveBuf[wavePos] = v; wavePos = (wavePos + 1) % WAVE_N; }
function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
function drawWave() {
  const c = $("wave");
  if (!c || c.hidden) { waveRAF = 0; return; }
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = c.clientWidth || 300, h = c.clientHeight || 46;
  if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
  const g = c.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  const grad = g.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, cssVar("--accent") || "#6366f1");
  grad.addColorStop(1, cssVar("--accent2") || "#8b5cf6");
  g.fillStyle = grad;
  const bw = w / WAVE_N;
  for (let i = 0; i < WAVE_N; i++) {
    const v = waveBuf[(wavePos + i) % WAVE_N];
    const bh = Math.max(2, Math.min(h - 2, v * (h - 2) * 2.2));
    const x = i * bw, y = (h - bh) / 2, bwi = Math.max(1.5, bw - 2);
    if (g.roundRect) { g.beginPath(); g.roundRect(x, y, bwi, bh, 2); g.fill(); }
    else g.fillRect(x, y, bwi, bh);
  }
  waveRAF = requestAnimationFrame(drawWave);
}
function startWave() { waveBuf.fill(0); wavePos = 0; $("wave").hidden = false; if (!waveRAF) waveRAF = requestAnimationFrame(drawWave); }
function stopWave() { if (waveRAF) cancelAnimationFrame(waveRAF); waveRAF = 0; $("wave").hidden = true; }

/* ---------- запись ---------- */
let recording = null, sessionChunks = [], sessionRecId = null, recStart = 0, timerInt = null, wakeLock = null;

async function openMic(raw, onChunk) {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: raw ? { echoCancellation: false, noiseSuppression: false, autoGainControl: false } : true
  });
  const ctx = new AudioContext();
  const proc = `class P extends AudioWorkletProcessor{constructor(){super();this.r=sampleRate/16000;this.t=0;this.p=0;this.q=0;this.o=[]}
process(i){const c=i[0][0];if(!c)return true;const r=this.r,n=c.length,x=new Float32Array(n);
for(let j=0;j<n;j++){const a=j>0?c[j-1]:this.p,b=c[j],d=j+1<n?c[j+1]:c[j];x[j]=r>=2?(a+b+d)/3:b}
let t=this.t;while(t<n-1){const k=Math.floor(t),f=t-k,a=k<0?this.q:x[k];this.o.push(a+(x[k+1]-a)*f);t+=r}
this.t=t-n;this.p=c[n-1];this.q=x[n-1];
if(this.o.length>=640){const o=Float32Array.from(this.o);this.o=[];this.port.postMessage(o,[o.buffer])}return true}}
registerProcessor("p",P)`;
  await ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([proc], { type: "text/javascript" })));
  const src = ctx.createMediaStreamSource(stream), node = new AudioWorkletNode(ctx, "p");
  node.port.onmessage = ev => onChunk(ev.data);
  src.connect(node);
  if (ctx.state === "suspended") await ctx.resume();
  return { stream: stream, ctx: ctx };
}
function closeMic(m) { try { m.stream.getTracks().forEach(t => t.stop()); } catch (e) {} try { m.ctx.close().catch(() => {}); } catch (e) {} }
async function lockScreen() { if (!settings.keepScreen || !("wakeLock" in navigator)) return; try { wakeLock = await navigator.wakeLock.request("screen"); } catch (e) {} }
function releaseWake() { try { if (wakeLock) wakeLock.release(); } catch (e) {} wakeLock = null; }
function setRecUI(on) {
  const b = $("recBtn");
  b.classList.toggle("on", on);
  b.textContent = on ? "■ Остановить" : "● Диктовать";
  $("timer").hidden = !on; $("langSel").disabled = on;
  if (on) startWave(); else stopWave();
}

async function startRec() {
  if (recording) { stopRec(true); return; }
  if (!engineReady) { toast("Сначала загрузите модель распознавания"); switchView("set"); return; }
  if (passBusy) { toast("Подождите: уточняется предыдущий текст"); return; }
  sessionChunks = []; sessionRecId = null;
  liveParas = [[]]; openW = []; tail = []; follow = true;
  showLiveMode(true); switchView("rec");
  let peak = 0, heard = 0, raw = true, warned = false;
  const onChunk = x => {
    if (!recording) return;
    let mx = 0; for (let i = 0; i < x.length; i++) { const a = Math.abs(x[i]); if (a > mx) mx = a; }
    if (mx > peak) peak = mx;
    heard += x.length;
    if (heard >= 32000 && peak < 0.001) {
      const rec = recording;
      if (raw) {
        raw = false; heard = 0; peak = 0; closeMic(rec);
        openMic(false, onChunk).then(m2 => { if (recording === rec) recording = m2; else closeMic(m2); })
          .catch(e => setStatus("Микрофон: " + e.message));
      } else if (!warned) { warned = true; setStatus("От микрофона нет звука — проверьте, не выключен ли он и тот ли вход выбран"); }
    }
    sessionChunks.push(x.slice());
    pushWave(mx);
    worker.postMessage({ type: "audio", x: x }, [x.buffer]);
  };
  try {
    setStatus("Запрашиваю доступ к микрофону…");
    const mic = await openMic(true, onChunk);
    worker.postMessage({ type: "start", lang: settings.lang });
    recording = mic; recording.lang = settings.lang;
    recStart = Date.now();
    $("timer").textContent = "0:00";
    timerInt = setInterval(() => { $("timer").textContent = fmtDur((Date.now() - recStart) / 1000); }, 500);
    setRecUI(true);
    setStatus("Слушаю… Говорите естественно, как рассказываете историю.");
    lockScreen();
  } catch (e) {
    setRecUI(false); setStatus("");
    toast("Микрофон: " + e.message + (IS_FILE ? " — если доступ не запрашивается, откройте приложение через локальный сервер (см. подсказку выше)" : ""));
    if (current) fillEditor(current); else showLiveMode(true);
  }
}

async function stopRec(useWorker) {
  if (!recording) return;
  const mic = recording; recording = null;
  closeMic(mic);
  clearInterval(timerInt); timerInt = null;
  releaseWake(); setRecUI(false);
  setStatus("Обрабатываю…");
  try { if (useWorker) { worker.postMessage({ type: "stop" }); await waitMsg("stopped", 60000); } } catch (e) {}
  const dur = sessionChunks.reduce((a, c) => a + c.length, 0) / 16000;
  const text = wordsToText(liveParas);
  if (!text) {
    setStatus("Речь не распознана");
    if (current) fillEditor(current); else showLiveMode(true);
    return;
  }
  let rec;
  if (settings.append && current && records.includes(current)) {
    current.text = (current.text ? current.text + "\n\n" : "") + text;
    current.dur = (current.dur || 0) + dur;
    current.ts = Date.now();
    rec = current;
  } else {
    rec = { id: uid(), ts: Date.now(), dur: dur, lang: mic.lang || settings.lang, text: text };
    records.unshift(rec);
  }
  current = rec; sessionRecId = rec.id;
  saveRecords(); renderHistory();
  fillEditor(rec);
  setStatus("Готово · " + countWords(rec.text) + " " + plural(countWords(rec.text), "слово", "слова", "слов"));
  if (useWorker && settings.finalPass && sessionChunks.length >= 16000) startPass(rec);
}

/* ---------- второй проход ---------- */
let passId = 0, passWords = [], passBusy = false, passRec = null;
function startPass(rec) {
  passId++; passWords = []; passBusy = true; passRec = rec;
  updateRecBtn(); $("edit").readOnly = true;
  const n = sessionChunks.reduce((a, c) => a + c.length, 0);
  const x = new Float32Array(n); let k = 0;
  for (const c of sessionChunks) { x.set(c, k); k += c.length; }
  setProgress("Уточняю текст (полный контекст)…", 0);
  worker.postMessage({ type: "redecode", id: passId, x: x, lang: rec.lang || settings.lang }, [x.buffer]);
}
function finishPass() {
  const t = wordsToText([passWords]);
  if (passRec && t && records.includes(passRec)) {
    passRec.text = t;
    saveRecords(); renderHistory();
    if (current === passRec) { $("edit").value = t; updateMeta(passRec); }
    setStatus("Текст уточнён · " + countWords(t) + " " + plural(countWords(t), "слово", "слова", "слов"));
  }
  passRec = null; passWords = [];
}

/* ---------- редактор и действия ---------- */
let editTimer = null;
function fillEditor(rec) {
  showLiveMode(false);
  $("edit").value = rec.text;
  updateMeta(rec);
  $("btnWav").hidden = !(sessionRecId === rec.id && sessionChunks.length);
  $("btnShare").hidden = !navigator.share;
}
function updateMeta(rec) {
  const w = countWords(rec.text);
  $("meta").textContent = fmtDate(rec.ts) + " · " + fmtDur(rec.dur) + " · " + w + " " + plural(w, "слово", "слова", "слов") +
    " · " + rec.text.length + " знаков · " + (LANGNAMES[rec.lang] || rec.lang || "");
}
function openRecord(rec) { current = rec; switchView("rec"); fillEditor(rec); setStatus(""); }
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); toast("Скопировано в буфер обмена"); }
  catch (e) {
    const ta = document.createElement("textarea");
    ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.focus(); ta.select();
    try { document.execCommand("copy"); toast("Скопировано"); }
    catch (e2) { toast("Не удалось скопировать — выделите текст вручную"); }
    ta.remove();
  }
}
function download(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function fileStamp(rec, ext) { return "diktovik-" + new Date(rec.ts).toISOString().slice(0, 16).replace(/[T:]/g, "-") + "." + ext; }
function wav(chunks) {
  const n = chunks.reduce((a, c) => a + c.length, 0), b = new DataView(new ArrayBuffer(44 + 2 * n));
  const s = (o, t) => { for (let i = 0; i < t.length; i++) b.setUint8(o + i, t.charCodeAt(i)); };
  s(0, "RIFF"); b.setUint32(4, 36 + 2 * n, true); s(8, "WAVEfmt "); b.setUint32(16, 16, true);
  b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 16000, true); b.setUint32(28, 32000, true);
  b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, "data"); b.setUint32(40, 2 * n, true);
  let o = 44;
  for (const c of chunks) for (let i = 0; i < c.length; i++) { b.setInt16(o, Math.max(-1, Math.min(1, c[i])) * 32767, true); o += 2; }
  return new Blob([b], { type: "audio/wav" });
}

/* ---------- история ---------- */
function renderHistory() {
  const q = $("search").value.trim().toLowerCase();
  const list = records.filter(r => !q || (r.text || "").toLowerCase().includes(q));
  $("histList").innerHTML = list.length ? list.map(r => {
    const title = ((r.text || "").trim().split(/\s+/).slice(0, 10).join(" ") || "Пустая запись").slice(0, 90);
    const w = countWords(r.text);
    return '<div class="hitem" data-id="' + esc(r.id) + '"><div class="htitle">' + esc(title) + "</div>" +
      '<div class="hmeta"><span class="chip">' + fmtDate(r.ts) + '</span><span class="chip">' + fmtDur(r.dur) +
      '</span><span class="chip">' + w + " " + plural(w, "слово", "слова", "слов") + "</span></div>" +
      '<button class="hdel" data-del="' + esc(r.id) + '" title="Удалить">✕</button></div>';
  }).join("") : '<div class="empty">Пока пусто. Надиктуйте первую историю — она появится здесь.</div>';
}
async function updateStorageInfo() {
  const kb = Math.round(JSON.stringify(records).length * 2 / 1024);
  let s = "История: " + records.length + " " + plural(records.length, "запись", "записи", "записей") + " · ~" + kb + " КБ в localStorage";
  try {
    const e = await navigator.storage.estimate();
    if (e && e.usage) s += " · всего на устройстве " + (e.usage / 1048576).toFixed(0) + " МБ (включая модель)";
  } catch (e2) {}
  $("storageInfo").textContent = s;
}

/* ---------- загрузка модели ---------- */
async function grabFrom(base, file, key, label) {
  const raw = await fetchModelAny(base + file, (got, total) =>
    setProgress("Скачиваю " + label + "… " + (got / 1e6).toFixed(1) + (total ? " / " + (total / 1e6).toFixed(1) : "") + " МБ", total ? got / total : null));
  setProgress("Распаковываю " + label + "…", null);
  const buf = await gunzip(raw);
  await assetPut(key, buf);
  return { name: file, bytes: buf.byteLength, src: base };
}

async function downloadAssets() {
  const btn = $("btnDownload"); btn.disabled = true; missingBusy = true; updateMissingUI();
  try {
    const base = modelBase(), wb = wasmBase();
    settings.modelBase = base; settings.wasmBase = wb; saveSettings();
    const meta = { ts: Date.now() };
    meta.model = await grabFrom(base, "en-ru-uk.tzf.gz", "model", "модель en-ru-uk");
    meta.vad = await grabFrom(base, "silero_vad.onnx.gz", "vad", "Silero VAD");
    try { meta.para = await grabFrom(base, "tinypar.tpar.gz", "para", "модель абзацев"); } catch (e) { meta.para = null; }
    setProgress("Скачиваю движок WASM…", null);
    const w = await pickWasm(wb, "tinyasr");
    await assetPut("wasm", w.buf);
    meta.wasm = { variant: w.variant, bytes: w.buf.byteLength, src: wb };
    if (coiThreads() > 1) {
      try { const mt = await pickWasm(wb, "tinyasr-mt"); await assetPut("wasm-mt", mt.buf); meta.mt = { variant: mt.variant, bytes: mt.buf.byteLength }; }
      catch (e) { meta.mt = null; }
    }
    assets = meta; LS.set("chernovik.assets", meta);
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
    hideProgress();
    await initEngine();
    if (engineReady) { toast("Всё готово — можно диктовать офлайн"); switchView("rec"); }
  } catch (e) { hideProgress(); toast("Не удалось скачать: " + e.message); }
  btn.disabled = false; missingBusy = false; updateAssetInfo();
}

/* докачка только недостающих файлов */
let missingBusy = false;
async function downloadMissing() {
  const miss = missingParts();
  if (!miss.length || missingBusy) return;
  missingBusy = true; updateMissingUI();
  try {
    const base = modelBase(), wb = wasmBase();
    const meta = assets || { ts: Date.now() };
    for (const p of miss) {
      if (p.key === "wasm") {
        setProgress("Скачиваю движок WASM…", null);
        const w = await pickWasm(wb, "tinyasr");
        await assetPut("wasm", w.buf);
        meta.wasm = { variant: w.variant, bytes: w.buf.byteLength, src: wb };
      } else {
        meta[p.key] = await grabFrom(base, p.file, p.key, p.label);
      }
    }
    if (!meta.para) { try { meta.para = await grabFrom(base, "tinypar.tpar.gz", "para", "модель абзацев"); } catch (e) { meta.para = null; } }
    if (coiThreads() > 1 && !meta.mt) {
      try { const mt = await pickWasm(wb, "tinyasr-mt"); await assetPut("wasm-mt", mt.buf); meta.mt = { variant: mt.variant, bytes: mt.buf.byteLength }; } catch (e) {}
    }
    assets = meta; LS.set("chernovik.assets", meta);
    hideProgress();
    await initEngine();
    if (engineReady) { toast("Всё готово — можно диктовать"); switchView("rec"); }
  } catch (e) { hideProgress(); toast("Не удалось докачать: " + e.message); }
  missingBusy = false; updateAssetInfo();
}

async function importFiles(list) {
  const files = Array.from(list); if (!files.length) return;
  const meta = assets || { ts: Date.now() };
  const wasms = [], got = [];
  try {
    for (const f of files) {
      let n = f.name.toLowerCase();
      let buf = await f.arrayBuffer();
      if (n.endsWith(".wasm") || n.endsWith(".wasm.gz")) {
        if (n.endsWith(".gz")) { buf = await gunzip(buf); n = n.slice(0, -3); }
        if (!WebAssembly.validate(buf)) { toast("Файл " + f.name + " не похож на WASM-модуль — пропущен"); continue; }
        wasms.push({ n: n, buf: buf }); continue;
      }
      setProgress("Распаковываю " + f.name + "…", null);
      const raw = await gunzip(buf);
      if (n.includes("silero")) {
        if (raw.byteLength < 100000) { toast(f.name + " подозрительно мал — возможно, скачалась страница, а не файл"); continue; }
        await assetPut("vad", raw); meta.vad = { name: f.name, bytes: raw.byteLength, src: "файл" }; got.push("VAD");
      } else if (n.includes("tinypar")) {
        await assetPut("para", raw); meta.para = { name: f.name, bytes: raw.byteLength, src: "файл" }; got.push("абзацы");
      } else if (n.includes(".tzf")) {
        if (raw.byteLength < 5000000) { toast(f.name + " подозрительно мал — возможно, скачалась страница, а не файл"); continue; }
        await assetPut("model", raw); meta.model = { name: f.name, bytes: raw.byteLength, src: "файл" }; got.push("модель");
      } else toast("Пропускаю непонятный файл: " + f.name);
    }
    const take = async (kind, key) => {
      const cand = wasms.filter(w => kind === "mt" ? w.n.includes("-mt") : !w.n.includes("-mt"));
      const pick = cand.find(w => w.n.includes("relaxed")) || cand[0];
      if (pick) { await assetPut(key, pick.buf); return { variant: pick.n, bytes: pick.buf.byteLength, src: "файл" }; }
      return null;
    };
    const w = await take("st", "wasm"); if (w) { meta.wasm = w; got.push("WASM"); }
    const mt = await take("mt", "wasm-mt"); if (mt) meta.mt = mt;
    assets = meta; LS.set("chernovik.assets", meta);
    hideProgress();
    if (meta.model && meta.vad && meta.wasm) {
      toast("Импортировано: " + (got.join(", ") || "ничего"));
      await initEngine();
    } else {
      const miss = missingParts();
      toast("Импортировано: " + (got.join(", ") || "ничего") + ". Не хватает: " + miss.map(p => p.file).join(", "));
      switchView("rec");
    }
  } catch (e) { hideProgress(); toast("Ошибка импорта: " + e.message); }
  updateAssetInfo();
}

async function forgetAssets() {
  if (!confirm("Удалить модель и движок с устройства? Понадобится повторная загрузка.")) return;
  for (const k of ["model", "vad", "para", "wasm", "wasm-mt"]) await assetDel(k);
  assets = null; LS.del("chernovik.assets");
  if (worker) { worker.terminate(); worker = null; }
  engineReady = false;
  setEngineState("none"); toast("Модель удалена с устройства");
}

function updateAssetInfo() {
  const el = $("assetInfo");
  if (assets && assets.model) {
    const mb = x => (x.bytes / 1048576).toFixed(1) + " МБ";
    el.textContent = "Модель: " + assets.model.name + " · " + mb(assets.model) + " · " + fmtDate(assets.ts) +
      (assets.vad ? " · VAD ✓" : " · VAD ✗") + (assets.para ? " · абзацы ✓" : " · абзацы ✗") +
      (assets.wasm ? " · WASM ✓ (" + assets.wasm.variant + ")" : " · WASM ✗");
  } else el.textContent = "Не загружена.";
  $("fileList").textContent = modelBase() + "en-ru-uk.tzf.gz · " + modelBase() + "silero_vad.onnx.gz · " + modelBase() + "tinypar.tpar.gz";
  updateMissingUI();
}

/* ---------- виды ---------- */
function switchView(name) {
  for (const v of ["rec", "hist", "set"]) $("view-" + v).hidden = v !== name;
  for (const b of document.querySelectorAll(".tabs button")) b.classList.toggle("active", b.dataset.view === name);
  if (name === "hist") { renderHistory(); updateStorageInfo(); }
  if (name === "set") updateAssetInfo();
}

/* ---------- установка PWA ---------- */
let deferredPrompt = null;
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const standalone = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
function setupInstallUI() {
  if (standalone) { $("installState").textContent = "Приложение уже установлено ✓"; $("iosHelp").hidden = true; $("btnInstall").hidden = true; return; }
  if (IS_FILE) { $("installState").textContent = "Установка недоступна при открытии файла напрямую. Запустите локальный сервер (подсказка на вкладке «Запись») или разместите приложение на HTTPS-хостинге."; $("iosHelp").hidden = true; return; }
  if (isIOS) { $("installState").textContent = "iPhone / iPad:"; $("iosHelp").hidden = false; }
  else $("installState").textContent = "Chrome / Edge на ПК или Android: нажмите кнопку ниже или «Установить приложение» в меню браузера.";
}
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; if (!standalone && !IS_FILE) $("btnInstall").hidden = false; });
window.addEventListener("appinstalled", () => { toast("Приложение установлено"); deferredPrompt = null; $("btnInstall").hidden = true; });

/* ---------- привязка интерфейса ---------- */
function bindUI() {
  for (const b of document.querySelectorAll(".tabs button")) b.addEventListener("click", () => switchView(b.dataset.view));
  $("btnGoSetup").addEventListener("click", () => switchView("set"));
  $("recBtn").addEventListener("click", startRec);
  $("langSel").addEventListener("change", () => { settings.lang = $("langSel").value; saveSettings(); });
  $("live").addEventListener("scroll", () => { const o = $("live"); follow = o.scrollTop + o.clientHeight >= o.scrollHeight - 40; });
  $("btnCopyCmd").addEventListener("click", () => copyText("python -m http.server 8080"));

  $("themeBtn").addEventListener("click", () => {
    const order = ["auto", "light", "dark"];
    settings.theme = order[(order.indexOf(settings.theme || "auto") + 1) % 3];
    saveSettings(); applyTheme();
    toast(settings.theme === "auto" ? "Тема: как в системе" : settings.theme === "light" ? "Тема: светлая" : "Тема: тёмная");
  });
  $("themeSel").addEventListener("change", () => { settings.theme = $("themeSel").value; saveSettings(); applyTheme(); });

  $("edit").addEventListener("input", () => {
    if (!current) return;
    current.text = $("edit").value;
    clearTimeout(editTimer);
    editTimer = setTimeout(() => { saveRecords(); if (current) updateMeta(current); renderHistory(); }, 600);
  });
  $("btnCopy").addEventListener("click", () => { if (current) copyText($("edit").value); });
  $("btnShare").addEventListener("click", async () => {
    if (!current) return;
    try { await navigator.share({ title: "Диктовик", text: $("edit").value }); } catch (e) {}
  });
  $("btnTxt").addEventListener("click", () => {
    if (!current) return;
    download(new Blob([$("edit").value], { type: "text/plain;charset=utf-8" }), fileStamp(current, "txt"));
  });
  $("btnWav").addEventListener("click", () => {
    if (!current || !sessionChunks.length) return;
    download(wav(sessionChunks), fileStamp(current, "wav"));
  });
  $("btnDel").addEventListener("click", () => {
    if (!current || !confirm("Удалить эту запись?")) return;
    records = records.filter(r => r !== current);
    if (sessionRecId === current.id) { sessionChunks = []; sessionRecId = null; }
    current = null;
    saveRecords(); renderHistory();
    liveParas = [[]]; openW = []; tail = [];
    showLiveMode(true); setStatus("");
  });

  $("search").addEventListener("input", renderHistory);
  $("histList").addEventListener("click", e => {
    const del = e.target.closest(".hdel");
    if (del) {
      const id = del.getAttribute("data-del");
      const rec = records.find(r => String(r.id) === id);
      if (rec && confirm("Удалить запись «" + (rec.text || "").trim().slice(0, 40) + "…»?")) {
        records = records.filter(r => r !== rec);
        if (current === rec) { current = null; showLiveMode(true); }
        if (sessionRecId === id) { sessionChunks = []; sessionRecId = null; }
        saveRecords(); renderHistory();
      }
      return;
    }
    const item = e.target.closest(".hitem");
    if (item) {
      const rec = records.find(r => String(r.id) === item.getAttribute("data-id"));
      if (rec) openRecord(rec);
    }
  });
  $("btnExport").addEventListener("click", () => {
    download(new Blob([JSON.stringify({ app: "diktovik", version: 2, exported: new Date().toISOString(), records: records }, null, 1)],
      { type: "application/json" }), "diktovik-history-" + new Date().toISOString().slice(0, 10) + ".json");
  });
  $("importFile").addEventListener("change", async () => {
    const f = $("importFile").files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      const arr = Array.isArray(data) ? data : data.records;
      if (!Array.isArray(arr)) throw new Error("не найден массив записей");
      const map = new Map(records.map(r => [String(r.id), r]));
      let added = 0;
      for (const r of arr) {
        if (!r || r.id == null || typeof r.text !== "string") continue;
        const norm = { id: String(r.id), ts: +r.ts || Date.now(), dur: +r.dur || 0, lang: r.lang || "ru", text: r.text };
        const old = map.get(norm.id);
        if (!old || norm.ts > old.ts) { map.set(norm.id, norm); added++; }
      }
      records = Array.from(map.values()).sort((a, b) => b.ts - a.ts);
      saveRecords(); renderHistory();
      toast("Импортировано/обновлено: " + added);
    } catch (e) { toast("Импорт не удался: " + e.message); }
    $("importFile").value = "";
  });
  $("btnWipe").addEventListener("click", () => {
    if (!records.length || !confirm("Удалить ВСЮ историю (" + records.length + ")? Это нельзя отменить.")) return;
    records = []; current = null; sessionChunks = []; sessionRecId = null;
    saveRecords(); renderHistory(); showLiveMode(true);
  });

  $("presetSel").addEventListener("change", () => {
    const v = $("presetSel").value;
    if (v !== "custom") { settings.modelBase = PRESETS[v]; $("modelBase").value = settings.modelBase; saveSettings(); updateAssetInfo(); }
  });
  $("modelBase").addEventListener("change", () => {
    settings.modelBase = $("modelBase").value.trim(); $("presetSel").value = "custom"; saveSettings(); updateAssetInfo();
  });
  $("wasmBase").addEventListener("change", () => { settings.wasmBase = $("wasmBase").value.trim(); saveSettings(); updateAssetInfo(); });
  $("btnDownload").addEventListener("click", downloadAssets);
  $("fileImport").addEventListener("change", () => { importFiles($("fileImport").files); $("fileImport").value = ""; });
  $("btnForget").addEventListener("click", forgetAssets);

  const opts = [["optFinal", "finalPass"], ["optTypo", "typography"], ["optScreen", "keepScreen"], ["optAppend", "append"]];
  for (const [id, key] of opts) {
    $(id).checked = !!settings[key];
    $(id).addEventListener("change", () => { settings[key] = $(id).checked; saveSettings(); });
  }
  $("btnInstall").addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch (e) {}
    deferredPrompt = null; $("btnInstall").hidden = true;
  });

  document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState === "visible" && recording) {
      try { await recording.ctx.resume(); } catch (e) {}
      lockScreen(); setStatus("Слушаю…");
    }
  });
  window.addEventListener("beforeunload", e => { if (recording || passBusy) { e.preventDefault(); e.returnValue = ""; } });
}

/* ---------- service worker: только по http(s) ---------- */
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  const hadController = !!navigator.serviceWorker.controller;
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hadController && !refreshing) { refreshing = true; location.reload(); }
  });
  navigator.serviceWorker.register("sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      let tried = false;
      try { tried = sessionStorage.getItem("chernovik.coi") === "1"; sessionStorage.setItem("chernovik.coi", "1"); } catch (e) {}
      if (!self.crossOriginIsolated && !tried) location.reload();
    })
    .catch(e => console.warn("sw:", e));
}

/* ---------- старт ---------- */
function boot() {
  bindUI(); applyTheme();
  $("modelBase").value = settings.modelBase;
  $("wasmBase").value = settings.wasmBase;
  const preset = Object.keys(PRESETS).find(k => PRESETS[k] === settings.modelBase);
  $("presetSel").value = preset || "custom";
  $("langSel").value = settings.lang;
  if (IS_FILE) $("fileNotice").hidden = false;
  renderHistory(); renderLive(); showLiveMode(true);
  updateStorageInfo(); setupInstallUI(); updateAssetInfo();
  migrateOldCache().then(() => { if (assets) initEngine(); else setEngineState("none"); });
}
boot();