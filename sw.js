var CACHE = "sim-pc-persis-v1";
self.addEventListener("install", function(e) {
  e.waitUntil(caches.open(CACHE).then(function(c) {
    return c.addAll(["./", "./index.html", "./manifest.json", "./icon.svg"]);
  }));
  self.skipWaiting();
});
self.addEventListener("activate", function(e) {
  e.waitUntil(caches.keys().then(function(keys) {
    return Promise.all(keys.map(function(k) {
      if (k !== CACHE) return caches.delete(k);
    }));
  }));
});
self.addEventListener("fetch", function(e) {
  e.respondWith(
    fetch(e.request).then(function(res) {
      var salin = res.clone();
      caches.open(CACHE).then(function(c) { c.put(e.request, salin); });
      return res;
    }).catch(function() { return caches.match(e.request); })
  );
});
