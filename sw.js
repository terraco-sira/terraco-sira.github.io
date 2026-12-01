// Necessário para o Chrome oferecer "Instalar". Não guarda nada: só repassa.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { });
