<?php
/*
  Vorlage für die Zugangsdaten der Roadbook-Schnittstelle.
  1. Diese Datei als konfig.php in denselben Ordner (api/) kopieren
     oder als roadbook-konfig.php eine Ebene über dem Webordner ablegen (noch sicherer).
  2. Die Werte der MySQL-Datenbank aus dem KAS von ALL-INKL eintragen.
  3. konfig.php niemals ins Repository oder in einen Chat geben.
*/
return [
  // KAS → Datenbanken: Datenbankname = Benutzername (z. B. d0123456), Server meist localhost
  'dsn'        => 'mysql:host=localhost;dbname=DATENBANKNAME;charset=utf8mb4',
  'benutzer'   => 'DATENBANKBENUTZER',
  'passwort'   => 'DATENBANKPASSWORT',

  // Absender für Bestätigungs- und Passwort-Codes (Postfach im KAS anlegen)
  'absender'      => 'roadbook@wpkroadbook.de',
  'absender_name' => 'Roadbook Weihnachtspäckchenkonvoi',

  // Obergrenze für den gesamten Datenbank-Speicher in MB
  'speicher_max_mb' => 4000,

  // Adressen, von denen die App die Schnittstelle nutzen darf
  'urspruenge'        => ['https://wpkroadbook.de', 'https://www.wpkroadbook.de', 'https://bjoevi.github.io'],
  'eigene_urspruenge' => ['https://wpkroadbook.de', 'https://www.wpkroadbook.de'],

  // Nur für die einmalige Übernahme aus Supabase (danach wieder leeren):
  // Supabase → Project Settings → API Keys → secret / service_role
  'supabase_url'      => '',
  'supabase_schluessel' => '',
  'uebernahme_passwort' => '',
];
