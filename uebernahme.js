/* Übernahmeseite: schreibt einen Datenstand in diesen Browser, ohne dass die App gleichzeitig speichert.
   Quellen: #konto (aus dem Konto geholt und von der App bereitgelegt) oder #u=<id>.<schlüssel>
   (verschlüsseltes Umzugspaket von der alten Adresse). Danach startet die App mit den Daten neu. */
(function () {
  'use strict';
  var CFG = window.ROADBOOK_CONFIG || {}, m = document.getElementById('msg'), bar = document.getElementById('bar'), act = document.getElementById('act');
  function zeige(t) { m.textContent = t; }
  function fort(i, n) { bar.hidden = false; bar.max = n; bar.value = i; }
  function b64u8(b) { var s = atob(b), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  function hexU8(h) { var u = new Uint8Array(h.length / 2); for (var i = 0; i < u.length; i++) u[i] = parseInt(h.substr(i * 2, 2), 16); return u; }
  function idb(name, store, ver) {
    return new Promise(function (res, rej) {
      var q = indexedDB.open(name, ver || 1);
      q.onupgradeneeded = function () { if (!q.result.objectStoreNames.contains(store)) q.result.createObjectStore(store, store === 'p' ? undefined : { keyPath: 'id' }); };
      q.onsuccess = function () { res(q.result); }; q.onerror = function () { rej(q.error); };
    });
  }
  function tx(db, store, mode, fn) {
    return new Promise(function (res, rej) { var t = db.transaction(store, mode), r = fn(t.objectStore(store)); t.oncomplete = function () { res(r && r.result); }; t.onerror = t.onabort = function () { rej(t.error || new Error('Speichern abgebrochen')); }; });
  }
  async function api(f, a) {
    var r = await fetch(CFG.api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store', body: JSON.stringify({ f: f, a: a }) });
    var j = await r.json(); if (!r.ok || j.error) throw new Error((j.error && j.error.message) || ('HTTP ' + r.status)); return j.data;
  }
  function hatDaten() {
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k === 'roadbook-v2' || k === 'roadbook-mappe' || k === 'roadbook-abrechnung') return true; }
    return false;
  }
  async function umzugLaden(id, keyHex) {
    zeige('Daten werden von der alten Adresse übernommen …');
    var erste = await api('umzug_laden', { p_id: id, p_teil: 0 });
    if (!erste) throw new Error('Das Umzugspaket ist nicht mehr vorhanden. Bitte den Umzug auf der alten Adresse erneut starten.');
    var teile = [b64u8(erste.daten.replace(/^v1:/, ''))]; fort(1, erste.anzahl);
    for (var t = 1; t < erste.anzahl; t++) { var p = await api('umzug_laden', { p_id: id, p_teil: t }); if (!p) throw new Error('Das Umzugspaket ist unvollständig.'); teile.push(b64u8(p.daten.replace(/^v1:/, ''))); fort(t + 1, erste.anzahl); }
    var n = 0; teile.forEach(function (x) { n += x.length; }); var all = new Uint8Array(n), o = 0; teile.forEach(function (x) { all.set(x, o); o += x.length; });
    var key = await crypto.subtle.importKey('raw', hexU8(keyHex), 'AES-GCM', false, ['decrypt']);
    var plain = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, key, all.slice(12)));
    var len = new DataView(plain.buffer).getUint32(0), man = JSON.parse(new TextDecoder().decode(plain.subarray(4, 4 + len))), base = 4 + len;
    man.dateien = (man.dateien || []).map(function (d) { var rec = d.rec || {}; rec.data = plain.slice(base + d.o, base + d.o + d.n).buffer; return { db: d.db, rec: rec }; });
    return man;
  }
  async function anwenden(p) {
    zeige('Daten werden gespeichert …');
    var weg = [];
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && (k.indexOf('roadbook') === 0 || k.indexOf('rbdone|') === 0) && !/^roadbook-(konto|umgezogen)/.test(k)) weg.push(k); }
    var belege = await idb('roadbook-belege', 'files'), fotos = await idb('roadbook-fotos', 'f');
    await tx(belege, 'files', 'readwrite', function (s) { s.clear(); });
    await tx(fotos, 'f', 'readwrite', function (s) { s.clear(); });
    var ds = p.dateien || [];
    for (var j = 0; j < ds.length; j++) {
      var d = ds[j]; if (!d.rec || !d.rec.id) continue;
      await tx(d.db === 'b' ? belege : fotos, d.db === 'b' ? 'files' : 'f', 'readwrite', function (s) { return s.put(d.rec); });
      fort(j + 1, ds.length);
    }
    weg.forEach(function (k) { localStorage.removeItem(k); });
    Object.keys(p.ls || {}).forEach(function (k) {
      if ((k.indexOf('roadbook') === 0 || k.indexOf('rbdone|') === 0) && !/^roadbook-(konto|umgezogen)/.test(k) && typeof p.ls[k] === 'string') localStorage.setItem(k, p.ls[k]);
    });
    try { sessionStorage.setItem('roadbook-uebernommen', p.quelle || 'umzug'); } catch (e) {}
  }
  function frage(text, ja) {
    zeige(text); act.hidden = false;
    act.innerHTML = '<button type="button" class="primary" id="ja">Ersetzen und übernehmen</button><a href="./">Abbrechen</a>';
    document.getElementById('ja').onclick = function () { act.hidden = true; ja(); };
  }
  async function start() {
    var h = location.hash, weiter = '', p = null, id = '', mm;
    try {
      if (h === '#konto') {
        var db = await idb('roadbook-uebernahme', 'p');
        p = await tx(db, 'p', 'readonly', function (s) { return s.get('paket'); });
        if (!p) { location.replace('./'); return; }
        await anwenden(p);
        await tx(db, 'p', 'readwrite', function (s) { s.delete('paket'); });
      } else if ((mm = /^#u=([0-9a-f]{24})\.([0-9a-f]{64})(?:&w=(.*))?$/.exec(h))) {
        id = mm[1]; weiter = mm[3] ? decodeURIComponent(mm[3]) : '';
        if (!/^(#[A-Za-z0-9=&%._-]*)?$/.test(weiter)) weiter = '';
        p = await umzugLaden(id, mm[2]);
        var los = async function () { await anwenden(p); try { await api('umzug_loeschen', { p_id: id }); } catch (e) {} location.replace('./' + weiter); };
        if (hatDaten()) { frage('Auf wpkroadbook.de sind in diesem Browser schon Daten. Sollen sie durch die Daten von der alten Adresse ersetzt werden?', function () { los().catch(fehler); }); return; }
        await los(); return;
      } else { location.replace('./'); return; }
      location.replace('./' + weiter);
    } catch (e) { fehler(e); }
  }
  function fehler(e) {
    zeige('Die Übernahme hat nicht geklappt: ' + (e && e.message || e) + ' Deine Daten auf der alten Adresse bleiben unverändert.');
    act.hidden = false; act.innerHTML = '<a href="./">Zum Roadbook</a>';
  }
  start();
})();
