// sw.js - service worker for the 14.04 host
// Precaches the runtime files. Old PS4 WebKit uses AppCache instead.
const CACHE = "fw1404-b6c281aea29a";
const PRECACHE = [
  "./",
  "./index.html",
  "./h.html",
  "./host.js",
  "./chain_afunix.js",
  "./core.js",
  "./mem.js",
  "./int64.js",
  "./ps4_offsets.js",
  "./rpc_worker.js",
  "./fw14_patch_kexec_1404.js",
  "./stages/01_fire_bh.js",
  "./stages/02_hen_def.js",
  "./patches/goldhen_1404.bin",
  "./patches/hen_1404_v2.bin",
  "./payload.bin",
  "./kpayload.bin"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE); }));
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener("fetch", function (e) {
  e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request); }));
});
