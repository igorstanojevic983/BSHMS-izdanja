// Minimalan servis-radnik: omogućava instalaciju na telefon; meni se uvek čita sa mreže.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
