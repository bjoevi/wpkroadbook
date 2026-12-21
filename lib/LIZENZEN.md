# Mitgelieferte Bibliotheken

Diese Dateien liefert das Roadbook selbst aus, damit kein fremder Server Programmcode in die App einspielen kann. Sie sind unverändert. Die SHA-256-Prüfsummen stimmen mit den Angaben von jsDelivr überein (SheetJS: offizielles SheetJS-CDN).

| Datei | Bibliothek | Version | Lizenz | Quelle |
|---|---|---|---|---|
| supabase.js | @supabase/supabase-js (UMD) | 2.118.0 | MIT | cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/dist/umd/supabase.js |
| xlsx.full.min.js | SheetJS Community Edition | 0.20.3 | Apache-2.0 | cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js |
| tesseract.min.js | tesseract.js | 5.1.1 | Apache-2.0 | cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js |
| tesseract.worker.min.js | tesseract.js (Worker) | 5.1.1 | Apache-2.0 | cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js |
| pdf.min.js | pdfjs-dist (legacy, Modul) | 6.2.108 | Apache-2.0 | cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/pdf.min.mjs |
| pdf.worker.min.js | pdfjs-dist (legacy, Worker) | 6.2.108 | Apache-2.0 | cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/pdf.worker.min.mjs |

Die Sprachdaten und der Rechenkern der Texterkennung (tesseract.js-core, @tesseract.js-data) lädt der Worker beim ersten Gebrauch in fester Version von jsDelivr. Der Service Worker speichert sie danach für die Nutzung ohne Internet.

SHA-256 (Base64):

- supabase.js: 7jvo3hkrl8sdc9HpXWuCux9rZYwPl8TvdX/DMZlu09M=
- xlsx.full.min.js: zAFRMKqFIefwiPiImOupSczcv7ON8L0Sm0S3Jzw6b0E=
- tesseract.min.js: qOKZGNCYsrBuEBK9rv+0rsBEXF1WVHCQI+C9H0QqgOg=
- tesseract.worker.min.js: rKEiljn8mQfYb5boJZVaK3xXFtF/O8Os1x+cerZhgfw=
- pdf.min.js: n6sMkQvxSEg1xcKuto9+s9/Of560NaAEUmxa+G1wiQw=
- pdf.worker.min.js: vA0biOoLZhlrHTalisJDxtkq3+clYk4qn904G9+O9DQ=
