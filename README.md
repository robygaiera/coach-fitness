# FitBrah

Web app leggera (un solo file HTML più carattere e icone, dati sul dispositivo) che genera allenamenti su misura in base a obiettivo, tempo, luogo e attrezzatura — con diario/progressione e timer. Da versione 14 c'è **una sola app** per entrambe le persone: ognuna la usa sul proprio telefono.

- **index.html** — pagina d'ingresso: reindirizza subito ad `app.html` (con un collegamento di riserva se JavaScript è spento).
- **app.html** — l'app unica: allenamento, diario e timer. I dati restano sul dispositivo (localStorage, chiavi senza prefisso).
- **app-lei.html** — non è più un'app: è la pagina di passaggio per chi aveva l'icona della vecchia app separata sul telefono. Alla prima apertura copia i dati salvati con prefisso `F_` nelle chiavi normali (diario, record, peso, impostazioni, seduta in corso e timer, così come sono, senza modificarli), verifica che la copia sia riuscita e poi apre `app.html`. Le vecchie chiavi `F_` non vengono mai cancellate e restano come copia di sicurezza. Se ci sono già dati veri nell'app aggiornata, la pagina chiede quale copia tenere e salva quella sostituita con prefisso `bak14_`. Se una scrittura non riesce (per esempio spazio pieno), ripristina i dati com'erano e mostra un pulsante **Riprova**. Alle aperture successive va dritta ad `app.html`. `app.html` da sola non avvia mai questa migrazione.
- **sw.js**, **manifest.webmanifest**, **icons/** — servono all'avviso di fine recupero a schermo bloccato (da versione 15). `sw.js` mostra solo le notifiche: nessuna cache.
- **fonts/** — carattere Urbanist (licenza SIL Open Font License, in `fonts/OFL.txt`), usato dalla grafica introdotta con la versione 16. `logo.woff2` è Shrikhand (stessa licenza, in `fonts/OFL-Shrikhand.txt`), ridotto alle sole lettere del logo FitBrah.

**Avviso a schermo bloccato** — si attiva dal timer con la freccia → **Avviso a schermo bloccato** (su iPhone: iOS 16.4 o successivo, app aperta dall'icona sulla Home). A ogni recupero l'app manda a un piccolo servizio su Cloudflare soltanto l'indirizzo per le notifiche del telefono e i secondi mancanti; il servizio invia l'avviso alla fine. Serve la rete. Se `PUSH_API` o `PUSH_VAPID` in `app.html` sono vuote, la funzione resta nascosta.

I dati (diario, peso) restano sul dispositivo (localStorage). Da *Diario → Esporta* si salva un backup su file.
