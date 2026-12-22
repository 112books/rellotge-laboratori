/* Rellotge de laboratori - service worker
   Desa l'aplicacio a la memoria cau perque funcioni sense internet.
   Si algun fitxer falla, la pagina continua funcionant (es fa servir
   el que hi hagi a la memoria cau o la xarxa). */

var CACHE = 'rellotge-laboratori-v3';

var FITXERS = [
  './',
  'index.html',
  'estil.css',
  'sons.js',
  'donacions.js',
  'patrocinador.js',
  'vigilancia.js',
  'rellotge.js',
  'manifest.json',
  'icones/logo.svg',
  'icones/icona-180.png',
  'icones/icona-192.png',
  'icones/icona-512.png',
  'dist/rellotge-laboratori.html'
];

self.addEventListener('install', function (esdeveniment) {
  esdeveniment.waitUntil(
    caches.open(CACHE).then(function (cau) {
      return cau.addAll(FITXERS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (esdeveniment) {
  esdeveniment.waitUntil(
    caches.keys().then(function (noms) {
      return Promise.all(noms.map(function (nom) {
        if (nom !== CACHE) { return caches.delete(nom); }
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (esdeveniment) {
  var peticio = esdeveniment.request;
  if (peticio.method !== 'GET') { return; }

  esdeveniment.respondWith(
    caches.match(peticio).then(function (resposta) {
      if (resposta) { return resposta; }
      return fetch(peticio).then(function (respostaXarxa) {
        if (!respostaXarxa || respostaXarxa.status !== 200 ||
            respostaXarxa.type === 'opaque') {
          return respostaXarxa;
        }
        var copia = respostaXarxa.clone();
        caches.open(CACHE).then(function (cau) {
          cau.put(peticio, copia);
        });
        return respostaXarxa;
      }).catch(function () {
        return caches.match('index.html');
      });
    })
  );
});
