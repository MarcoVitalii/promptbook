# Come iniziare uno spettacolo dal testo dell'autore

Hai il copione come file di Word o di testo e lo vuoi in un copione di scena, salvato come file spettacolo, pronto per i cue.

## Prima di cominciare

- Chrome o Edge su un computer. Gli altri browser aprono lo strumento e un file spettacolo, ma salvi scaricando tu il file ([Spostare e fare copie](12-move-and-back-up.md)).
- Il copione come testo che puoi copiare. Da Word: seleziona tutto, copia.

## Passi

1. **Apri `promptbook.html`** e premi **Inizia incollando il testo**. Il quaderno si apre in **Scrivi**, su un riquadro vuoto, con **Sintassi** accanto che mostra la forma attesa.
2. **Incolla il copione** nel riquadro. Non sistemare prima il copione, incollalo com'è. Dopo una breve pausa è nello spettacolo.
3. **Salvalo subito come file:** **☰** → **Salva come file spettacolo…**, scegli un posto e un nome. Finché non lo fai, lo spettacolo vive solo in questo browser e non ha cronologia. Ora lo stato accanto al titolo dice **Salvato** e l'ora; da qui in poi il salvataggio è automatico.
4. **Apri Rivedi** (il pulsante **Rivedi**, o V). Il numero sul pulsante conta ciò che va guardato. Scorrilo; ogni voce porta al suo punto:
   - **Righe non riconosciute**: testo che lo strumento non ha saputo leggere come battuta, azione o titolo. Di solito una battuta con il nome in minuscolo, o una didascalia senza parentesi. Correggila nel riquadro: `NOME: testo` per una battuta, `(testo)` per un'azione. A una riga che continua la battuta sopra basta togliere la riga vuota che le separa.
   - **Personaggi**: ogni nome con il numero delle sue battute. Un nome che parla una volta sola è spesso un refuso (`MARCO` e `MARC0`) o un'azione letta come battuta.
5. **Dai allo spettacolo titolo e personaggi.** Metti questo proprio in cima al riquadro:

   ```
   ---
   titolo: Il mare
   autore: Nome Cognome
   personaggi:
     - ANNA/A - la figlia
     - MARCO/M - il pescatore
     - IL GUARDIANO
   ---
   ```

   Il copione ha ora un frontespizio e una pagina dei personaggi. Rivedi ti dice anche chi parla senza essere in elenco, e chi è in elenco e non parla mai. Un alias (`A` per `ANNA`) permette all'autore di continuare a scrivere i nomi brevi.
6. **Imposta i reparti:** **☰** → **Impostazioni…**. Ci sono Luci, Audio, Video e Da fare. Cambia sigle, nomi e colori in quelli che usa la tua compagnia, e aggiungi ciò che manca (macchinisti, attrezzeria). Fallo adesso: cambiare una sigla più tardi non riscrive i cue già messi sotto quella vecchia.
7. **Salva una prima revisione:** **☰** → **Cronologia…**, dalle un nome (per esempio «Come ricevuto dall'autore»), **Salva revisione**. È il testo prima che tu lo toccassi, e il punto da cui può partire ogni confronto futuro.

## Che cosa hai

Un file spettacolo con il copione impaginato come verrà stampato, un Rivedi pulito e una prima revisione. Poi: [Mettere i cue](03-cue-the-script.md).

## Se qualcosa non va

- **Pagine intere sono «non riconosciute».** Probabilmente i nomi non sono in maiuscolo. Lo strumento prende `NOME:` come battuta solo quando il nome non ha lettere minuscole. Chiedi all'autore i nomi in maiuscolo, o correggili con trova e sostituisci in un editor prima di incollare.
- **Una battuta ha inghiottito la successiva.** Una riga che non comincia con `NOME:` continua il blocco sopra. Rimetti nome e due punti.
- **Un atto non comincia su una pagina nuova.** Al suo titolo serve `#` davanti, o una delle parole che lo strumento conosce (ATTO, SCENA, PROLOGO e le forme inglesi) a inizio riga.
- **«Questo browser non può scrivere da solo nel file dello spettacolo.»** Non sei in Chrome o Edge. Lavora come sempre, poi premi **Scarica il file spettacolo** nel Menu o nella fascia; finché non lo fai, le modifiche sono solo in questo browser.

Le forme esatte che lo strumento legge sono nel [Riferimento](../reference.md#scrivere-il-copione).
