const CACHE_NAME = "dmec-app-v1";
const ARCHIVOS = [
  "./",
  "./index.html",
  "./checklist.html",
  "./pictogramas.html",
  "./temporizador.html",
  "./objetivos.html",
  "./blog.html",
  "./quienes-somos.html",
  "./redes.html",
  "./main.css",
  "./checklistSemanal.css",
  "./checklistSemanal.js",
  "./logo_pie.jpg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARCHIVOS))
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
const CACHE_NAME = "dosmundos-v2";

const ARCHIVOS_LOCALES = [
  "./",
  // HTML
  "./index.html",
  "./blog.html",
  "./checklist.html",
  "./checklistSemanal.html",
  "./objetivos.html",
  "./pictograma.html",
  "./quienes-somos.html",
  "./redes.html",
  "./sugerencia.html",
  "./temporizador.html",

  // CSS
  "./main.css",
  "./inicio.css",
  "./blog.css",
  "./checklist.css",
  "./checklistSemanal.css",
  "./emociones.css",
  "./impresion.css",
  "./imprimir.css",
  "./objetivo.css",
  "./pictograma.css",
  "./quienes-somos.css",
  "./redes.css",
  "./sugerencia.css",
  "./temporizador.css",

  // JavaScript
  "./checklist.js",
  "./checklistSemanal.js",
  "./pictograma.js",
  "./temporizador.js",

  // Imágenes
  "./logo.jpg",
  "./logo_pie.jpg",
  "./logos.jpg",
  "./logo-ins.jpg",
  "./Logo-face.png",
  "./images.jpg",
  "./checklist.jpg",
  "./escribir.jpg",
  "./firma.jpg",
  "./leer.jpg",
  "./seguir.jpg",
  "./temporizador.jpg",
  "./1000559281.jpg",

  // Videos de emociones
  "./asustado.mp4",
  "./enojado.mp4",
  "./feliz.mp4",
  "./triste.mp4"
];

// Instala y guarda todos los archivos en caché
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        ARCHIVOS_LOCALES.map((url) => cache.add(url))
      );
    })
  );
  self.skipWaiting();
});

// Borra versiones anteriores de caché al actualizar
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Carga desde caché sin internet y guarda pictogramas de ARASAAC conforme se usan
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request).then((networkResponse) => {
        if (
          networkResponse &&
          networkResponse.status === 200 &&
          (event.request.url.startsWith(self.location.origin) ||
           event.request.url.includes("static.arasaac.org"))
        ) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      });
    })
  );
});
