<?php
declare(strict_types=1);
/*
  Einmalige Übernahme der Mappen, Zugänge, Dateien, Web-Freigaben und Archive aus Supabase.
  Läuft Server zu Server: Die Daten gehen nicht über den Browser, nur der Fortschritt.
  Voraussetzung in konfig.php: supabase_url, supabase_schluessel und uebernahme_passwort (mind. 16 Zeichen).
  Mehrfach ausführbar: Vorhandenes bleibt, neuere Stände gewinnen. Danach die drei Werte wieder leeren.
*/
ini_set('display_errors', '0');
require __DIR__ . '/rb.php';
$pfad = null;
foreach ([dirname(__DIR__, 2) . '/roadbook-konfig.php', __DIR__ . '/konfig.php'] as $p) { if (is_file($p)) { $pfad = $p; break; } }
$K = $pfad ? require $pfad : [];
$PW = (string) ($K['uebernahme_passwort'] ?? '');
$AKTIV = $pfad && strlen($PW) >= 16 && preg_match('#^(https://[a-z0-9]{20}\.supabase\.co|http://127\.0\.0\.1:[0-9]+)/?$#', (string) ($K['supabase_url'] ?? '')) && strlen((string) ($K['supabase_schluessel'] ?? '')) > 20;

const IMP_TABELLEN = [
  // Tabelle, Sortierung (Primärschlüssel), Seitengröße
  ['mappen', 'sid.asc', 200],
  ['mappe_zugaenge', 'sid.asc,id.asc', 200],
  ['mappe_daten', 'sid.asc,bereich.asc', 50],
  ['mappe_dateien', 'sid.asc,id.asc,teil.asc', 8],
  ['rb_freigaben', 'id.asc', 10],
  ['rb_archiv', 'id.asc', 10],
];

function imp_ms($iso): ?int {
  if ($iso === null || $iso === '') return null;
  $d = date_create_immutable((string) $iso);
  return $d ? (int) $d->format('Uv') : null;
}
function imp_json($v): ?string { return $v === null ? null : json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); }
function imp_holen(array $K, string $tab, string $ord, int $lim, int $off): array {
  $u = rtrim((string) $K['supabase_url'], '/') . '/rest/v1/' . $tab . '?select=*&order=' . $ord . '&limit=' . $lim . '&offset=' . $off;
  $key = (string) $K['supabase_schluessel'];
  $h = ['apikey: ' . $key, 'Accept: application/json'];
  if (str_starts_with($key, 'eyJ')) $h[] = 'Authorization: Bearer ' . $key;
  $ch = curl_init($u);
  curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_HTTPHEADER => $h, CURLOPT_TIMEOUT => 50, CURLOPT_CONNECTTIMEOUT => 10]);
  $r = curl_exec($ch); $st = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE); $err = curl_error($ch); curl_close($ch);
  if ($r === false) throw new RuntimeException('Supabase nicht erreichbar: ' . $err);
  if ($st !== 200) throw new RuntimeException('Supabase antwortet mit ' . $st . ' für ' . $tab . ': ' . substr((string) $r, 0, 200));
  $j = json_decode((string) $r, true);
  if (!is_array($j)) throw new RuntimeException('Unlesbare Antwort für ' . $tab);
  return $j;
}
/** Übernimmt eine Zeile. Rückgabe: 'neu', 'aktualisiert' oder 'gleich' */
function imp_zeile(RB $rb, string $tab, array $r): string {
  switch ($tab) {
    case 'mappen':
      $m = $rb->eins('SELECT * FROM mappen WHERE sid = ?', [$r['sid']]);
      $z = imp_ms($r['zuletzt'] ?? null) ?? rb_jetzt();
      if (!$m) {
        $rb->q('INSERT INTO mappen (sid, tok_hash, owner_hash, erstellt_am, zuletzt, plan_hash, zugang_pflicht) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [$r['sid'], $r['tok_hash'], $r['owner_hash'], imp_ms($r['erstellt_am'] ?? null) ?? $z, $z, $r['plan_hash'] ?? null, !empty($r['zugang_pflicht']) ? 1 : 0]);
        return 'neu';
      }
      $plan = $m['plan_hash'] ?? null; if ($plan === null && !empty($r['plan_hash'])) $plan = $r['plan_hash'];
      $pf = max((int) $m['zugang_pflicht'], !empty($r['zugang_pflicht']) ? 1 : 0); $zz = max((int) $m['zuletzt'], $z);
      if ($plan === $m['plan_hash'] && $pf === (int) $m['zugang_pflicht'] && $zz === (int) $m['zuletzt']) return 'gleich';
      $rb->q('UPDATE mappen SET plan_hash = ?, zugang_pflicht = ?, zuletzt = ? WHERE sid = ?', [$plan, $pf, $zz, $r['sid']]);
      return 'aktualisiert';
    case 'mappe_zugaenge':
      $m = $rb->eins('SELECT * FROM mappe_zugaenge WHERE sid = ? AND id = ?', [$r['sid'], $r['id']]);
      $w = imp_ms($r['widerrufen'] ?? null); $zl = imp_ms($r['zuletzt'] ?? null);
      if (!$m) {
        $rb->q('INSERT INTO mappe_zugaenge (sid, id, z_hash, rolle, label, erstellt, zuletzt, widerrufen) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [$r['sid'], $r['id'], $r['z_hash'], $r['rolle'], imp_json($r['label'] ?? null), imp_ms($r['erstellt'] ?? null) ?? rb_jetzt(), $zl, $w]);
        return 'neu';
      }
      $nw = $m['widerrufen'] ?? null; if ($nw === null && $w !== null) $nw = $w;
      $nz = max((int) ($m['zuletzt'] ?? 0), (int) ($zl ?? 0)) ?: null;
      if ($nw === $m['widerrufen'] && $nz === ($m['zuletzt'] === null ? null : (int) $m['zuletzt'])) return 'gleich';
      $rb->q('UPDATE mappe_zugaenge SET widerrufen = ?, zuletzt = ? WHERE sid = ? AND id = ?', [$nw, $nz, $r['sid'], $r['id']]);
      return 'aktualisiert';
    case 'mappe_daten':
      $v = $rb->wert('SELECT version FROM mappe_daten WHERE sid = ? AND bereich = ?', [$r['sid'], $r['bereich']]);
      if ($v !== null && (int) $v >= (int) $r['version']) return 'gleich';
      $rb->upsert('mappe_daten', ['sid', 'bereich'], ['sid' => $r['sid'], 'bereich' => $r['bereich'], 'inhalt' => imp_json($r['inhalt'] ?? null), 'version' => (int) $r['version'], 'geaendert_am' => imp_ms($r['geaendert_am'] ?? null) ?? rb_jetzt()]);
      return $v === null ? 'neu' : 'aktualisiert';
    case 'mappe_dateien':
      return $rb->neu('mappe_dateien', ['sid' => $r['sid'], 'id' => $r['id'], 'teil' => (int) $r['teil'], 'anzahl' => (int) $r['anzahl'], 'daten' => (string) $r['daten']]) ? 'neu' : 'gleich';
    case 'rb_freigaben':
    case 'rb_archiv':
      $g = imp_ms($r['geaendert'] ?? null) ?? rb_jetzt();
      $alt = $rb->wert("SELECT geaendert FROM $tab WHERE id = ?", [$r['id']]);
      if ($alt !== null && (int) $alt >= $g) return 'gleich';
      $row = $tab === 'rb_freigaben'
        ? ['id' => $r['id'], 'token_hash' => $r['token_hash'], 'inhalt' => (string) $r['inhalt'], 'erstellt' => imp_ms($r['erstellt'] ?? null) ?? $g, 'geaendert' => $g, 'ablauf' => imp_ms($r['ablauf'] ?? null) ?? $g]
        : ['id' => $r['id'], 'arch_hash' => $r['arch_hash'], 'jahr' => (int) $r['jahr'], 'inhalt' => (string) $r['inhalt'], 'erstellt' => imp_ms($r['erstellt'] ?? null) ?? $g, 'geaendert' => $g];
      $rb->upsert($tab, ['id'], $row);
      return $alt === null ? 'neu' : 'aktualisiert';
  }
  return 'gleich';
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
  header('Content-Type: application/json; charset=utf-8');
  header('Cache-Control: no-store');
  $in = json_decode((string) file_get_contents('php://input'), true) ?: [];
  try {
    if (!$AKTIV) throw new Fehler('Die Übernahme ist nicht eingerichtet. In konfig.php fehlen supabase_url, supabase_schluessel oder ein uebernahme_passwort mit mindestens 16 Zeichen.', 403);
    $rb = new RB($K);
    $rb->grenze('import:' . $rb->ip(), 600, 3600000);
    if (!hash_equals($PW, (string) ($in['passwort'] ?? ''))) { $rb->grenze('import-falsch:' . $rb->ip(), 5, 3600000); throw new Fehler('Das Passwort stimmt nicht.', 403); }
    $ti = max(0, min(count(IMP_TABELLEN) - 1, (int) ($in['tabelle'] ?? 0))); $off = max(0, (int) ($in['offset'] ?? 0));
    $zahl = is_array($in['zahl'] ?? null) ? $in['zahl'] : [];
    $start = microtime(true);
    while ($ti < count(IMP_TABELLEN) && microtime(true) - $start < 20) {
      [$tab, $ord, $lim] = IMP_TABELLEN[$ti];
      $rows = imp_holen($K, $tab, $ord, $lim, $off);
      $rb->tx(function () use ($rb, $tab, $rows, &$zahl) {
        foreach ($rows as $r) { $e = imp_zeile($rb, $tab, $r); $zahl[$tab][$e] = ($zahl[$tab][$e] ?? 0) + 1; }
      });
      if (count($rows) < $lim) { $ti++; $off = 0; } else $off += count($rows);
    }
    echo json_encode(['fertig' => $ti >= count(IMP_TABELLEN), 'tabelle' => $ti, 'offset' => $off, 'zahl' => $zahl], JSON_UNESCAPED_UNICODE);
  } catch (Fehler $e) {
    http_response_code($e->status); echo json_encode(['fehler' => $e->getMessage() === 'zu_viele' ? 'Zu viele Versuche. Bitte in einer Stunde erneut.' : $e->getMessage()], JSON_UNESCAPED_UNICODE);
  } catch (Throwable $e) {
    error_log('Roadbook-Übernahme: ' . $e->getMessage());
    http_response_code(500); echo json_encode(['fehler' => $e instanceof RuntimeException ? $e->getMessage() : 'Serverfehler, siehe Fehlerprotokoll im KAS.'], JSON_UNESCAPED_UNICODE);
  }
  exit;
}

$nonce = base64_encode(random_bytes(16));
header("Content-Security-Policy: default-src 'none'; script-src 'nonce-$nonce'; style-src 'nonce-$nonce'; connect-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'");
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
?><!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Übernahme aus Supabase · Roadbook</title>
<style nonce="<?= $nonce ?>">body{font:16px/1.5 system-ui,sans-serif;max-width:640px;margin:2rem auto;padding:0 16px;color:#13201a}input,button{font:inherit;min-height:44px;padding:0 12px;border-radius:10px;border:1px solid #9bb0a5}button{background:#1d5c45;color:#fff;border:0;font-weight:600;cursor:pointer}table{border-collapse:collapse;width:100%;margin-top:1rem}td,th{text-align:left;padding:6px;border-bottom:1px solid #d5e0da}.f{color:#a3261b}</style></head>
<body><h1>Übernahme aus Supabase</h1>
<?php if (!$AKTIV): ?>
<p>Die Übernahme ist ausgeschaltet. Zum Einschalten in <code>konfig.php</code> <code>supabase_url</code>, <code>supabase_schluessel</code> und ein <code>uebernahme_passwort</code> mit mindestens 16 Zeichen eintragen.</p>
<?php else: ?>
<p>Kopiert Mappen, Zugänge, Anhänge, Web-Freigaben und Archive vom bisherigen Server. Vorhandene Daten bleiben erhalten, neuere Stände gewinnen. Du kannst die Übernahme beliebig oft wiederholen.</p>
<form id="f"><label>Übernahme-Passwort<br><input id="pw" type="password" autocomplete="off" required></label> <button>Übernahme starten</button></form>
<p id="s" role="status"></p><table id="t" hidden><thead><tr><th>Bereich</th><th>neu</th><th>aktualisiert</th><th>unverändert</th></tr></thead><tbody></tbody></table>
<script nonce="<?= $nonce ?>">
(function(){var f=document.getElementById('f'),s=document.getElementById('s'),t=document.getElementById('t');
f.addEventListener('submit',async function(e){e.preventDefault();var b=f.querySelector('button');b.disabled=true;var st={tabelle:0,offset:0,zahl:{}},pw=document.getElementById('pw').value;
 try{for(;;){s.textContent='Läuft … Bereich '+(st.tabelle+1)+' von 6, ab Zeile '+st.offset;
  var r=await fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({passwort:pw,tabelle:st.tabelle,offset:st.offset,zahl:st.zahl})}),j=await r.json();
  if(!r.ok||j.fehler)throw new Error(j.fehler||('HTTP '+r.status));st=j;zeige(j.zahl);if(j.fertig)break;}
  s.textContent='Fertig. Bitte jetzt in konfig.php supabase_schluessel und uebernahme_passwort wieder leeren.';}
 catch(x){s.textContent='Abgebrochen: '+x.message+' Ein erneuter Start setzt die Übernahme fort, doppelte Einträge entstehen nicht.';s.className='f';}
 b.disabled=false;});
function zeige(z){t.hidden=false;var tb=t.tBodies[0];tb.textContent='';Object.keys(z).forEach(function(k){var tr=tb.insertRow();[k,z[k].neu||0,z[k].aktualisiert||0,z[k].gleich||0].forEach(function(v){tr.insertCell().textContent=v;});});}
})();
</script>
<?php endif; ?>
</body></html>
