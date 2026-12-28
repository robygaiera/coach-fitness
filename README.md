# GRAFIT.

Web app leggera (un solo file HTML più carattere e icone, dati sul dispositivo) che genera allenamenti su misura in base a obiettivo, tempo, luogo e attrezzatura — con diario/progressione e timer. Da versione 14 c'è **una sola app** per entrambe le persone: ognuna la usa sul proprio telefono.

- **index.html** — pagina d'ingresso: reindirizza subito ad `app.html` (con un collegamento di riserva se JavaScript è spento).
- **app.html** — l'app unica: allenamento, diario e timer. I dati restano sul dispositivo (localStorage, chiavi senza prefisso).
- **manifest.webmanifest**, **icons/** — nome e icona sulla Home.
- **sw.js** — tiene una copia dell'app sul telefono: dopo la prima apertura con internet si apre anche senza rete. Nessun servizio esterno.
- **fonts/** — carattere Urbanist (licenza SIL Open Font License, in `fonts/OFL.txt`), usato dalla grafica introdotta con la versione 16. `grafit.woff2` è Unbounded (stessa licenza, in `fonts/OFL-Unbounded.txt`), ridotto alle sole lettere del logo GRAFIT.

Dalla 0.26 (che segue la 25) le versioni si numerano 0.xx.

I dati (diario, peso) restano sul dispositivo (localStorage). Da *Diario → Esporta* si salva un backup su file.
