# Porta d'ingresso documentale di LogiDesk

- Stato: CANONICO — REVISIONE STRAORDINARIA
- Data di adozione: 2026-11-02
- Proprietario delle decisioni: Diego

## 1. Scopo

Questo documento applica a LogiDesk la stessa logica di controllo usata in Codici e Password: una sede unica per ogni tipo di informazione, separazione tra stato reale e futuro, decisioni tracciate, incarico corrente esplicito, evidenze distinte dalle regole e storico non confuso con il presente.

I contenuti restano specifici di LogiDesk.

## 2. Ordine di lettura

1. Questo documento.
2. [progetto/INCARICO_CORRENTE.md](progetto/INCARICO_CORRENTE.md).
3. [progetto/STATO.md](progetto/STATO.md).
4. [progetto/DECISIONI.md](progetto/DECISIONI.md).
5. [progetto/PROGRAMMA.md](progetto/PROGRAMMA.md) se il lavoro riguarda la revisione.
6. [../PROJECT_MANIFEST.md](../PROJECT_MANIFEST.md) per identità e visione.
7. I documenti Core o specialistici necessari, individuati tramite [evidenze/INVENTARI.md](evidenze/INVENTARI.md).

## 3. Una sola sede per ogni fatto

| Informazione | Sede autorevole |
|---|---|
| Identità e visione di LogiDesk | PROJECT_MANIFEST.md |
| Stato reale verificato | progetto/STATO.md |
| Decisioni approvate o ancora aperte | progetto/DECISIONI.md |
| Sequenza del lavoro futuro | progetto/PROGRAMMA.md |
| Perimetro del lavoro autorizzato adesso | progetto/INCARICO_CORRENTE.md |
| Regole documentali | regole/GOVERNANCE_DOCUMENTALE.md |
| Azienda, committenti, punti, tempi e contatti | regole/MODELLO_OPERATIVO.md |
| Profili, formati e procedura di importazione | regole/IMPORTAZIONI.md |
| Viaggi, magazzini, routing e centro costi | regole/VIAGGI_E_COSTI.md |
| Fatturazione contrattuale dei committenti | regole/FATTURAZIONE.md |
| Procedure ripetibili | procedure/GESTIONE_DOCUMENTAZIONE.md |
| Prove, audit e inventari | evidenze/ |
| Materiale non più corrente | storico/ e archivio, dopo verifica |
| Semantica del dominio | ../DOMAIN_MODEL.md |
| Architettura software | ../ARCHITECTURE.md |
| Operazioni e rilascio | ../OPERATIONS.md |
| Condotta degli agenti | ../AGENTS.md |

Un piano non prova che una funzione esista. Un audit fotografa un momento. Una certificazione dimostra il proprio perimetro, ma non sostituisce lo stato corrente. Un documento storico non può imporre regole al runtime.

## 4. Classi documentali

- CANONICO: sede autorevole attuale per uno specifico ambito.
- DA_MERGE: contiene informazioni utili da assorbire in una sede canonica.
- EVIDENZA: prova o fotografia verificabile, non regola generale.
- SUPERATO: contiene prescrizioni o stato non più validi.
- STORICO: serve a ricostruire l'evoluzione, senza autorità sul presente.

La classificazione non cancella il file. Ogni spostamento richiede che il contenuto utile sia stato assorbito e verificato.

## 5. Congelamento dei nuovi Markdown

Durante la revisione:

1. non si crea un Markdown isolato;
2. un nuovo file deve avere scopo, proprietario, classe e destinazione;
3. il file deve entrare nello stesso intervento in scripts/docs-manifest.json;
4. le informazioni duplicate vanno collegate alla sede autorevole, non riscritte;
5. il controllo node scripts/audit-docs.mjs deve riuscire.

## 6. Separazione obbligatoria dello stato

Ogni documento operativo deve distinguere, quando pertinente:

- DECISO: scelta approvata dal proprietario;
- IMPLEMENTATO: presente nel codice ispezionato;
- VERIFICATO: provato con test o audit ripetibile;
- PUBBLICATO: distribuito nell'ambiente dichiarato.

Questi stati non sono sinonimi e non possono essere dedotti l'uno dall'altro.

## 7. Cancello prima del runtime

Anche dopo l'approvazione delle regole documentali, fino a un incarico runtime esplicito:

- nessuna cancellazione o rinomina di pagine runtime;
- nessuna rimozione della logica DNR;
- nessuna migrazione Firestore o Storage;
- nessuna modifica dei dati reali;
- nessun deploy, commit o push implicito.

Il punto 8 del programma autorizza soltanto la preparazione delle regole. L'esecuzione sul runtime richiederà un incarico successivo.

## 8. Controlli e tracciabilità

Le regole documentali sono in [regole/GOVERNANCE_DOCUMENTALE.md](regole/GOVERNANCE_DOCUMENTALE.md). Le regole funzionali sono in [regole/MODELLO_OPERATIVO.md](regole/MODELLO_OPERATIVO.md), [regole/IMPORTAZIONI.md](regole/IMPORTAZIONI.md), [regole/VIAGGI_E_COSTI.md](regole/VIAGGI_E_COSTI.md) e [regole/FATTURAZIONE.md](regole/FATTURAZIONE.md). La procedura è in [procedure/GESTIONE_DOCUMENTAZIONE.md](procedure/GESTIONE_DOCUMENTAZIONE.md), l'audit in [evidenze/AUDIT.md](evidenze/AUDIT.md) e lo storico in [storico/REGISTRO.md](storico/REGISTRO.md).
