/* Диктовик v2.2 — service worker (только http/https).
   1) Офлайн: кэш оболочки приложения (cache-first + фоновое обновление).
   2) COOP/COEP-заголовки (как в демо tinyasr) — на ПК включают многопоточный WASM.
   3) Иконки: сначала настоящий файл с сервера (icons/*.png из make_icons.py),
      и только если его нет — встроенный запасной вариант.
   "chernovik-assets-v1" не удаляем: приложение само перенесёт оттуда модель в IndexedDB. */
"use strict";
const APP_CACHE = "chernovik-v4";
const KEEP = [APP_CACHE, "chernovik-assets-v1"];
const SHELL = ["./", "./index.html", "./app.js", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", ev => {
  ev.waitUntil(caches.open(APP_CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", ev => ev.waitUntil((async () => {
  for (const k of await caches.keys()) if (!KEEP.includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));

function isolated(res) {
  if (!res || res.status === 0 || res.type === "opaque") return res;
  const h = new Headers(res.headers);
  h.set("Cross-Origin-Opener-Policy", "same-origin");
  h.set("Cross-Origin-Embedder-Policy", "require-corp");
  h.set("Cross-Origin-Resource-Policy", "cross-origin");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}
function b64bytes(b64) {
  const bin = atob(b64), a = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return a;
}
/* запасная отрисовка иконки (тот же дизайн, что icon.svg и make_icons.py) */
async function drawIcon(size, maskable) {
  if (typeof OffscreenCanvas !== "function") return null;
  const cv = new OffscreenCanvas(size, size), g = cv.getContext("2d");
  const u = size / 100, s = maskable ? 0.72 : 1;
  const X = v => (50 + (v - 50) * s) * u;
  const Y = v => (maskable ? 50 + (v - 53) * s : v) * u;
  const U = v => v * s * u;
  const bg = g.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, "#6366f1"); bg.addColorStop(1, "#8b5cf6");
  g.fillStyle = bg; g.fillRect(0, 0, size, size);
  const rr = (x0, y0, x1, y1, r) => {
    const x = X(x0), y = Y(y0), w = U(x1 - x0), h = U(y1 - y0), rad = U(r);
    g.beginPath();
    if (g.roundRect) g.roundRect(x, y, w, h, rad); else g.rect(x, y, w, h);
    g.fill();
  };
  g.fillStyle = "rgba(255,255,255,.55)"; rr(26, 76, 74, 80, 2); rr(33, 86, 67, 90, 2);
  g.fillStyle = "#ffffff"; rr(40, 16, 60, 52, 10);
  g.strokeStyle = "#ffffff"; g.lineWidth = U(4.2); g.lineCap = "round";
  g.beginPath(); g.arc(X(50), Y(40), U(17), 0, Math.PI); g.stroke();
  g.fillStyle = "#ffffff"; rr(48, 57, 52, 64, 0); rr(40, 63, 60, 67, 2);
  g.fillStyle = "#fb7185"; g.beginPath(); g.arc(X(69), Y(23), U(5.5), 0, 2 * Math.PI); g.fill();
  const blob = await cv.convertToBlob({ type: "image/png" });
  return new Uint8Array(await blob.arrayBuffer());
}
const iconMem = new Map();
async function iconResponse(name, req) {
  const c = await caches.open(APP_CACHE);
  const hit = await c.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && res.ok) { c.put(req, res.clone()); return res; }
  } catch (e) {}
  let bytes = iconMem.get(name);
  if (!bytes) {
    if (name === "icon-512.png" || name === "icon-maskable-512.png") {
      try { bytes = await drawIcon(512, name === "icon-maskable-512.png"); } catch (e) { bytes = null; }
    }
    if (!bytes) bytes = b64bytes(name === "icon-180.png" ? B64_180 : B64_192);
    iconMem.set(name, bytes);
  }
  return new Response(bytes, { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" } });
}

self.addEventListener("fetch", ev => {
  const r = ev.request;
  if (r.method !== "GET") return;
  if (r.cache === "only-if-cached" && r.mode !== "same-origin") return;
  const url = new URL(r.url);
  const same = url.origin === self.location.origin;

  const ic = same && url.pathname.match(/\/icons\/(icon-(?:192|512|180|maskable-512)\.png)$/);
  if (ic) { ev.respondWith(iconResponse(ic[1], r).then(isolated)); return; }

  if (same) {
    const cacheP = caches.open(APP_CACHE);
    const update = cacheP.then(c => fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(() => null));
    ev.waitUntil(update.then(() => {}));
    ev.respondWith(cacheP.then(async c => {
      const hit = await c.match(r, { ignoreSearch: true });
      if (hit) return isolated(hit);
      const res = await update;
      if (res) return isolated(res);
      if (r.mode === "navigate") {
        const fb = await c.match("./index.html");
        if (fb) return isolated(fb);
      }
      return new Response("Офлайн: ресурса нет в кэше", { status: 503, headers: { "Content-Type": "text/plain;charset=utf-8" } });
    }));
  } else {
    ev.respondWith(fetch(r).then(isolated).catch(async () => {
      const hit = await caches.match(r);
      return hit || new Response("Офлайн", { status: 503, headers: { "Content-Type": "text/plain;charset=utf-8" } });
    }));
  }
});

/* встроенные запасные PNG (используются, только если настоящих файлов ещё нет) */
const B64_192 = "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";
const B64_180 = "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";