/* Roadbook – Offline-Unterstützung. Die App selbst wird immer zuerst frisch geladen (Updates sofort),
   bei fehlender Verbindung aus dem Zwischenspeicher. Datenbankanfragen werden nie zwischengespeichert. */
var V='wpk-roadbook-live-v13',WAIT=3000,SLOW=0;
var CORE=['./','index.html','rb.html','datenschutz.html','uebernahme.html','uebernahme.js','unfallbericht.pdf','abrtpl.js','config.js','receipts.js','layout.css','roadbook.css','qr.js','zip.min.js','pdf-lib.min.js','lib/supabase.js','roadbook.js','favicon-32.png','favicon-64.png','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','fonts/Inter-Regular.woff','fonts/Inter-Medium.woff','fonts/Inter-SemiBold.woff','fonts/InterDisplay-Bold.woff','fonts/InterDisplay-ExtraBold.woff'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.startsWith("wpk-roadbook-live-")&&k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
function photoUrl(u){return u.indexOf('https://weihnachtspaeckchenkonvoi.de/media/')===0;}
function libUrl(u){return /^https:\/\/(cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)\//.test(u);}
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=r.url;
  if(u.indexOf(self.location.origin)===0){
    /* Netz zuerst. Antwortet es nach 3 Sekunden nicht (schwacher Empfang), startet die App aus dem Gerätespeicher; das Netz aktualisiert im Hintergrund weiter. */
    var net=fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp);});}return res;});
    var old=function(){return caches.match(r,{ignoreSearch:true,cacheName:V}).then(function(m){return m||(r.mode==='navigate'?caches.match('index.html',{cacheName:V}):undefined);});};
    e.waitUntil(net.catch(function(){}));
    /* War das Netz gerade langsam, kommen die übrigen Dateien des Starts sofort aus dem Speicher (gleicher Stand). */
    e.respondWith(new Promise(function(ok){var done=false,fin=function(x){if(!done&&x){done=true;ok(x);}},t=setTimeout(function(){old().then(function(m){if(m)SLOW=Date.now()+20000;fin(m);},function(){});},Date.now()<SLOW?0:WAIT);
      net.then(function(res){clearTimeout(t);if(!done)SLOW=0;fin(res);},function(){clearTimeout(t);old().then(function(m){fin(m||Response.error());},function(){fin(Response.error());});});}));
    return;}
  if(libUrl(u)){e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp);});}return res;});}));}
  else if(photoUrl(u)){e.respondWith(caches.match(r,{ignoreVary:true}).then(function(m){return m||fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque')){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp);});}return res;});}));}
});
