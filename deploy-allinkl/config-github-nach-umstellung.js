/*
  Konfiguration der alten Adresse bjoevi.github.io NACH der Umstellung (Schritt 4 der Anleitung).
  Die alte Adresse nutzt dann ebenfalls den Server auf wpkroadbook.de und bietet den Umzug an.
  Die App spricht nur mit der eigenen Schnittstelle unter /api/. Hier steht kein Geheimnis:
  Datenbank-Zugang und Mail-Absender liegen ausschließlich in roadbook-konfig.php auf dem Server.
*/
window.ROADBOOK_CONFIG = {
  api: "https://wpkroadbook.de/api/",
  planerEmail: "roadbook-planung@wpk-ggmbh.de",
  teamEmail: "roadbook-team@wpk-ggmbh.de"
};
