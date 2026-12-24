<?php
declare(strict_types=1);
/*
  Roadbook-Server für wpkroadbook.de (ALL-INKL, PHP 8 und MySQL/MariaDB).
  Ersetzt die bisherige Supabase-Datenbank mit denselben Funktionen und Fehlermeldungen.
  Inhalte von Mappen, Freigaben, Archiv, Konto-Sicherungen und Umzugspaketen kommen
  im Browser verschlüsselt an. Der Server speichert nur verschlüsselte Texte, Prüfsummen
  von Zugangsschlüsseln und für Konten die E-Mail-Adresse.
*/

final class Fehler extends Exception {
  public int $status;
  public function __construct(string $code, int $status = 400) { parent::__construct($code); $this->status = $status; }
}

function rb_jetzt(): int { return (int) floor(microtime(true) * 1000); }
function rb_h(?string $t): string { return hash('sha256', $t ?? ''); }
function rb_iso(?int $ms): ?string { return $ms === null ? null : gmdate('Y-m-d\TH:i:s', intdiv($ms, 1000)) . sprintf('.%03d+00:00', $ms % 1000); }
function rb_str($v): string { return is_string($v) ? $v : (is_null($v) ? '' : (is_scalar($v) ? (string) $v : '')); }
function rb_int($v): int { return is_int($v) ? $v : (is_numeric($v) ? (int) $v : 0); }

final class RB {
  public PDO $db;
  public array $k;
  public string $drv;
  private ?bool $platz = null;
  private ?string $geheimnis = null;
  public const SCHEMA = 1;

  public function __construct(array $konfig) {
    $this->k = $konfig;
    $this->db = new PDO($konfig['dsn'], $konfig['benutzer'] ?? null, $konfig['passwort'] ?? null, [
      PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
      PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
      PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    $this->drv = $this->db->getAttribute(PDO::ATTR_DRIVER_NAME);
    if ($this->drv === 'mysql') $this->db->exec("SET NAMES utf8mb4");
    if ($this->drv === 'sqlite') { $this->db->exec('PRAGMA busy_timeout = 5000'); $this->db->exec('PRAGMA journal_mode = WAL'); }
    $this->schema();
  }

  // ---------- Datenbank-Helfer ----------
  public function q(string $sql, array $p = []): PDOStatement { $s = $this->db->prepare($sql); $s->execute($p); return $s; }
  public function eins(string $sql, array $p = []): ?array { $r = $this->q($sql, $p)->fetch(); return $r === false ? null : $r; }
  public function alle(string $sql, array $p = []): array { return $this->q($sql, $p)->fetchAll(); }
  public function wert(string $sql, array $p = []) { $v = $this->q($sql, $p)->fetchColumn(); return $v === false ? null : $v; }
  /** Einfügen oder bei vorhandenem Schlüssel die übrigen Spalten ersetzen */
  public function upsert(string $t, array $keys, array $row): void {
    $cols = array_keys($row); $ph = implode(',', array_fill(0, count($cols), '?'));
    $upd = array_values(array_diff($cols, $keys));
    if ($this->drv === 'mysql') {
      $sql = "INSERT INTO $t (" . implode(',', $cols) . ") VALUES ($ph) ON DUPLICATE KEY UPDATE " . implode(',', array_map(fn($c) => "$c=VALUES($c)", $upd));
    } else {
      $sql = "INSERT INTO $t (" . implode(',', $cols) . ") VALUES ($ph) ON CONFLICT(" . implode(',', $keys) . ") DO UPDATE SET " . implode(',', array_map(fn($c) => "$c=excluded.$c", $upd));
    }
    $this->q($sql, array_values($row));
  }
  /** Nur einfügen, wenn der Schlüssel frei ist. Rückgabe: true, wenn eingefügt */
  public function neu(string $t, array $row): bool {
    $cols = array_keys($row); $ph = implode(',', array_fill(0, count($cols), '?'));
    $sql = ($this->drv === 'mysql' ? 'INSERT IGNORE INTO ' : 'INSERT OR IGNORE INTO ') . "$t (" . implode(',', $cols) . ") VALUES ($ph)";
    return $this->q($sql, array_values($row))->rowCount() > 0;
  }
  public function tx(callable $fn) {
    $this->db->beginTransaction();
    try { $r = $fn(); $this->db->commit(); return $r; } catch (Throwable $e) { if ($this->db->inTransaction()) $this->db->rollBack(); throw $e; }
  }

  // ---------- Tabellen (werden beim ersten Aufruf angelegt) ----------
  private function schema(): void {
    try { $v = (int) $this->wert('SELECT version FROM rb_schema LIMIT 1'); if ($v >= self::SCHEMA) return; } catch (Throwable $e) {}
    $my = $this->drv === 'mysql';
    $T = $my ? 'MEDIUMTEXT' : 'TEXT'; $L = $my ? 'LONGTEXT' : 'TEXT'; $X = $my ? 'TEXT' : 'TEXT';
    $E = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin' : '';
    $I = $my ? 'BIGINT' : 'INTEGER';
    $stmts = [
      "CREATE TABLE IF NOT EXISTS rb_schema (version INT NOT NULL)$E",
      "CREATE TABLE IF NOT EXISTS rb_einstellungen (name VARCHAR(40) NOT NULL PRIMARY KEY, wert VARCHAR(200) NOT NULL)$E",
      "CREATE TABLE IF NOT EXISTS mappen (sid VARCHAR(20) NOT NULL PRIMARY KEY, tok_hash CHAR(64) NOT NULL, owner_hash CHAR(64) NOT NULL, erstellt_am $I NOT NULL, zuletzt $I NOT NULL, plan_hash CHAR(64) NULL, zugang_pflicht INT NOT NULL DEFAULT 0)$E",
      "CREATE TABLE IF NOT EXISTS mappe_daten (sid VARCHAR(20) NOT NULL, bereich VARCHAR(200) NOT NULL, inhalt $L NULL, version INT NOT NULL DEFAULT 1, geaendert_am $I NOT NULL, PRIMARY KEY (sid, bereich))$E",
      "CREATE TABLE IF NOT EXISTS mappe_dateien (sid VARCHAR(20) NOT NULL, id VARCHAR(64) NOT NULL, teil INT NOT NULL, anzahl INT NOT NULL, daten $T NOT NULL, PRIMARY KEY (sid, id, teil))$E",
      "CREATE TABLE IF NOT EXISTS mappe_zugaenge (sid VARCHAR(20) NOT NULL, id VARCHAR(40) NOT NULL, z_hash CHAR(64) NOT NULL, rolle VARCHAR(10) NOT NULL, label $X NULL, erstellt $I NOT NULL, zuletzt $I NULL, widerrufen $I NULL, PRIMARY KEY (sid, id))$E",
      "CREATE TABLE IF NOT EXISTS mappe_praesenz (sid VARCHAR(20) NOT NULL, schluessel VARCHAR(120) NOT NULL, info $X NULL, zuletzt $I NOT NULL, PRIMARY KEY (sid, schluessel))$E",
      "CREATE TABLE IF NOT EXISTS rb_freigaben (id CHAR(24) NOT NULL PRIMARY KEY, token_hash CHAR(64) NOT NULL, inhalt $L NOT NULL, erstellt $I NOT NULL, geaendert $I NOT NULL, ablauf $I NOT NULL)$E",
      "CREATE TABLE IF NOT EXISTS rb_archiv (id VARCHAR(64) NOT NULL PRIMARY KEY, arch_hash CHAR(64) NOT NULL, jahr INT NOT NULL, inhalt $T NOT NULL, erstellt $I NOT NULL, geaendert $I NOT NULL)$E",
      "CREATE TABLE IF NOT EXISTS nutzer (id CHAR(32) NOT NULL PRIMARY KEY, email VARCHAR(254) NOT NULL UNIQUE, pw_hash VARCHAR(255) NOT NULL, bestaetigt INT NOT NULL DEFAULT 0, erstellt $I NOT NULL)$E",
      "CREATE TABLE IF NOT EXISTS nutzer_codes (nutzer_id CHAR(32) NOT NULL, zweck VARCHAR(12) NOT NULL, code_hash CHAR(64) NOT NULL, gueltig_bis $I NOT NULL, versuche INT NOT NULL DEFAULT 0, PRIMARY KEY (nutzer_id, zweck))$E",
      "CREATE TABLE IF NOT EXISTS sitzungen (token_hash CHAR(64) NOT NULL PRIMARY KEY, nutzer_id CHAR(32) NOT NULL, erstellt $I NOT NULL, zuletzt $I NOT NULL)$E",
      "CREATE TABLE IF NOT EXISTS konto (nutzer_id CHAR(32) NOT NULL PRIMARY KEY, wrap_pw VARCHAR(400) NOT NULL, rec_salt VARCHAR(64) NOT NULL, wrap_rec VARCHAR(400) NOT NULL, erstellt $I NOT NULL, geaendert $I NOT NULL)$E",
      "CREATE TABLE IF NOT EXISTS konto_staende (nutzer_id CHAR(32) NOT NULL, geraet CHAR(32) NOT NULL, kopf $X NOT NULL, inhalt $L NOT NULL, refs $X NULL, geaendert $I NOT NULL, PRIMARY KEY (nutzer_id, geraet))$E",
      "CREATE TABLE IF NOT EXISTS konto_dateien (nutzer_id CHAR(32) NOT NULL, id VARCHAR(82) NOT NULL, teil INT NOT NULL, anzahl INT NOT NULL, daten $T NOT NULL, erstellt $I NOT NULL, PRIMARY KEY (nutzer_id, id, teil))$E",
      "CREATE TABLE IF NOT EXISTS umzug_pakete (id CHAR(24) NOT NULL, teil INT NOT NULL, anzahl INT NOT NULL, daten $T NOT NULL, erstellt $I NOT NULL, PRIMARY KEY (id, teil))$E",
      "CREATE TABLE IF NOT EXISTS rb_grenzen (schluessel VARCHAR(120) NOT NULL, zeit $I NOT NULL)$E",
    ];
    foreach ($stmts as $s) $this->db->exec($s);
    $idx = [
      ['mappe_zugaenge_hash', 'mappe_zugaenge', 'sid, z_hash'],
      ['mappe_daten_zeit', 'mappe_daten', 'sid, geaendert_am'],
      ['rb_archiv_arch', 'rb_archiv', 'arch_hash'],
      ['sitzungen_nutzer', 'sitzungen', 'nutzer_id'],
      ['rb_grenzen_sz', 'rb_grenzen', 'schluessel, zeit'],
    ];
    foreach ($idx as [$n, $t, $c]) {
      try { $this->db->exec($my ? "CREATE INDEX $n ON $t ($c)" : "CREATE INDEX IF NOT EXISTS $n ON $t ($c)"); } catch (Throwable $e) {}
    }
    $this->q('DELETE FROM rb_schema');
    $this->q('INSERT INTO rb_schema (version) VALUES (?)', [self::SCHEMA]);
  }

  // ---------- Grenzen ----------
  /** Gesamtspeicher unter der Grenze aus der Konfiguration (Standard 4 GB) */
  public function platzOk(): bool {
    if ($this->platz !== null) return $this->platz;
    $max = (int) (($this->k['speicher_max_mb'] ?? 4000) * 1048576);
    if ($this->drv === 'mysql') {
      $n = (int) $this->wert('SELECT COALESCE(SUM(data_length + index_length), 0) FROM information_schema.tables WHERE table_schema = DATABASE()');
    } else {
      $p = preg_replace('/^sqlite:/', '', $this->k['dsn']);
      $n = is_file($p) ? (int) filesize($p) : 0;
    }
    return $this->platz = $n < $max;
  }
  public function geheimnis(): string {
    if ($this->geheimnis) return $this->geheimnis;
    $g = $this->wert("SELECT wert FROM rb_einstellungen WHERE name = 'geheimnis'");
    if (!$g) { $g = bin2hex(random_bytes(32)); $this->neu('rb_einstellungen', ['name' => 'geheimnis', 'wert' => $g]); $g = $this->wert("SELECT wert FROM rb_einstellungen WHERE name = 'geheimnis'"); }
    return $this->geheimnis = (string) $g;
  }
  /** Zählt Ereignisse je Schlüssel in einem Zeitfenster; wirft zu_viele, wenn die Grenze erreicht ist */
  public function grenze(string $schluessel, int $max, int $fensterMs, bool $zaehlen = true): void {
    $t = rb_jetzt();
    if (random_int(1, 50) === 1) $this->q('DELETE FROM rb_grenzen WHERE zeit < ?', [$t - 86400000]);
    $n = (int) $this->wert('SELECT COUNT(*) FROM rb_grenzen WHERE schluessel = ? AND zeit > ?', [$schluessel, $t - $fensterMs]);
    if ($n >= $max) throw new Fehler('zu_viele', 429);
    if ($zaehlen) $this->q('INSERT INTO rb_grenzen (schluessel, zeit) VALUES (?, ?)', [$schluessel, $t]);
  }
  public function ip(): string { return substr(hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $this->geheimnis()), 0, 32); }
}

// =====================================================================
// Gemeinsame Mappen (gleiche Logik wie die bisherigen Supabase-Funktionen)
// =====================================================================
function m_ok(RB $rb, $sid, $tok): bool {
  return (bool) $rb->wert('SELECT 1 FROM mappen WHERE sid = ? AND tok_hash = ?', [rb_str($sid), rb_h(rb_str($tok))]);
}
function m_pruef(RB $rb, array $a): void { if (!m_ok($rb, $a['p_sid'] ?? '', $a['p_tok'] ?? '')) throw new Fehler('mappe_unbekannt'); }
function m_wer(RB $rb, string $sid, ?string $plan): ?string {
  $m = $rb->eins('SELECT * FROM mappen WHERE sid = ?', [$sid]);
  if (!$m) return null;
  $plan = $plan ?? ''; $h = rb_h($plan);
  if ($plan !== '') {
    if (hash_equals($m['owner_hash'], $h)) return 'planer';
    $z = $rb->eins('SELECT * FROM mappe_zugaenge WHERE sid = ? AND z_hash = ?', [$sid, $h]);
    if ($z) {
      if ($z['widerrufen'] !== null) return null;
      $t = rb_jetzt();
      if ($z['zuletzt'] === null || (int) $z['zuletzt'] < $t - 600000) $rb->q('UPDATE mappe_zugaenge SET zuletzt = ? WHERE sid = ? AND id = ?', [$t, $sid, $z['id']]);
      return $z['rolle'];
    }
  }
  if ((int) $m['zugang_pflicht']) return null;
  if ($m['plan_hash'] === null) return 'planer';
  if ($plan !== '' && hash_equals($m['plan_hash'], $h)) return 'planer';
  return 'helfer';
}
function m_planer(RB $rb, string $sid, ?string $plan): bool {
  $r = m_wer($rb, $sid, $plan);
  if ($r === null) throw new Fehler('zugang_widerrufen');
  return $r === 'planer';
}
function helfer_datei(string $i): bool { return str_starts_with($i, 'foto-'); }
function helfer_lesen(string $b): bool { return !(str_starts_with($b, 'abr:') || $b === 'beitraege' || $b === 'mitfahrer'); }
function helfer_schreiben(string $b): bool { return str_starts_with($b, 'abgabe:'); }
function m_plan(array $a): ?string { return isset($a['p_plan']) && $a['p_plan'] !== null ? rb_str($a['p_plan']) : null; }
function m_loeschen(RB $rb, string $sid): void {
  foreach (['mappe_daten', 'mappe_dateien', 'mappe_zugaenge', 'mappe_praesenz', 'mappen'] as $t) $rb->q("DELETE FROM $t WHERE sid = ?", [$sid]);
}

function f_mappe_anlegen(RB $rb, array $a) {
  $sid = rb_str($a['p_sid'] ?? ''); $tok = rb_str($a['p_tok'] ?? ''); $own = rb_str($a['p_owner'] ?? '');
  if (!preg_match('/^[0-9a-f]{20}$/', $sid) || strlen($tok) < 20 || strlen($own) < 20) throw new Fehler('ungueltig');
  if (!$rb->platzOk()) throw new Fehler('speicher_voll');
  if ((int) $rb->wert('SELECT COUNT(*) FROM mappen WHERE erstellt_am > ?', [rb_jetzt() - 3600000]) >= 10) throw new Fehler('zu_viele');
  if ((int) $rb->wert('SELECT COUNT(*) FROM mappen') >= 300) throw new Fehler('zu_viele');
  $t = rb_jetzt();
  if (!$rb->neu('mappen', ['sid' => $sid, 'tok_hash' => rb_h($tok), 'owner_hash' => rb_h($own), 'erstellt_am' => $t, 'zuletzt' => $t, 'plan_hash' => null, 'zugang_pflicht' => 0])) throw new Fehler('vorhanden');
  return null;
}
function f_mappe_beenden(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']);
  if (!$rb->wert('SELECT 1 FROM mappen WHERE sid = ? AND owner_hash = ?', [$sid, rb_h(rb_str($a['p_owner'] ?? ''))])) throw new Fehler('keine_berechtigung');
  $rb->tx(fn() => m_loeschen($rb, $sid));
  return null;
}
function f_mappe_datei_laden(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']); $id = rb_str($a['p_id'] ?? '');
  if (!(m_planer($rb, $sid, m_plan($a)) || helfer_datei($id))) throw new Fehler('keine_berechtigung');
  return $rb->alle('SELECT anzahl, daten FROM mappe_dateien WHERE sid = ? AND id = ? AND teil = ?', [$sid, $id, rb_int($a['p_teil'] ?? 0)]);
}
function f_mappe_datei_loeschen(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']); $id = rb_str($a['p_id'] ?? '');
  if (!(m_planer($rb, $sid, m_plan($a)) || helfer_datei($id))) throw new Fehler('keine_berechtigung');
  $rb->q('DELETE FROM mappe_dateien WHERE sid = ? AND id = ?', [$sid, $id]);
  return null;
}
function f_mappe_datei_speichern(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']); $id = rb_str($a['p_id'] ?? '');
  if (!(m_planer($rb, $sid, m_plan($a)) || helfer_datei($id))) throw new Fehler('keine_berechtigung');
  $teil = rb_int($a['p_teil'] ?? -1); $anz = rb_int($a['p_anzahl'] ?? 0); $d = rb_str($a['p_daten'] ?? '');
  if (strlen($id) > 64 || $id === '' || $teil < 0 || $anz < 1 || $anz > 40 || $teil >= $anz || strlen($d) > 1500000) throw new Fehler('ungueltig');
  if (!$rb->platzOk()) throw new Fehler('speicher_voll');
  if ((int) $rb->wert('SELECT COALESCE(SUM(LENGTH(daten)), 0) FROM mappe_dateien WHERE sid = ?', [$sid]) > 150000000) throw new Fehler('zu_gross');
  $rb->upsert('mappe_dateien', ['sid', 'id', 'teil'], ['sid' => $sid, 'id' => $id, 'teil' => $teil, 'anzahl' => $anz, 'daten' => $d]);
  return null;
}
function f_mappe_laden(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']);
  $pl = m_planer($rb, $sid, m_plan($a)); $t = rb_jetzt();
  $rb->q('UPDATE mappen SET zuletzt = ? WHERE sid = ? AND zuletzt < ?', [$t, $sid, $t - 3600000]);
  $b = isset($a['p_bereich']) && $a['p_bereich'] !== null ? rb_str($a['p_bereich']) : null;
  $rows = $b === null ? $rb->alle('SELECT bereich, inhalt, version FROM mappe_daten WHERE sid = ?', [$sid])
                      : $rb->alle('SELECT bereich, inhalt, version FROM mappe_daten WHERE sid = ? AND bereich = ?', [$sid, $b]);
  $out = [];
  foreach ($rows as $r) {
    if (!$pl && !helfer_lesen($r['bereich'])) continue;
    $out[] = ['bereich' => $r['bereich'], 'inhalt' => $r['inhalt'] === null ? null : json_decode($r['inhalt']), 'version' => (int) $r['version']];
  }
  return $out;
}
function f_mappe_rolle(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']); $plan = m_plan($a);
  $r = m_wer($rb, $sid, $plan);
  if ($r === null) throw new Fehler('zugang_widerrufen');
  $m = $rb->eins('SELECT * FROM mappen WHERE sid = ?', [$sid]); $h = rb_h($plan ?? '');
  if (!(int) $m['zugang_pflicht'] && $m['plan_hash'] === null && $r === 'planer' && !hash_equals($m['owner_hash'], $h)
      && !$rb->wert('SELECT 1 FROM mappe_zugaenge WHERE sid = ? AND z_hash = ?', [$sid, $h])) return 'alle';
  return $r;
}
function f_mappe_rollen_an(RB $rb, array $a) {
  m_pruef($rb, $a); $neu = rb_str($a['p_neu'] ?? '');
  if (strlen($neu) < 20) throw new Fehler('ungueltig');
  $n = $rb->q('UPDATE mappen SET plan_hash = ? WHERE sid = ? AND owner_hash = ?', [rb_h($neu), rb_str($a['p_sid']), rb_h(rb_str($a['p_owner'] ?? ''))])->rowCount();
  if ($n < 1 && !$rb->wert('SELECT 1 FROM mappen WHERE sid = ? AND owner_hash = ? AND plan_hash = ?', [rb_str($a['p_sid']), rb_h(rb_str($a['p_owner'] ?? '')), rb_h($neu)])) throw new Fehler('keine_berechtigung');
  return null;
}
function f_mappe_speichern(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']); $b = rb_str($a['p_bereich'] ?? '');
  if (!(m_planer($rb, $sid, m_plan($a)) || helfer_schreiben($b))) throw new Fehler('keine_berechtigung');
  $inhalt = array_key_exists('p_inhalt', $a) && $a['p_inhalt'] !== null ? json_encode($a['p_inhalt'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : null;
  if (strlen($b) > 200 || $b === '' || strlen($inhalt ?? '') > 4000000) throw new Fehler('zu_gross');
  $ver = rb_int($a['p_version'] ?? 0); $t = rb_jetzt();
  return $rb->tx(function () use ($rb, $sid, $b, $inhalt, $ver, $t) {
    $alt = $rb->eins('SELECT version, LENGTH(inhalt) AS n FROM mappe_daten WHERE sid = ? AND bereich = ?', [$sid, $b]);
    if (strlen($inhalt ?? '') > (int) ($alt['n'] ?? 0)) {
      if (!$rb->platzOk()) throw new Fehler('speicher_voll');
      if ((int) $rb->wert('SELECT COALESCE(SUM(LENGTH(inhalt)), 0) FROM mappe_daten WHERE sid = ?', [$sid]) - (int) ($alt['n'] ?? 0) + strlen($inhalt ?? '') > 60000000) throw new Fehler('zu_gross');
    }
    if ($ver === 0) {
      if ((int) $rb->wert('SELECT COUNT(*) FROM mappe_daten WHERE sid = ?', [$sid]) >= 5000) throw new Fehler('zu_viele');
      if (!$rb->neu('mappe_daten', ['sid' => $sid, 'bereich' => $b, 'inhalt' => $inhalt, 'version' => 1, 'geaendert_am' => $t])) throw new Fehler('konflikt');
      return 1;
    }
    $n = $rb->q('UPDATE mappe_daten SET inhalt = ?, version = version + 1, geaendert_am = ? WHERE sid = ? AND bereich = ? AND version = ?', [$inhalt, $t, $sid, $b, $ver])->rowCount();
    if ($n < 1) throw new Fehler('konflikt');
    return (int) $rb->wert('SELECT version FROM mappe_daten WHERE sid = ? AND bereich = ?', [$sid, $b]);
  });
}
function f_mappe_status(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']);
  $r = m_wer($rb, $sid, m_plan($a));
  if ($r === null) throw new Fehler('zugang_widerrufen');
  return [['pflicht' => (bool) (int) $rb->wert('SELECT zugang_pflicht FROM mappen WHERE sid = ?', [$sid]), 'rolle' => $r]];
}
function f_mappe_versionen(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']); $pl = m_planer($rb, $sid, m_plan($a));
  $out = [];
  foreach ($rb->alle('SELECT bereich, version FROM mappe_daten WHERE sid = ?', [$sid]) as $r) if ($pl || helfer_lesen($r['bereich'])) $out[] = ['bereich' => $r['bereich'], 'version' => (int) $r['version']];
  return $out;
}
function f_mappe_zugaenge(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']); $plan = m_plan($a);
  if (!m_planer($rb, $sid, $plan)) throw new Fehler('keine_berechtigung');
  $pf = (bool) (int) $rb->wert('SELECT zugang_pflicht FROM mappen WHERE sid = ?', [$sid]); $h = rb_h($plan ?? '');
  $out = [];
  foreach ($rb->alle('SELECT * FROM mappe_zugaenge WHERE sid = ? ORDER BY erstellt', [$sid]) as $z) {
    $out[] = ['id' => $z['id'], 'rolle' => $z['rolle'], 'label' => $z['label'] === null ? null : json_decode($z['label']), 'erstellt' => rb_iso((int) $z['erstellt']),
      'zuletzt' => $z['zuletzt'] === null ? null : rb_iso((int) $z['zuletzt']), 'widerrufen' => $z['widerrufen'] === null ? null : rb_iso((int) $z['widerrufen']),
      'ich' => hash_equals($z['z_hash'], $h), 'pflicht' => $pf];
  }
  return $out;
}
function zugang_neu(RB $rb, string $sid, string $id, string $neu, string $rolle, $label): void {
  $lab = $label === null ? null : json_encode($label, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  if (strlen($neu) < 20 || strlen($id) > 40 || $id === '' || !in_array($rolle, ['planer', 'helfer'], true) || strlen($lab ?? '') > 4000) throw new Fehler('ungueltig');
  if ((int) $rb->wert('SELECT COUNT(*) FROM mappe_zugaenge WHERE sid = ?', [$sid]) >= 500) throw new Fehler('zu_viele');
  if (!$rb->neu('mappe_zugaenge', ['sid' => $sid, 'id' => $id, 'z_hash' => rb_h($neu), 'rolle' => $rolle, 'label' => $lab, 'erstellt' => rb_jetzt(), 'zuletzt' => null, 'widerrufen' => null])) throw new Fehler('ungueltig');
}
function f_mappe_zugang_anlegen(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']);
  if (!m_planer($rb, $sid, m_plan($a))) throw new Fehler('keine_berechtigung');
  zugang_neu($rb, $sid, rb_str($a['p_id'] ?? ''), rb_str($a['p_neu'] ?? ''), rb_str($a['p_rolle'] ?? ''), $a['p_label'] ?? null);
  return null;
}
function f_mappe_zugang_pflicht(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']); $own = rb_h(rb_str($a['p_owner'] ?? ''));
  if (!$rb->wert('SELECT 1 FROM mappen WHERE sid = ? AND owner_hash = ?', [$sid, $own])) throw new Fehler('keine_berechtigung');
  $an = array_key_exists('p_an', $a) && $a['p_an'] !== null ? (bool) $a['p_an'] : true;
  $rb->q('UPDATE mappen SET zugang_pflicht = ? WHERE sid = ? AND owner_hash = ?', [$an ? 1 : 0, $sid, $own]);
  return null;
}
function f_mappe_zugang_widerrufen(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']); $plan = m_plan($a); $id = rb_str($a['p_id'] ?? '');
  if (!m_planer($rb, $sid, $plan)) throw new Fehler('keine_berechtigung');
  $own = (bool) $rb->wert('SELECT 1 FROM mappen WHERE sid = ? AND owner_hash = ?', [$sid, rb_h($plan ?? '')]);
  $r = $rb->wert('SELECT rolle FROM mappe_zugaenge WHERE sid = ? AND id = ?', [$sid, $id]);
  if ($r === null) throw new Fehler('ungueltig');
  if ($r === 'planer' && !$own) throw new Fehler('keine_berechtigung');
  $rb->q('UPDATE mappe_zugaenge SET widerrufen = ? WHERE sid = ? AND id = ? AND widerrufen IS NULL', [rb_jetzt(), $sid, $id]);
  return null;
}
function f_mappe_zugang_wechseln(RB $rb, array $a) {
  $sid = rb_str($a['p_sid'] ?? ''); $own = rb_str($a['p_owner'] ?? '');
  if (!m_ok($rb, $sid, $a['p_tok'] ?? '') || $own === '' || !$rb->wert('SELECT 1 FROM mappen WHERE sid = ? AND owner_hash = ?', [$sid, rb_h($own)])) throw new Fehler('keine_berechtigung');
  return $rb->tx(function () use ($rb, $a, $sid, $own) {
    $alt = rb_str($a['p_alt'] ?? ''); $id = rb_str($a['p_id'] ?? ''); $neu = rb_str($a['p_neu'] ?? '');
    $prev = $rb->wert('SELECT rolle FROM mappe_zugaenge WHERE sid = ? AND id = ? AND widerrufen IS NULL' . ($rb->drv === 'mysql' ? ' FOR UPDATE' : ''), [$sid, $alt]);
    if ($prev === null || $prev !== rb_str($a['p_vorher'] ?? null) || !in_array($prev, ['helfer', 'planer'], true)) throw new Fehler('stand_veraltet');
    if ($id === '' || $id === $alt || !isset($a['p_label']) || $a['p_label'] === null || $rb->wert('SELECT 1 FROM mappe_zugaenge WHERE sid = ? AND z_hash = ?', [$sid, rb_h($neu)])) throw new Fehler('ungueltig');
    zugang_neu($rb, $sid, $id, $neu, $prev === 'planer' ? 'helfer' : 'planer', $a['p_label']);
    $rb->q('UPDATE mappe_zugaenge SET widerrufen = ? WHERE sid = ? AND id = ? AND widerrufen IS NULL', [rb_jetzt(), $sid, $alt]);
    return null;
  });
}
/** Ersetzt den Echtzeitkanal: meldet das Gerät als anwesend und liefert geänderte Bereiche seit dem letzten Puls */
function f_mappe_puls(RB $rb, array $a) {
  m_pruef($rb, $a); $sid = rb_str($a['p_sid']); $r = m_wer($rb, $sid, m_plan($a));
  if ($r === null) throw new Fehler('zugang_widerrufen');
  $t = rb_jetzt(); $s = rb_str($a['p_schluessel'] ?? '');
  if ($s !== '' && strlen($s) <= 120) {
    $info = isset($a['p_info']) && $a['p_info'] !== null ? json_encode($a['p_info'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : null;
    if (strlen($info ?? '') > 4000) $info = null;
    $rb->upsert('mappe_praesenz', ['sid', 'schluessel'], ['sid' => $sid, 'schluessel' => $s, 'info' => $info, 'zuletzt' => $t]);
  }
  if (random_int(1, 20) === 1) $rb->q('DELETE FROM mappe_praesenz WHERE zuletzt < ?', [$t - 120000]);
  $seit = rb_int($a['p_seit'] ?? 0); $b = [];
  if ($seit > 0) foreach ($rb->alle('SELECT bereich, version FROM mappe_daten WHERE sid = ? AND geaendert_am > ?', [$sid, $seit - 3000]) as $x) {
    if ($r === 'planer' || helfer_lesen($x['bereich'])) $b[] = ['bereich' => $x['bereich'], 'version' => (int) $x['version']];
  }
  $p = [];
  foreach ($rb->alle('SELECT schluessel, info FROM mappe_praesenz WHERE sid = ? AND zuletzt > ?', [$sid, $t - 45000]) as $x) $p[] = ['s' => $x['schluessel'], 'i' => $x['info'] === null ? null : json_decode($x['info'])];
  return ['jetzt' => $t, 'bereiche' => $b, 'praesenz' => $p];
}

// =====================================================================
// Web-Freigaben und Archiv
// =====================================================================
function jahresende(): int {
  $tz = new DateTimeZone('Europe/Berlin');
  $d = new DateTime('now', $tz); $d->setDate((int) $d->format('Y') + 1, 1, 1); $d->setTime(0, 0, 0);
  return $d->getTimestamp() * 1000;
}
function f_rb_freigabe_laden(RB $rb, array $a) {
  $v = $rb->wert('SELECT inhalt FROM rb_freigaben WHERE id = ? AND ablauf > ?', [rb_str($a['p_id'] ?? ''), rb_jetzt()]);
  return $v === null ? null : (string) $v;
}
function f_rb_freigabe_loeschen(RB $rb, array $a) {
  return $rb->q('DELETE FROM rb_freigaben WHERE id = ? AND token_hash = ?', [rb_str($a['p_id'] ?? ''), rb_h(rb_str($a['p_token'] ?? ''))])->rowCount() > 0;
}
function f_rb_freigabe_speichern(RB $rb, array $a) {
  $t = rb_jetzt(); $rb->q('DELETE FROM rb_freigaben WHERE ablauf < ?', [$t]);
  $tok = rb_str($a['p_token'] ?? ''); $in = rb_str($a['p_inhalt'] ?? ''); $id = isset($a['p_id']) && $a['p_id'] !== null ? rb_str($a['p_id']) : null;
  if (strlen($tok) < 32) throw new Fehler('token_ungueltig');
  if ($in === '' || !str_starts_with($in, 'v1:') || strlen($in) > 8000000) throw new Fehler('zu_gross');
  $ab = jahresende(); $th = rb_h($tok);
  if ($id !== null) {
    $alt = $rb->eins('SELECT LENGTH(inhalt) AS n FROM rb_freigaben WHERE id = ? AND token_hash = ?', [$id, $th]);
    if ($alt) {
      if (strlen($in) > (int) $alt['n'] && (!$rb->platzOk() || (int) $rb->wert('SELECT COALESCE(SUM(LENGTH(inhalt)), 0) FROM rb_freigaben') - (int) $alt['n'] + strlen($in) > 150000000)) throw new Fehler('speicher_voll');
      $rb->q('UPDATE rb_freigaben SET inhalt = ?, geaendert = ?, ablauf = ? WHERE id = ? AND token_hash = ?', [$in, $t, $ab, $id, $th]);
      return $id;
    }
  }
  if (!$rb->platzOk() || (int) $rb->wert('SELECT COUNT(*) FROM rb_freigaben') >= 500
      || (int) $rb->wert('SELECT COALESCE(SUM(LENGTH(inhalt)), 0) FROM rb_freigaben') + strlen($in) > 150000000) throw new Fehler('speicher_voll');
  if ((int) $rb->wert('SELECT COUNT(*) FROM rb_freigaben WHERE erstellt > ?', [$t - 3600000]) >= 30) throw new Fehler('zu_viele');
  $nid = bin2hex(random_bytes(12));
  $rb->q('INSERT INTO rb_freigaben (id, token_hash, inhalt, erstellt, geaendert, ablauf) VALUES (?, ?, ?, ?, ?, ?)', [$nid, $th, $in, $t, $t, $ab]);
  return $nid;
}
function f_rb_archiv_laden(RB $rb, array $a) {
  $tok = rb_str($a['p_token'] ?? '');
  if (!preg_match('/^[0-9a-f]{64}$/', $tok)) return [];
  return array_map(fn($r) => ['id' => $r['id'], 'jahr' => (int) $r['jahr'], 'inhalt' => $r['inhalt'], 'geaendert' => rb_iso((int) $r['geaendert'])],
    $rb->alle('SELECT id, jahr, inhalt, geaendert FROM rb_archiv WHERE arch_hash = ? ORDER BY jahr', [rb_h($tok)]));
}
function f_rb_archiv_loeschen(RB $rb, array $a) {
  return $rb->q('DELETE FROM rb_archiv WHERE id = ? AND arch_hash = ?', [rb_str($a['p_id'] ?? ''), rb_h(rb_str($a['p_token'] ?? ''))])->rowCount() > 0;
}
function f_rb_archiv_speichern(RB $rb, array $a) {
  $tok = rb_str($a['p_token'] ?? ''); $id = rb_str($a['p_id'] ?? ''); $j = rb_int($a['p_jahr'] ?? 0); $in = rb_str($a['p_inhalt'] ?? '');
  if (!preg_match('/^[0-9a-f]{64}$/', $tok)) throw new Fehler('token_ungueltig');
  if (!preg_match('/^[0-9a-f]{24,64}$/', $id)) throw new Fehler('id_ungueltig');
  if ($j < 2000 || $j > 2100) throw new Fehler('jahr_ungueltig');
  if (!str_starts_with($in, 'v1:') || strlen($in) > 3000000) throw new Fehler('zu_gross');
  $h = rb_h($tok); $t = rb_jetzt();
  $alt = $rb->eins('SELECT arch_hash, LENGTH(inhalt) AS n FROM rb_archiv WHERE id = ?', [$id]);
  if ($alt) {
    if (!hash_equals($alt['arch_hash'], $h)) throw new Fehler('nicht_erlaubt');
    if (strlen($in) > (int) $alt['n'] && !$rb->platzOk()) throw new Fehler('speicher_voll');
    $rb->q('UPDATE rb_archiv SET inhalt = ?, jahr = ?, geaendert = ? WHERE id = ?', [$in, $j, $t, $id]);
    return $id;
  }
  if (!$rb->platzOk()) throw new Fehler('speicher_voll');
  if ((int) $rb->wert('SELECT COUNT(*) FROM rb_archiv WHERE arch_hash = ?', [$h]) >= 300) throw new Fehler('archiv_voll');
  if ((int) $rb->wert('SELECT COALESCE(SUM(LENGTH(inhalt)), 0) FROM rb_archiv WHERE arch_hash = ?', [$h]) + strlen($in) > 30000000) throw new Fehler('archiv_voll');
  if ((int) $rb->wert('SELECT COUNT(*) FROM rb_archiv') >= 5000) throw new Fehler('speicher_voll');
  if ((int) $rb->wert('SELECT COUNT(*) FROM rb_archiv WHERE erstellt > ?', [$t - 3600000]) >= 60) throw new Fehler('zu_viele');
  $rb->q('INSERT INTO rb_archiv (id, arch_hash, jahr, inhalt, erstellt, geaendert) VALUES (?, ?, ?, ?, ?, ?)', [$id, $h, $j, $in, $t, $t]);
  return $id;
}
function f_ping(RB $rb, array $a) { return 'ok'; }

// =====================================================================
// Umzug von bjoevi.github.io nach wpkroadbook.de (ohne Anmeldung, 7 Tage gültig)
// =====================================================================
function f_umzug_speichern(RB $rb, array $a) {
  $t = rb_jetzt(); $rb->q('DELETE FROM umzug_pakete WHERE erstellt < ?', [$t - 7 * 86400000]);
  $id = rb_str($a['p_id'] ?? ''); $teil = rb_int($a['p_teil'] ?? -1); $anz = rb_int($a['p_anzahl'] ?? 0); $d = rb_str($a['p_daten'] ?? '');
  if (!preg_match('/^[0-9a-f]{24}$/', $id) || $anz < 1 || $anz > 80 || $teil < 0 || $teil >= $anz || !str_starts_with($d, 'v1:') || strlen($d) > 1500000) throw new Fehler('ungueltig');
  if (!$rb->platzOk() || (int) $rb->wert('SELECT COALESCE(SUM(LENGTH(daten)), 0) FROM umzug_pakete') + strlen($d) > 400000000) throw new Fehler('speicher_voll');
  if ($teil === 0 && !$rb->wert('SELECT 1 FROM umzug_pakete WHERE id = ?', [$id])) {
    if ((int) $rb->wert('SELECT COUNT(DISTINCT id) FROM umzug_pakete WHERE erstellt > ?', [$t - 3600000]) >= 40) throw new Fehler('zu_viele');
    $rb->grenze('umzug:' . $rb->ip(), 10, 3600000);
  }
  $rb->upsert('umzug_pakete', ['id', 'teil'], ['id' => $id, 'teil' => $teil, 'anzahl' => $anz, 'daten' => $d, 'erstellt' => $t]);
  return null;
}
function f_umzug_laden(RB $rb, array $a) {
  $r = $rb->eins('SELECT anzahl, daten FROM umzug_pakete WHERE id = ? AND teil = ? AND erstellt > ?', [rb_str($a['p_id'] ?? ''), rb_int($a['p_teil'] ?? 0), rb_jetzt() - 7 * 86400000]);
  return $r ? ['anzahl' => (int) $r['anzahl'], 'daten' => $r['daten']] : null;
}
function f_umzug_loeschen(RB $rb, array $a) { $rb->q('DELETE FROM umzug_pakete WHERE id = ?', [rb_str($a['p_id'] ?? '')]); return null; }

// =====================================================================
// Konto: Anmeldung (eigene, ohne Fremddienst) und verschlüsselte Sicherung
// Das Passwort verlässt das Gerät nie: Der Browser leitet daraus einen Anmeldewert ab,
// den der Server nur als Hash speichert, und getrennt davon den Schlüssel für die Daten.
// =====================================================================
function k_email($v): string {
  $e = strtolower(trim(rb_str($v)));
  if (strlen($e) > 254 || !filter_var($e, FILTER_VALIDATE_EMAIL)) throw new Fehler('email_ungueltig');
  return $e;
}
function k_pw($v): string {
  $p = rb_str($v);
  if (!preg_match('/^rb1\.[A-Za-z0-9_-]{43}$/', $p)) throw new Fehler('passwort_ungueltig');
  return $p;
}
function k_mail(RB $rb, string $an, string $betreff, string $text): void {
  $k = $rb->k;
  if (!empty($k['mail_datei'])) { file_put_contents($k['mail_datei'], json_encode(['an' => $an, 'betreff' => $betreff, 'text' => $text], JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX); return; }
  $von = $k['absender'] ?? 'roadbook@wpkroadbook.de'; $name = $k['absender_name'] ?? 'Roadbook Weihnachtspäckchenkonvoi';
  $kopf = implode("\r\n", ['From: ' . mb_encode_mimeheader($name, 'UTF-8', 'Q') . " <$von>", "Reply-To: $von", 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit', 'Auto-Submitted: auto-generated']);
  if (!mail($an, mb_encode_mimeheader($betreff, 'UTF-8', 'Q'), str_replace("\n", "\r\n", $text), $kopf, '-f' . $von)) throw new Fehler('mail_fehler', 502);
}
function k_code(RB $rb, string $nid, string $zweck, string $email): string {
  $c = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
  $rb->upsert('nutzer_codes', ['nutzer_id', 'zweck'], ['nutzer_id' => $nid, 'zweck' => $zweck, 'code_hash' => rb_h($email . '|' . $zweck . '|' . $c), 'gueltig_bis' => rb_jetzt() + 1800000, 'versuche' => 0]);
  return $c;
}
function k_code_pruefen(RB $rb, array $u, string $zweck, $code, bool $verbrauchen = true): void {
  $c = $rb->eins('SELECT * FROM nutzer_codes WHERE nutzer_id = ? AND zweck = ?', [$u['id'], $zweck]);
  if (!$c || (int) $c['gueltig_bis'] < rb_jetzt() || (int) $c['versuche'] >= 5) throw new Fehler('code_abgelaufen');
  if (!hash_equals($c['code_hash'], rb_h($u['email'] . '|' . $zweck . '|' . preg_replace('/\D/', '', rb_str($code))))) {
    $rb->q('UPDATE nutzer_codes SET versuche = versuche + 1 WHERE nutzer_id = ? AND zweck = ?', [$u['id'], $zweck]);
    throw new Fehler('code_falsch');
  }
  if ($verbrauchen) $rb->q('DELETE FROM nutzer_codes WHERE nutzer_id = ? AND zweck = ?', [$u['id'], $zweck]);
}
function k_sitzung(RB $rb, array $u): array {
  $tok = bin2hex(random_bytes(32)); $t = rb_jetzt();
  $rb->q('INSERT INTO sitzungen (token_hash, nutzer_id, erstellt, zuletzt) VALUES (?, ?, ?, ?)', [rb_h($tok), $u['id'], $t, $t]);
  $rb->q('DELETE FROM sitzungen WHERE nutzer_id = ? AND zuletzt < ?', [$u['id'], $t - 180 * 86400000]);
  return ['token' => $tok, 'email' => $u['email'], 'konto' => (bool) $rb->wert('SELECT 1 FROM konto WHERE nutzer_id = ?', [$u['id']])];
}
/** Angemeldeter Nutzer aus dem Sitzungsschlüssel */
function k_ich(RB $rb, ?string $tok): array {
  if (!$tok || !preg_match('/^[0-9a-f]{64}$/', $tok)) throw new Fehler('nicht_angemeldet', 401);
  $s = $rb->eins('SELECT * FROM sitzungen WHERE token_hash = ?', [rb_h($tok)]); $t = rb_jetzt();
  if (!$s || (int) $s['zuletzt'] < $t - 180 * 86400000) throw new Fehler('nicht_angemeldet', 401);
  if ((int) $s['zuletzt'] < $t - 86400000) $rb->q('UPDATE sitzungen SET zuletzt = ? WHERE token_hash = ?', [$t, $s['token_hash']]);
  $u = $rb->eins('SELECT * FROM nutzer WHERE id = ?', [$s['nutzer_id']]);
  if (!$u) throw new Fehler('nicht_angemeldet', 401);
  return $u;
}
const K_GRUSS = "\n\nRoadbook Weihnachtspäckchenkonvoi\nhttps://wpkroadbook.de\n\nDiese Nachricht wurde automatisch verschickt.";

function f_konto_registrieren(RB $rb, array $a) {
  $e = k_email($a['p_email'] ?? ''); $pw = k_pw($a['p_pw'] ?? '');
  $rb->grenze('reg-ip:' . $rb->ip(), 8, 3600000); $rb->grenze('reg-mail:' . rb_h($e), 3, 3600000);
  if (!$rb->platzOk()) throw new Fehler('speicher_voll');
  if (random_int(1, 10) === 1) foreach ($rb->alle('SELECT id FROM nutzer WHERE bestaetigt = 0 AND erstellt < ?', [rb_jetzt() - 7 * 86400000]) as $x)
    foreach (['nutzer_codes', 'nutzer'] as $tb) $rb->q("DELETE FROM $tb WHERE " . ($tb === 'nutzer' ? 'id' : 'nutzer_id') . ' = ?', [$x['id']]);
  $u = $rb->eins('SELECT * FROM nutzer WHERE email = ?', [$e]);
  if ($u && (int) $u['bestaetigt']) {
    k_mail($rb, $e, 'Du hast schon ein Roadbook-Konto', "Hallo,\n\nfür diese E-Mail-Adresse gibt es schon ein Konto im Roadbook. Melde dich einfach an. Wenn du dein Passwort vergessen hast, wähle beim Anmelden „Passwort vergessen“.\n\nWenn du das nicht warst, kannst du diese Nachricht ignorieren." . K_GRUSS);
    return ['ok' => true];
  }
  if ($u) $rb->q('UPDATE nutzer SET pw_hash = ? WHERE id = ?', [password_hash($pw, PASSWORD_DEFAULT), $u['id']]);
  else { $u = ['id' => bin2hex(random_bytes(16)), 'email' => $e]; $rb->q('INSERT INTO nutzer (id, email, pw_hash, bestaetigt, erstellt) VALUES (?, ?, ?, 0, ?)', [$u['id'], $e, password_hash($pw, PASSWORD_DEFAULT), rb_jetzt()]); }
  $c = k_code($rb, $u['id'], 'bestaetigen', $e);
  k_mail($rb, $e, 'Dein Bestätigungscode: ' . $c, "Hallo,\n\ndein Code zum Bestätigen deiner E-Mail-Adresse im Roadbook lautet:\n\n    $c\n\nGib ihn im Roadbook ein. Er gilt 30 Minuten.\n\nWenn du kein Konto angelegt hast, kannst du diese Nachricht ignorieren." . K_GRUSS);
  return ['ok' => true];
}
function f_konto_bestaetigen(RB $rb, array $a) {
  $e = k_email($a['p_email'] ?? ''); $rb->grenze('code-ip:' . $rb->ip(), 30, 900000);
  $u = $rb->eins('SELECT * FROM nutzer WHERE email = ?', [$e]);
  if (!$u) throw new Fehler('code_falsch');
  if (!(int) $u['bestaetigt']) { k_code_pruefen($rb, $u, 'bestaetigen', $a['p_code'] ?? ''); $rb->q('UPDATE nutzer SET bestaetigt = 1 WHERE id = ?', [$u['id']]); }
  else throw new Fehler('schon_bestaetigt');
  return k_sitzung($rb, $u);
}
function f_konto_code_neu(RB $rb, array $a) {
  $e = k_email($a['p_email'] ?? ''); $rb->grenze('reg-ip:' . $rb->ip(), 8, 3600000); $rb->grenze('reg-mail:' . rb_h($e), 3, 3600000);
  $u = $rb->eins('SELECT * FROM nutzer WHERE email = ? AND bestaetigt = 0', [$e]);
  if ($u) { $c = k_code($rb, $u['id'], 'bestaetigen', $e); k_mail($rb, $e, 'Dein Bestätigungscode: ' . $c, "Hallo,\n\ndein neuer Code zum Bestätigen deiner E-Mail-Adresse im Roadbook lautet:\n\n    $c\n\nEr gilt 30 Minuten." . K_GRUSS); }
  return ['ok' => true];
}
function f_konto_anmelden(RB $rb, array $a) {
  $e = k_email($a['p_email'] ?? ''); $pw = rb_str($a['p_pw'] ?? '');
  $rb->grenze('login-ip:' . $rb->ip(), 30, 900000); $rb->grenze('login-mail:' . rb_h($e), 10, 900000);
  $u = $rb->eins('SELECT * FROM nutzer WHERE email = ?', [$e]);
  if (!$u) { password_hash($pw, PASSWORD_DEFAULT); throw new Fehler('anmeldung_falsch', 401); }
  if (!password_verify($pw, $u['pw_hash'])) throw new Fehler('anmeldung_falsch', 401);
  if (!(int) $u['bestaetigt']) throw new Fehler('nicht_bestaetigt', 403);
  if (password_needs_rehash($u['pw_hash'], PASSWORD_DEFAULT)) $rb->q('UPDATE nutzer SET pw_hash = ? WHERE id = ?', [password_hash($pw, PASSWORD_DEFAULT), $u['id']]);
  return k_sitzung($rb, $u);
}
function f_konto_passwort_vergessen(RB $rb, array $a) {
  $e = k_email($a['p_email'] ?? ''); $rb->grenze('reset-ip:' . $rb->ip(), 8, 3600000); $rb->grenze('reset-mail:' . rb_h($e), 3, 3600000);
  $u = $rb->eins('SELECT * FROM nutzer WHERE email = ? AND bestaetigt = 1', [$e]);
  if ($u) { $c = k_code($rb, $u['id'], 'zuruecksetzen', $e); k_mail($rb, $e, 'Code für ein neues Passwort: ' . $c, "Hallo,\n\nmit diesem Code legst du im Roadbook ein neues Passwort fest:\n\n    $c\n\nEr gilt 30 Minuten. Deine gesicherten Daten bleiben nur mit deinem Wiederherstellungsschlüssel lesbar.\n\nWenn du das nicht angefordert hast, kannst du diese Nachricht ignorieren. Dein Passwort bleibt dann unverändert." . K_GRUSS); }
  return ['ok' => true];
}
/* Vor dem neuen Passwort: Mit gültigem Mail-Code den mit dem Wiederherstellungsschlüssel verpackten Datenschlüssel holen.
   Der Code bleibt dabei gültig, damit Passwort und Verpackung danach in einem Schritt wechseln. */
function f_konto_schluessel_lesen(RB $rb, array $a) {
  $e = k_email($a['p_email'] ?? ''); $rb->grenze('code-ip:' . $rb->ip(), 30, 900000);
  $u = $rb->eins('SELECT * FROM nutzer WHERE email = ? AND bestaetigt = 1', [$e]);
  if (!$u) throw new Fehler('code_falsch');
  k_code_pruefen($rb, $u, 'zuruecksetzen', $a['p_code'] ?? '', false);
  $k = $rb->eins('SELECT rec_salt, wrap_rec FROM konto WHERE nutzer_id = ?', [$u['id']]);
  return $k ?: null;
}
function f_konto_passwort_neu(RB $rb, array $a) {
  $e = k_email($a['p_email'] ?? ''); $pw = k_pw($a['p_pw'] ?? ''); $rb->grenze('code-ip:' . $rb->ip(), 30, 900000);
  $w = isset($a['p_wrap_pw']) && $a['p_wrap_pw'] !== null ? k_wraps($a, false)[0] : null;
  $u = $rb->eins('SELECT * FROM nutzer WHERE email = ? AND bestaetigt = 1', [$e]);
  if (!$u) throw new Fehler('code_falsch');
  k_code_pruefen($rb, $u, 'zuruecksetzen', $a['p_code'] ?? '', false);
  return $rb->tx(function () use ($rb, $u, $pw, $w) {
    if ($rb->q("DELETE FROM nutzer_codes WHERE nutzer_id = ? AND zweck = 'zuruecksetzen'", [$u['id']])->rowCount() < 1) throw new Fehler('code_abgelaufen');
    $rb->q('UPDATE nutzer SET pw_hash = ? WHERE id = ?', [password_hash($pw, PASSWORD_DEFAULT), $u['id']]);
    if ($w !== null) $rb->q('UPDATE konto SET wrap_pw = ?, geaendert = ? WHERE nutzer_id = ?', [$w, rb_jetzt(), $u['id']]);
    $rb->q('DELETE FROM sitzungen WHERE nutzer_id = ?', [$u['id']]);
    return k_sitzung($rb, $u);
  });
}
function f_konto_abmelden(RB $rb, array $a, array $u, string $tok) { $rb->q('DELETE FROM sitzungen WHERE token_hash = ?', [rb_h($tok)]); return null; }
function f_konto_ich(RB $rb, array $a, array $u) { return ['email' => $u['email'], 'konto' => (bool) $rb->wert('SELECT 1 FROM konto WHERE nutzer_id = ?', [$u['id']])]; }
function f_konto_lesen(RB $rb, array $a, array $u) {
  $k = $rb->eins('SELECT wrap_pw, rec_salt, wrap_rec FROM konto WHERE nutzer_id = ?', [$u['id']]);
  return $k ?: null;
}
function k_wraps(array $a, bool $rec = true): array {
  $w = rb_str($a['p_wrap_pw'] ?? ''); $s = rb_str($a['p_rec_salt'] ?? ''); $r = rb_str($a['p_wrap_rec'] ?? '');
  if (strlen($w) < 20 || strlen($w) > 400 || ($rec && (strlen($s) < 16 || strlen($s) > 64 || strlen($r) < 20 || strlen($r) > 400))) throw new Fehler('ungueltig');
  return [$w, $s, $r];
}
function f_konto_anlegen(RB $rb, array $a, array $u) {
  [$w, $s, $r] = k_wraps($a); if (!$rb->platzOk()) throw new Fehler('speicher_voll'); $t = rb_jetzt();
  if (!$rb->neu('konto', ['nutzer_id' => $u['id'], 'wrap_pw' => $w, 'rec_salt' => $s, 'wrap_rec' => $r, 'erstellt' => $t, 'geaendert' => $t])) throw new Fehler('vorhanden');
  return null;
}
function f_konto_passwort(RB $rb, array $a, array $u) {
  [$w] = k_wraps($a, false); k_hat($rb, $u);
  $rb->q('UPDATE konto SET wrap_pw = ?, geaendert = ? WHERE nutzer_id = ?', [$w, rb_jetzt(), $u['id']]);
  return null;
}
function f_konto_passwort_aendern(RB $rb, array $a, array $u, string $tok) {
  if (!password_verify(rb_str($a['p_pw_alt'] ?? ''), $u['pw_hash'])) throw new Fehler('anmeldung_falsch', 401);
  $neu = k_pw($a['p_pw'] ?? ''); [$w] = k_wraps($a, false);
  $rb->tx(function () use ($rb, $u, $neu, $w, $tok) {
    $rb->q('UPDATE nutzer SET pw_hash = ? WHERE id = ?', [password_hash($neu, PASSWORD_DEFAULT), $u['id']]);
    $rb->q('UPDATE konto SET wrap_pw = ?, geaendert = ? WHERE nutzer_id = ?', [$w, rb_jetzt(), $u['id']]);
    $rb->q('DELETE FROM sitzungen WHERE nutzer_id = ? AND token_hash <> ?', [$u['id'], rb_h($tok)]);
  });
  return null;
}
function f_konto_zuruecksetzen(RB $rb, array $a, array $u) {
  [$w, $s, $r] = k_wraps($a); $t = rb_jetzt();
  $rb->tx(function () use ($rb, $u, $w, $s, $r, $t) {
    $rb->q('DELETE FROM konto_staende WHERE nutzer_id = ?', [$u['id']]);
    $rb->q('DELETE FROM konto_dateien WHERE nutzer_id = ?', [$u['id']]);
    $rb->upsert('konto', ['nutzer_id'], ['nutzer_id' => $u['id'], 'wrap_pw' => $w, 'rec_salt' => $s, 'wrap_rec' => $r, 'erstellt' => $t, 'geaendert' => $t]);
  });
  return null;
}
function k_hat(RB $rb, array $u): void { if (!$rb->wert('SELECT 1 FROM konto WHERE nutzer_id = ?', [$u['id']])) throw new Fehler('kein_konto'); }
function f_konto_stand_speichern(RB $rb, array $a, array $u) {
  $g = rb_str($a['p_geraet'] ?? ''); $kopf = rb_str($a['p_kopf'] ?? ''); $in = rb_str($a['p_inhalt'] ?? '');
  if (!preg_match('/^[0-9a-f]{32}$/', $g) || !str_starts_with($kopf, 'v1:') || strlen($kopf) > 4000) throw new Fehler('ungueltig');
  if (!str_starts_with($in, 'v1:') || strlen($in) > 8000000) throw new Fehler('zu_gross');
  $refs = null;
  if (isset($a['p_dateien']) && is_array($a['p_dateien'])) {
    $refs = [];
    foreach ($a['p_dateien'] as $x) { $x = rb_str($x); if (preg_match('/^[bf]-[A-Za-z0-9_.-]{1,80}$/', $x)) $refs[$x] = 1; }
    if (count($refs) > 5000) throw new Fehler('zu_viele');
    $refs = json_encode(array_keys($refs));
  }
  k_hat($rb, $u); $t = rb_jetzt();
  $iso = $rb->tx(function () use ($rb, $u, $g, $kopf, $in, $t, $refs) {
    $n = $rb->wert('SELECT LENGTH(inhalt) FROM konto_staende WHERE nutzer_id = ? AND geraet = ?', [$u['id'], $g]);
    if ($n === null) {
      if (!$rb->platzOk()) throw new Fehler('speicher_voll');
      $alt = $rb->alle('SELECT geraet FROM konto_staende WHERE nutzer_id = ? ORDER BY geaendert DESC', [$u['id']]);
      foreach (array_slice($alt, 7) as $x) $rb->q('DELETE FROM konto_staende WHERE nutzer_id = ? AND geraet = ?', [$u['id'], $x['geraet']]);
    } elseif (strlen($in) > (int) $n && !$rb->platzOk()) throw new Fehler('speicher_voll');
    $rb->upsert('konto_staende', ['nutzer_id', 'geraet'], ['nutzer_id' => $u['id'], 'geraet' => $g, 'kopf' => $kopf, 'inhalt' => $in, 'refs' => $refs, 'geaendert' => $t]);
    return rb_iso($t);
  });
  if ($refs !== null) k_aufraeumen($rb, $u['id'], $t);
  return $iso;
}
/* Anhänge, auf die kein gesicherter Gerätestand mehr verweist, werden nach sechs Stunden entfernt.
   Die Kennungen sind zufällige Werte der App und verraten keinen Inhalt. */
function k_aufraeumen(RB $rb, string $uid, int $t): void {
  $alle = [];
  foreach ($rb->alle('SELECT refs FROM konto_staende WHERE nutzer_id = ?', [$uid]) as $r) {
    if ($r['refs'] === null) return;
    foreach ((array) json_decode($r['refs'], true) as $x) $alle[$x] = 1;
  }
  foreach ($rb->alle('SELECT id, MAX(erstellt) AS e FROM konto_dateien WHERE nutzer_id = ? GROUP BY id', [$uid]) as $f)
    if (!isset($alle[$f['id']]) && (int) $f['e'] < $t - 21600000) $rb->q('DELETE FROM konto_dateien WHERE nutzer_id = ? AND id = ?', [$uid, $f['id']]);
}
function f_konto_staende(RB $rb, array $a, array $u) {
  return array_map(fn($r) => ['geraet' => $r['geraet'], 'kopf' => $r['kopf'], 'groesse' => (int) $r['n'], 'geaendert' => rb_iso((int) $r['geaendert'])],
    $rb->alle('SELECT geraet, kopf, LENGTH(inhalt) AS n, geaendert FROM konto_staende WHERE nutzer_id = ? ORDER BY geaendert DESC', [$u['id']]));
}
function f_konto_stand_laden(RB $rb, array $a, array $u) {
  $v = $rb->wert('SELECT inhalt FROM konto_staende WHERE nutzer_id = ? AND geraet = ?', [$u['id'], rb_str($a['p_geraet'] ?? '')]);
  return $v === null ? null : (string) $v;
}
function f_konto_stand_loeschen(RB $rb, array $a, array $u) { $rb->q('DELETE FROM konto_staende WHERE nutzer_id = ? AND geraet = ?', [$u['id'], rb_str($a['p_geraet'] ?? '')]); return null; }
function f_konto_dateien_liste(RB $rb, array $a, array $u) {
  return array_map(fn($r) => ['id' => $r['id'], 'anzahl' => (int) $r['anzahl'], 'teile' => (int) $r['teile']],
    $rb->alle('SELECT id, MAX(anzahl) AS anzahl, COUNT(*) AS teile FROM konto_dateien WHERE nutzer_id = ? GROUP BY id', [$u['id']]));
}
function f_konto_datei_speichern(RB $rb, array $a, array $u) {
  $id = rb_str($a['p_id'] ?? ''); $teil = rb_int($a['p_teil'] ?? -1); $anz = rb_int($a['p_anzahl'] ?? 0); $d = rb_str($a['p_daten'] ?? '');
  if (!preg_match('/^[bf]-[A-Za-z0-9_.-]{1,80}$/', $id) || $anz < 1 || $anz > 40 || $teil < 0 || $teil >= $anz || $d === '' || strlen($d) > 1500000) throw new Fehler('ungueltig');
  k_hat($rb, $u);
  if (!$rb->platzOk()) throw new Fehler('speicher_voll');
  if ((int) $rb->wert('SELECT COALESCE(SUM(LENGTH(daten)), 0) FROM konto_dateien WHERE nutzer_id = ?', [$u['id']]) + strlen($d) > 150000000) throw new Fehler('zu_gross');
  if ($teil === 0 && (int) $rb->wert('SELECT COUNT(DISTINCT id) FROM konto_dateien WHERE nutzer_id = ?', [$u['id']]) >= 3000) throw new Fehler('zu_viele');
  $rb->upsert('konto_dateien', ['nutzer_id', 'id', 'teil'], ['nutzer_id' => $u['id'], 'id' => $id, 'teil' => $teil, 'anzahl' => $anz, 'daten' => $d, 'erstellt' => rb_jetzt()]);
  return null;
}
function f_konto_datei_laden(RB $rb, array $a, array $u) {
  $v = $rb->wert('SELECT daten FROM konto_dateien WHERE nutzer_id = ? AND id = ? AND teil = ?', [$u['id'], rb_str($a['p_id'] ?? ''), rb_int($a['p_teil'] ?? 0)]);
  return $v === null ? null : (string) $v;
}
function f_konto_datei_loeschen(RB $rb, array $a, array $u) { $rb->q('DELETE FROM konto_dateien WHERE nutzer_id = ? AND id = ?', [$u['id'], rb_str($a['p_id'] ?? '')]); return null; }
function f_konto_loeschen(RB $rb, array $a, array $u) {
  $rb->tx(function () use ($rb, $u) {
    foreach (['konto_staende', 'konto_dateien', 'konto', 'sitzungen', 'nutzer_codes'] as $t) $rb->q("DELETE FROM $t WHERE nutzer_id = ?", [$u['id']]);
    $rb->q('DELETE FROM nutzer WHERE id = ?', [$u['id']]);
  });
  return null;
}

// =====================================================================
// Aufruf: POST {"f": Funktion, "a": {Argumente}, "t": Sitzungsschlüssel}
// =====================================================================
const RB_OFFEN = ['ping', 'mappe_anlegen', 'mappe_beenden', 'mappe_datei_laden', 'mappe_datei_loeschen', 'mappe_datei_speichern', 'mappe_laden',
  'mappe_rolle', 'mappe_rollen_an', 'mappe_speichern', 'mappe_status', 'mappe_versionen', 'mappe_zugaenge', 'mappe_zugang_anlegen',
  'mappe_zugang_pflicht', 'mappe_zugang_wechseln', 'mappe_zugang_widerrufen', 'mappe_puls', 'rb_freigabe_laden', 'rb_freigabe_loeschen',
  'rb_freigabe_speichern', 'rb_archiv_laden', 'rb_archiv_loeschen', 'rb_archiv_speichern', 'umzug_speichern', 'umzug_laden', 'umzug_loeschen'];
const RB_ANMELDUNG = ['konto_registrieren', 'konto_bestaetigen', 'konto_code_neu', 'konto_anmelden', 'konto_passwort_vergessen', 'konto_schluessel_lesen', 'konto_passwort_neu'];
const RB_KONTO = ['konto_abmelden', 'konto_ich', 'konto_lesen', 'konto_anlegen', 'konto_passwort', 'konto_passwort_aendern', 'konto_zuruecksetzen',
  'konto_stand_speichern', 'konto_staende', 'konto_stand_laden', 'konto_stand_loeschen', 'konto_dateien_liste', 'konto_datei_speichern',
  'konto_datei_laden', 'konto_datei_loeschen', 'konto_loeschen'];

function rb_antwort(int $status, array $body): void {
  http_response_code($status);
  header('Content-Type: application/json; charset=utf-8');
  header('Cache-Control: no-store');
  header('X-Content-Type-Options: nosniff');
  echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
}

function rb_bearbeiten(array $konfig): void {
  $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
  $fremd = $konfig['urspruenge'] ?? ['https://wpkroadbook.de', 'https://www.wpkroadbook.de', 'https://bjoevi.github.io'];
  $eigen = $konfig['eigene_urspruenge'] ?? ['https://wpkroadbook.de', 'https://www.wpkroadbook.de'];
  if ($origin !== '' && in_array($origin, $fremd, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Max-Age: 86400');
  }
  if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); return; }
  if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { rb_antwort(405, ['error' => ['message' => 'nur_post']]); return; }
  if ($origin !== '' && !in_array($origin, $fremd, true)) { rb_antwort(403, ['error' => ['message' => 'herkunft_unbekannt']]); return; }
  $len = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
  if ($len > 16 * 1048576) { rb_antwort(413, ['error' => ['message' => 'zu_gross']]); return; }
  $body = json_decode((string) file_get_contents('php://input', false, null, 0, 16 * 1048576 + 1), true);
  if (!is_array($body) || !is_string($body['f'] ?? null)) { rb_antwort(400, ['error' => ['message' => 'ungueltig']]); return; }
  $f = $body['f']; $a = is_array($body['a'] ?? null) ? $body['a'] : [];
  $konto = in_array($f, RB_KONTO, true); $anm = in_array($f, RB_ANMELDUNG, true);
  if (!$konto && !$anm && !in_array($f, RB_OFFEN, true)) { rb_antwort(404, ['error' => ['message' => 'unbekannte_funktion']]); return; }
  // Konto und Anmeldung nur von der eigenen Adresse
  if (($konto || $anm) && $origin !== '' && !in_array($origin, $eigen, true)) { rb_antwort(403, ['error' => ['message' => 'nur_auf_wpkroadbook_de']]); return; }
  try {
    $rb = new RB($konfig);
    $fn = 'f_' . $f;
    if ($konto) { $tok = rb_str($body['t'] ?? ''); $u = k_ich($rb, $tok); $data = $fn($rb, $a, $u, $tok); }
    else $data = $fn($rb, $a);
    rb_antwort(200, ['data' => $data]);
  } catch (Fehler $e) {
    rb_antwort($e->status, ['error' => ['message' => $e->getMessage(), 'code' => 'RB' . $e->status]]);
  } catch (Throwable $e) {
    error_log('Roadbook: ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    rb_antwort(500, ['error' => ['message' => 'serverfehler', 'code' => 'RB500']]);
  }
}
