# GRAFIT.

Web app leggera (un solo file HTML più carattere e icone, dati sul dispositivo) che genera allenamenti su misura in base a obiettivo, tempo, luogo e attrezzatura — con diario/progressione e timer. Da versione 14 c'è **una sola app** per entrambe le persone: ognuna la usa sul proprio telefono.

- **index.html** — pagina d'ingresso: reindirizza subito ad `app.html` (con un collegamento di riserva se JavaScript è spento).
- **app.html** — l'app unica: allenamento, diario e timer. I dati restano sul dispositivo (localStorage, chiavi senza prefisso).
- **sw.js**, **manifest.webmanifest**, **icons/** — servono all'avviso di fine recupero a schermo bloccato (da versione 15). Da versione 0.300 `sw.js` tiene anche una copia dell'app per aprirla senza rete: con internet arriva sempre la versione nuova.
- **fonts/** — carattere Urbanist (licenza SIL Open Font License, in `fonts/OFL.txt`), usato dalla grafica introdotta con la versione 16. `grafit.woff2` è Unbounded (stessa licenza, in `fonts/OFL-Unbounded.txt`), ridotto alle sole lettere del logo GRAFIT.

Dalla 0.26 (che segue la 25) le versioni si numerano 0.xx.

**Avviso a schermo bloccato** — si attiva dal timer con la freccia → **Avviso a schermo bloccato** (su iPhone: iOS 16.4 o successivo, app aperta dall'icona sulla Home). A ogni recupero l'app manda a un piccolo servizio su Cloudflare soltanto l'indirizzo per le notifiche del telefono e i secondi mancanti; il servizio invia l'avviso alla fine. Serve la rete. Se `PUSH_API` o `PUSH_VAPID` in `app.html` sono vuote, la funzione resta nascosta.

I dati (diario, peso) restano sul dispositivo (localStorage). Da *Diario → Esporta* si salva un backup su file.
