/* global self, caches, fetch, Response, URL, setTimeout, clearTimeout -- рабочий сайта: глобальные имена ServiceWorker */
// Офлайн-режим (2.12, Кирилл: «сделай в меню оффлайн мод, чтобы скачать все файлы игры и играть без сети»).
// Рабочий сайта (только сайт: у приложения iOS файлы и так свои, в артефакте claude.ai рабочих нет). Его кладёт в сборку
// vite.config.ts (offline), а включает кнопка «без сети» в меню (src/core/offline.ts) — она же скачивает игру в Cache
// Storage по списку offline.json. Пока игру не скачали, рабочий запросы не трогает: всё идёт в сеть, как без него.
// Скачанная игра: файлы — из кэша (у картинок, музыки и моделей в адресе отпечаток ?v=…, у кусков кода — в имени, так что
// из кэша всегда та версия, что нужна странице); сама страница — из сети, чтобы новая версия была видна сразу, а без
// сети — из кэша. Английская версия в папке en/ — своя сборка, её запросы этот рабочий не трогает.
const SCOPE = new URL(self.registration.scope);
const CACHE = "tg-offline:" + SCOPE.pathname;
const PAGE_WAIT_MS = 5000;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname))
    return;
  if (url.pathname.startsWith(SCOPE.pathname + "en/")) return;
  e.respondWith(handle(req, url));
});

async function handle(req, url) {
  if (!(await caches.has(CACHE))) return fetch(req);
  const cache = await caches.open(CACHE);
  const name = url.pathname.slice(SCOPE.pathname.length);
  // страница: сначала сеть (новая версия), нет сети или она молчит — скачанная
  if (req.mode === "navigate" || name === "" || name === "index.html") {
    try {
      return await waitFor(fetch(req), PAGE_WAIT_MS);
    } catch {
      return (
        (await cache.match(req, { ignoreSearch: true })) ||
        (await cache.match("index.html")) ||
        Response.error()
      );
    }
  }
  // что сверяет версии — только из сети
  if (name === "version.json" || name === "offline.json" || name === "sw.js")
    return fetch(req);
  // файлы игры: точный адрес, потом без ?v= (звук-«будильник» берётся без отпечатка), иначе — сеть
  const hit =
    (await cache.match(req, { ignoreVary: true })) ||
    (await cache.match(req, { ignoreSearch: true, ignoreVary: true }));
  if (!hit) return fetch(req);
  const range = req.headers.get("range");
  return range ? part(hit, range) : hit;
}

function waitFor(p, ms) {
  return new Promise((ok, bad) => {
    const t = setTimeout(() => bad(new Error("timeout")), ms);
    p.then(
      (r) => {
        clearTimeout(t);
        ok(r);
      },
      (err) => {
        clearTimeout(t);
        bad(err);
      },
    );
  });
}

// <audio> в Safari просит файл кусками (Range): отдаём кусок из скачанного целого — иначе звук без сети молчит
async function part(res, range) {
  const buf = await res.clone().arrayBuffer();
  const size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  let start = 0;
  let end = size - 1;
  if (m && m[1]) {
    start = Number(m[1]);
    if (m[2]) end = Math.min(Number(m[2]), size - 1);
  } else if (m && m[2]) {
    start = Math.max(0, size - Number(m[2]));
  }
  if (start >= size)
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${size}` },
    });
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type":
        res.headers.get("Content-Type") || "application/octet-stream",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}
