<?php
declare(strict_types=1);
/* Einstieg der Roadbook-Schnittstelle. Zugangsdaten stehen in konfig.php (nicht im Repository). */
ini_set('display_errors', '0');
require __DIR__ . '/rb.php';
$pfad = null;
foreach ([dirname(__DIR__, 2) . '/roadbook-konfig.php', __DIR__ . '/konfig.php'] as $p) { if (is_file($p)) { $pfad = $p; break; } }
if ($pfad === null) { rb_antwort(503, ['error' => ['message' => 'nicht_eingerichtet', 'code' => 'RB503']]); exit; }
rb_bearbeiten(require $pfad);
