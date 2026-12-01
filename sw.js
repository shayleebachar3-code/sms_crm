/* ש.מ.ש CRM: מאפשר התקנה כאפליקציה. דף ה-CRM תמיד נטען מהרשת (כדי שכל עדכון יגיע מיד),
   ונשמר עותק רק לגיבוי כשאין אינטרנט. נתוני הלקוחות לא נשמרים כאן. */
<<<<<<< Updated upstream
var C = "sms-crm-v5";
=======
var C = "sms-crm-v3";
>>>>>>> Stashed changes
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(["/icons/hand3-192.png", "/icons/hand3-512.png"]); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== self.location.origin) return;
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then(function (res) { var cp = res.clone(); caches.open(C).then(function (c) { c.put("/", cp); }); return res; }).catch(function () { return caches.match("/"); }));
    return;
  }
  if (u.pathname.indexOf("/icons/") === 0) e.respondWith(caches.match(r).then(function (m) { return m || fetch(r); }));
});
