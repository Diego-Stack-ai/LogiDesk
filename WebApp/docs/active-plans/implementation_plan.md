# INGESTION ENTRY CONTRACT — IMPLEMENTATION PLAN

> **CLASSIFICAZIONE 2026-11-02: DA_MERGE**
> Questo file conserva dettaglio tecnico transitorio. Per stato, decisioni e ordine
> della revisione prevalgono rispettivamente
> [../progetto/STATO.md](../progetto/STATO.md),
> [../progetto/DECISIONI.md](../progetto/DECISIONI.md) e
> [../progetto/PROGRAMMA.md](../progetto/PROGRAMMA.md).

**Stato**: fase 2A implementata localmente; revisione LogiDesk R1 progettata e in attesa di approvazione separata per il codice
**Ambiente previsto**: Cantiere (`log-solutions-cantiere`)
**Produzione**: esclusa
**Riferimenti Core**: `DOMAIN_MODEL.md`, `ARCHITECTURE.md`, `AGENTS.md`

## 1. Obiettivo

Mettere in sicurezza la nascita dei nuovi job di importazione prima di introdurre classificazione AI, nuovi parser o migrazioni dei path. Ogni job deve avere un tenant valido, un canale esplicito e una data di lavoro autorevole; nessun valore sconosciuto può essere trasformato in DNR.

## 2. Decisioni approvate

- DNR è un tenant paritetico e vive nel path tenant DNR; non è un fallback.
- `FRUTTA` e `LATTE` sono canali di DNR.
- Per un tenant valido, un canale non specializzato può essere `ALTRO`, con conferma dell'operatore.
- Un tenant non censito o una chiave di ingresso sconosciuta arrestano la procedura.
- L'importazione classica usa pulsanti/profili noti e non invoca l'AI.
- Un nuovo pulsante separato avvierà in futuro l'importazione AI per sorgenti incerte o nuovi formati.
- L'AI opera per proposta e richiede conferma; non crea tenant automaticamente.
- Il file sorgente è temporaneo e viene cancellato solo dopo certificazione; restano dati canonici e metadati minimi di audit.

## 3. Perimetro della prima implementazione

### Incluso

1. Registry chiusa degli ingressi classici:
   - `FRUTTA` → `tenantId=DNR`, `sourceChannel=FRUTTA`;
   - `LATTE` → `tenantId=DNR`, `sourceChannel=LATTE`;
   - `GRAN_CHEF` → tenant configurato, canale configurato o `ALTRO`;
   - `CATTEL` → tenant configurato, canale configurato o `ALTRO`;
   - `DAC` → tenant configurato, canale configurato o `ALTRO`.
2. Validazione fail-closed delle chiavi di ingresso.
3. Scrittura di `tenantId`, `sourceChannel`, `data_lavoro`, metadati file e versione del contratto nel nuovo job.
4. Validazione backend dello stesso contesto senza default DNR/FRUTTA.
5. Compatibilità di lettura esplicita e isolata per i job legacy esistenti.
6. Test unitari o di caratterizzazione per combinazioni valide e invalide.

### Escluso

- migrazione dei path Firestore o Storage;
- modifica dei dati di Produzione;
- cancellazione automatica dei file;
- nuovo agente AI e relativa UI;
- modifica dei parser PDF/Excel;
- modifica di reporting, routing, viaggi o fatturazione;
- modifica delle Security Rules.

## 4. Contratto proposto per i nuovi job

```json
{
  "contract_version": "2.0",
  "status": "uploaded",
  "tenantId": "DNR",
  "sourceChannel": "FRUTTA",
  "data_lavoro": "15-09-2026",
  "source": {
    "originalFilename": "consegne.pdf",
    "storagePath": "input_pdf_fornitore/...",
    "fileType": "application/pdf",
    "fileSize": 123456
  },
  "classification": {
    "mode": "CLASSIC",
    "operatorConfirmedSource": true,
    "ingestionProfileId": "dnr-frutta-ddt-pdf",
    "ingestionProfileVersion": 1
  }
}
```

`ingestionProfileId` identifica la famiglia di regole di lettura e non coincide con il nome del file.

## 5. Gate di validazione

La procedura si arresta prima del parsing se:

- la chiave del pulsante non è registrata;
- `tenantId` è assente, vuoto o non censito;
- `sourceChannel` è assente quando richiesto;
- la combinazione tenant/canale non è ammessa;
- `data_lavoro` è assente o invalida;
- il file non rispetta il tipo consentito dal profilo.

`sourceChannel=ALTRO` è valido soltanto per un tenant già valido e non può essere usato come fallback per tenant o sorgente sconosciuti.

## 6. Strategia di compatibilità

- I nuovi job usano `contract_version=2.0` e campi espliciti.
- I job senza `contract_version` sono classificati come legacy.
- Il reader legacy può tradurre temporaneamente `DNR_FRUTTA`/`DNR_LATTE` in memoria, senza riscrivere i documenti storici.
- Nessun nuovo job viene creato con il vecchio contratto.
- Nessuna sostituzione massiva di stringhe DNR.

## 7. Test richiesti

| Caso | Esito atteso |
| --- | --- |
| DNR + FRUTTA | accettato |
| DNR + LATTE | accettato |
| tenant valido + ALTRO | accettato dopo conferma |
| chiave pulsante sconosciuta | hard stop |
| tenant mancante | hard stop |
| tenant non censito | hard stop/onboarding |
| DNR_FRUTTA usato come tenant | rifiutato |
| CATTEL + FRUTTA | rifiutato salvo configurazione esplicita |
| data lavoro mancante | hard stop |
| job legacy | letto dal compatibility adapter |

## 8. Criteri di ingresso

- working tree pulito;
- branch dedicato non `main`;
- approvazione esplicita dell'implementazione;
- file da modificare concordati;
- baseline dei test esistenti registrata;
- nessun accesso a Produzione.

## 9. Criteri di uscita

- nessun fallback automatico DNR/FRUTTA nel nuovo percorso;
- tutti i nuovi job contengono tenant e canale espliciti;
- combinazioni sconosciute bloccate prima dell'upload o parsing;
- importazione classica priva di chiamate AI;
- compatibilità legacy coperta da test;
- nessuna modifica ai path o ai dati esistenti;
- diff e risultati dei test presentati prima della fase successiva.

## 10. Rollback

Il rollback della prima implementazione avviene tramite `git revert` del commit applicativo. Poiché la fase non migra dati e non cambia path, non è previsto rollback Firestore/Storage. Gli eventuali job v2 creati in Cantiere durante il collaudo devono essere inventariati e rimossi separatamente prima del rollback applicativo.

## 11. Fasi successive, non ancora autorizzate

### Completata localmente — Fase 2A

- rimossa la pulizia distruttiva pre-upload;
- contabilizzate le pagine PDF riconosciute e non riconosciute;
- zero DDT produce `failed_no_documents`, non un falso successo;
- nuovi punti, articoli, orari o pagine non riconosciute producono `awaiting_domain_review`;
- un'estrazione pulita produce `ready_for_certification`, non ancora `certified`.
- i profili DNR FRUTTA/LATTE leggono i punti e gli articoli dal Master Data canonico tenant-scoped; il matching usa `codice_esterno` filtrato per `sottocodice`.
- i tenant non ancora migrati mantengono una sorgente Master Data legacy dichiarata dal profilo, senza fallback automatico.

### Ancora non autorizzate

1. Comando e transazione di certificazione/sostituzione controllata.
2. Pulsante e workflow di importazione AI.
3. Ingestion profile versionati e configurabili da database.
4. Retention e cancellazione automatica del file certificato.
5. Hardening Security Rules e verifica cross-tenant tramite Emulator.

## 12. Approvazione richiesta

La prima implementazione locale ha introdotto il contratto v2 in `frontend/elaborazione.html`, la validazione fail-closed in `functions/services/pdf_service.py` e un modulo di contratto coperto da test. È richiesta approvazione separata prima di qualsiasi deploy o collaudo sul progetto Cantiere. Nessun deploy è stato eseguito.

---

## 13. Revisione LogiDesk R1 — identità, duplicati, tenancy e fatturazione

### 13.1 Decisioni utente recepite (1 novembre 2026)

- LogiDesk deve essere dissociato dall'identità della precedente applicazione e dell'azienda che l'ha originata.
- I pulsanti di importazione restano il percorso rapido per i formati standardizzati e certificati.
- L'AI interviene soltanto per un formato/committente nuovo o incerto; dopo verifica crea un Profilo certificabile che alimenta un nuovo pulsante rapido.
- Un committente può fornire DDT, una semplice lista di consegne oppure una sorgente mista.
- Ogni Punto di Consegna appartiene al proprio tenant anche quando l'indirizzo coincide con quello di un altro tenant.
- Contatti, telefoni, note e orari eccezionali sono override della consegna giornaliera e devono arrivare a routing, distinta e mappa autista senza mutare automaticamente il master.
- Il preflight resta un capitolo aperto; nel frattempo deve essere read-only e fail-closed.
- L'auto-risanamento DNR nel runtime è vietato.
- La vecchia pagina `fatturazione_committenti.html` va rimossa; il motore `fatturazione_v2.html` assume nome e URL canonici `fatturazione_committenti.html`.

### 13.2 Classificazione dei residui di identità

1. **Branding/runtime rinominabile localmente**: cache PWA, release tag, logger, titoli, testi, nomi download e commenti non contrattuali.
2. **Identificatori persistenti da migrare con adapter**: nome database IndexedDB, chiavi/cache locali e nomi Storage come `viaggi_giornalieri_Johnson.json`. I nuovi writer useranno nomi LogiDesk/neutrali; i reader manterranno fallback read-only temporanei e misurabili.
3. **Identificatori esterni non rinominabili dal solo codice**: Firebase Project ID, bucket, Auth domain, domini email già assegnati e Google Map ID. Restano locatori tecnici fino a un cutover infrastrutturale separato; non devono essere mostrati come identità del prodotto.
4. **Materiale storico/archiviato**: può conservare il nome storico quando necessario a ricostruire provenienza e audit, ma non deve essere importato o eseguito dal runtime.

### 13.3 Fase R1-A — Runtime identity cleanup

File candidati principali:

- `frontend/sw.js`
- `frontend/script.js`
- `frontend/core/sync-manager.js`
- `bump_version.py`
- logger backend in `functions/main.py` e `functions/infrastructure/google_maps_api.py`
- titoli/testi/download attivi individuati dall'audit `rg`

Criteri di uscita:

- nessun nome storico nell'interfaccia, nelle release tag o nelle nuove cache;
- aggiornamento versione continua a modificare correttamente il cache name LogiDesk;
- nessuna perdita della coda offline: eventuale cambio IndexedDB prevede import/cutover o alias esplicito;
- Project ID e altri locatori esterni restano invariati e classificati.

### 13.4 Fase R1-B — Fatturazione unica

Passi:

1. inventariare le capacità realmente uniche della vecchia pagina (tenant registry, integrazione Cattel, magazzini/navette, editing configurazioni);
2. ricollocare solo quelle ancora necessarie nella pagina canonica o in `impostazioni.html`, riusando la stessa Source of Truth;
3. rimuovere il vecchio file `fatturazione_committenti.html`;
4. rinominare il contenuto V2 in `fatturazione_committenti.html` e rimuovere `fatturazione_v2.html`;
5. aggiornare dashboard, permessi, link di Elaborazione, service worker e test;
6. verificare che non restino link a `fatturazione_v2.html` e che `fatturazione_committenti.html` non contenga link circolari verso sé stessa.

Non è autorizzata alcuna cancellazione delle configurazioni Firestore esistenti.

### 13.5 Fase R1-C — Tenant strict e rimozione auto-risanamento

- sostituire `_get_viaggio_doc_self_healing()` con lookup strict nello scope azienda, senza fallback o spostamenti fra tenant;
- eliminare spostamenti/cancellazioni DNR come effetto collaterale di ottimizzazione, distinta o ricalcolo;
- restituire errore esplicito quando viaggio e tenant non coincidono;
- conservare l'individuazione delle anomalie storiche in uno strumento read-only separato, senza eseguirlo nel flusso utente;
- aggiungere test negativi che dimostrino l'assenza di letture/scritture cross-tenant.

### 13.6 Fase R1-D — Profili dinamici e dati giornalieri

Contratto target minimo del Profilo:

```json
{
  "profile_id": "tenant-formato-v1",
  "tenant_id": "TENANT_ID",
  "capabilities": ["DELIVERY_POINTS", "DAILY_OVERRIDES", "DDT", "PRODUCT_LINES"],
  "source_signature": "...",
  "parser_id": "...",
  "version": 1,
  "status": "DRAFT | REVIEWED | TESTED | CERTIFIED",
  "quick_button": { "enabled": true, "label": "..." }
}
```

- La UI carica come pulsanti soltanto profili `CERTIFIED` del tenant registry canonico.
- I profili attuali diventano bootstrap/configurazione iniziale, non un elenco duplicato indipendente tra frontend e backend.
- Un profilo senza capacità `DDT` crea normalmente consegne e fermate dai soli punti disponibili.
- Le Fermate Giornaliere conservano `note_giornaliere`, `contatto_override`, `telefono_override` e `override_orari`.
- Il routing usa gli override per la data corrente e conserva sempre i valori master come riferimento separato.

### 13.7 Fase R1-E — Inventario e cancellazione degli altri doppioni

La cancellazione è consentita soltanto dopo la classificazione documentale canonica
(`CANONICO`, `DA_MERGE`, `EVIDENZA`, `SUPERATO`, `STORICO`) e un inventario
tecnico separato delle dipendenze runtime. In particolare, un file non è cancellabile
finché contiene capacità uniche, consumer attivi o adapter necessari alla lettura dei
dati storici.

La prima cancellazione confermata è la coppia di pagine fatturazione descritta in R1-B. Le altre pagine (`gestione*`, mappe, rientri, inserimento/visualizzazione e backup frontend) richiedono un inventario di consumer e capacità prima della cancellazione.

### 13.8 Preflight — decisioni rinviate

In questa revisione non si ridefinisce il report giornaliero. Sono ammessi soltanto:

- rimozione di mutazioni implicite;
- errori fail-closed per tenant/profilo/data mancanti;
- report chiaro di collisioni, dati già presenti e possibili sovrascritture;
- nessuna cancellazione o rigenerazione automatica.

Le politiche definitive di merge, replace, rigenerazione parziale e giornata multi-tenant restano in attesa di indicazioni future.

### 13.9 Baseline e protezione del lavoro esistente

Branch: `codex/integrate-ingestion-v2-b411d05`; baseline osservata: `b1a5218`.

Modifiche utente preesistenti da preservare e non attribuire a R1:

- `frontend/tests/importazione-assistita-syntax.test.cjs`
- `functions/tests/test_local_ingestion_lab_server.py`
- `tools/local-ingestion-lab.html`
- `tools/local_ingestion_lab_server.py`

### 13.10 Gate prima dell'implementazione runtime

Questa fase documentale deve essere revisionata dall'utente. Soltanto dopo approvazione esplicita si avvia R1-A/R1-B con un unico writer, diff controllato e test locali. Nessun deploy, commit, push o accesso ai dati remoti è incluso.
