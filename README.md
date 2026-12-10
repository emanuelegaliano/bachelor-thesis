# Inferenza di DAG di dipendenza da osservazioni di co-occorrenza

Tesi di laurea triennale in Informatica, Università di Catania (Dipartimento di Matematica e Informatica). Relatore: Prof. Antonino Furnari.

Il PDF compilato è [`finale.pdf`](finale.pdf).

Comandi da usare:
- `make` per compilare i sorgenti latex
- `make clean` per pulire
- `make web` per generare la versione web in `out/web`
- `make web-dev` per la versione web con server di sviluppo (http://localhost:5180), che si aggiorna a ogni salvataggio
- `make web-check` per controllare i sorgenti senza generare niente

A ogni push su `main` la GitHub Action in `.github/workflows/web.yml` compila il PDF e la versione web e li pubblica su GitHub Pages (in Settings → Pages la sorgente deve essere «GitHub Actions»). Il PDF è anche nel sito, come `Galiano_Tesi_Triennale.pdf`.

La versione web usa [texweb](https://github.com/emanuelegaliano/texweb), da clonare accanto a questa repo (`../texweb`, con `npm install`). Se è altrove: `make web TEXWEB=/percorso/di/texweb/bin/texweb.js`.
