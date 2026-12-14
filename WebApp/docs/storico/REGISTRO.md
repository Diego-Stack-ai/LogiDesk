# Registro storico documentale

- Stato: CANONICO PER LO STORICO
- Ultimo aggiornamento: 2026-11-02

## Regola

Il registro descrive sostituzioni, archiviazioni e cambi di autorità. Non contiene lo stato corrente del prodotto.

## Eventi

### 2026-11-02 — Avvio della revisione straordinaria

- adottata la logica documentale ispirata a Codici e Password;
- introdotte sedi separate per stato, decisioni, programma e incarico;
- classificati 39 Markdown preesistenti;
- creati manifesto e controllo locale;
- preservati tutti i file preesistenti;
- nessun documento archiviato;
- nessun runtime o dato modificato.

### 2026-11-02 — Nuova porta d'ingresso

README.md rimane l'ingresso breve del repository e indirizza a docs/LEGGIMI.md, che diventa la porta d'ingresso operativa della documentazione. PROJECT_MANIFEST.md conserva l'autorità su identità e visione, non sullo stato verificato.

### 2026-11-02 — Consolidamento delle regole di dominio

- acquisite le decisioni del proprietario su azienda, committenti, punti, viaggi, costi, importazioni, fatturazione, tempi e contatti;
- create quattro sedi canoniche in `docs/regole/`;
- portato il manifesto da 49 a 53 Markdown registrati;
- mantenute esplicite sei decisioni ancora aperte;
- nessun documento precedente archiviato e nessun runtime modificato.

### 2026-11-02 — Chiusura delle sei decisioni trasversali

- approvata la gerarchia logica Storage Azienda/Committente/Data/Tipo;
- approvato il modulo tariffario unico e versionato;
- definito il nuovo storico per Azienda e l'uso temporaneo dei dati reali precedenti come confronto;
- definito il gate di normalizzazione di punti e articoli prima dell'output finale;
- definito il link vivo con viaggio pianificato ed eseguito separati;
- approvati principi di ruoli configurabili e accessi esterni circoscritti;
- ridotte da sei a tre le decisioni tecniche/dettagliate ancora aperte.

## Archiviazioni

Nessun documento Markdown è stato archiviato. Il punto 6 del programma non è stato eseguito perché richiede consolidamento completo e approvazione esplicita.

### 2026-11-05 — Recupero della chat “Chiarisci prossimi passi”

Prima dell'archiviazione della chat sono stati confrontati i suoi contenuti con la documentazione corrente. Sono risultati ancora utili e già assorbiti in `docs/active-plans/implementation_plan.md`:

- audit read-only della pipeline `elaborazione.html -> main.py -> pdf_service.py -> ai_agents.py`;
- identità esplicita del job tramite committente, canale, data di lavoro e profilo di importazione;
- divieto dei fallback automatici a DNR o FRUTTA;
- test di caratterizzazione per combinazioni valide, tenant mancanti o sconosciuti e job legacy;
- introduzione dell'AI soltanto dopo la stabilizzazione del contratto deterministico e con conferma dell'operatore.

La macchina a stati proposta nella vecchia chat non viene promossa a regola canonica perché il piano attuale contiene stati e implementazioni più recenti. Nessun runtime o dato è stato modificato durante il recupero.

## Modello per eventi futuri

| Data | Origine | Destinazione | Operazione | Motivo | Verifica | Approvazione |
|---|---|---|---|---|---|---|
| da compilare | percorso | percorso | merge/spostamento | sintesi | comando o prova | nominativo |
