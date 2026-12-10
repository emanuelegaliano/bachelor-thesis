// Copyright (c) 2026 Emanuele Galiano. Licensed under CC BY-NC-ND 4.0, see LICENSE.
// configurazione della versione web (texweb)
export default {
  main: 'finale.tex',
  title: 'Inferenza di DAG di dipendenza da osservazioni di co-occorrenza',
  author: 'Emanuele Galiano',
  // le segnalazioni dal pulsante «Segnala un errore» finiscono nelle issue di questa repo
  repository: 'emanuelegaliano/bachelor-thesis',
  // logo del gruppo di ricerca nella home; nel PDF è sotto l'abstract (file escluso dal sito)
  logo: 'images/Co-AI_logo.png',
  // relatore e correlatore nella home
  credits: [
    { role: 'Relatore', name: 'Prof. Antonino Furnari', url: 'https://antoninofurnari.github.io' },
    { role: 'Correlatore', name: 'Dr. Luigi Seminara', url: 'https://seminaraluigi.altervista.org' },
  ],
  exclude: ['parts/misc/logo_coai'],
  // tema scuro con i colori della tesi (bordeaux, tan, ash grey, light blue) su un grigio caldo
  theme: {
    dark: {
      bg: '#1e1a1b', surface: '#2a2425', rule: '#463c3e',
      accent: '#e0a3ab', 'accent-soft': '#e8b9bf',
      obs: 'thesisTan', lemma: 'thesisGreen', fig: 'thesisBlue', ex: '#bfaeb0',
    },
  },
};
