# Registro delle decisioni di LogiDesk

- Stato documento: CANONICO
- Ultimo aggiornamento: 2026-11-02

## Regola del registro

Una decisione APPROVATA guida i documenti e il lavoro futuro, ma non prova che il codice sia conforme. Una decisione APERTA vieta interventi irreversibili sul relativo tema. Lo stato del runtime è descritto in [STATO.md](STATO.md).

## DG-001 — Modello documentale

Stato: APPROVATA

LogiDesk adotta la logica documentale di Codici e Password: ingresso unico, stato, decisioni, programma, incarico corrente, regole, procedure, evidenze, inventari e storico. Non ne copia i contenuti di dominio.

## DG-002 — Identità, installazione e DNR

Stato: APPROVATA

LogiDesk è indipendente da Logo Solution. È un prodotto distribuibile a più aziende, ma ogni installazione serve una sola Azienda utilizzatrice e il suo perimetro dati. L'Azienda gestisce i propri asset e molti committenti. DNR è un committente paritetico: mai radice, fallback o cartella padrona.

## DG-003 — Viaggi iniziali e operativi

Stato: APPROVATA; RUNTIME DA CERTIFICARE

L'importazione crea normalmente Viaggi Iniziali mono-committente. Il Viaggio Operativo appartiene all'Azienda e può contenere consegne di più committenti dopo la pianificazione. Ogni fermata mantiene committente, punto, documenti, prodotti e provenienza.

L'utente dichiara che il runtime permette già modifica e mescolanza dei viaggi. Prima di definirlo VERIFICATO servono audit del codice e test ripetibili.

## DG-004 — Identità di punto e fermata

Stato: APPROVATA

- il Punto di Consegna è un master del singolo committente e usa `punto_id` stabile;
- il codice esterno è univoco nel committente;
- la Fermata Giornaliera è un evento distinto e usa `stop_id` immutabile;
- l'identità completa è nello scope `azienda + committente + punto/fermata`;
- `pointUUID` è un termine legacy ambiguo: i nuovi contratti usano `punto_id` per il master e `stop_id` per l'evento giornaliero.

## DG-005 — Punti coincidenti e geolocalizzazione

Stato: APPROVATA

Due committenti possono avere punti distinti nello stesso luogo. Non vengono fusi commercialmente. Un nuovo punto resta provvisorio finché l'operatore non verifica la geolocalizzazione, anche se è vicino o simile a un master esistente.

La coincidenza può produrre zero chilometri aggiuntivi, ma non elimina consegne, tempi di servizio, documenti o fatture.

## DG-006 — Profili di importazione

Stato: APPROVATA

Un committente può avere più formati certificati. Se il formato non coincide, la vecchia mappatura non viene forzata: parte la procedura assistita e l'operatore conferma committente, mapping e nuovo profilo prima della persistenza.

## DG-007 — DDT e divisione viaggi

Stato: APPROVATA

Il DDT è opzionale: alcuni flussi contengono liste di punti, altri DDT, altri entrambe le cose. Il profilo dichiara le capacità supportate. Il codice di giro, zona, agente o altro campo separa normalmente i viaggi; se manca, l'operatore può dividere manualmente il raggruppamento provvisorio.

## DG-008 — Override giornalieri

Stato: APPROVATA

Telefono, referente, finestra oraria o istruzione nelle note del giorno valgono per quella Fermata Giornaliera e non sovrascrivono il master. Il link dell'autista mostra i contatti master e aggiunge il contatto giornaliero con azione di chiamata.

Il contatto giornaliero viene mostrato per primo ed evidenziato come temporaneo, mantenendo visibili anche i contatti master.

## DG-009 — Tempi di servizio

Stato: APPROVATA

Il tempo specifico del punto prevale sul tempo standard del committente. Un'eccezione occasionale di durata non diventa un override permanente; se è ricorrente, si aggiorna il master del punto. Due consegne coincidenti sommano i rispettivi tempi.

## DG-010 — Depositi, magazzini e fattibilità

Stato: APPROVATA

Il viaggio ordinario usa un deposito del mezzo, un magazzino di carico, le consegne e il ritorno al deposito. Un secondo carico è un'eccezione esplicita. La riassegnazione incompatibile per magazzino, mezzo o orario genera un avviso; l'operatore può forzare con scelta tracciata.

## DG-011 — Centro costi

Stato: APPROVATA

La baseline comprende sempre tutte le tratte reali. Due flag indipendenti, sul singolo viaggio, possono escludere dalla simulazione la tratta iniziale deposito–carico e/o quella finale ultima consegna–deposito. La simulazione non distrugge la baseline.

## DG-012 — Fatturazione separata dal costo

Stato: APPROVATA COME REGOLA DI DOMINIO; IMPLEMENTAZIONE DA COMPLETARE

Ogni committente viene fatturato sul proprio viaggio virtuale contrattuale, non sul percorso fisico ottimizzato con altri committenti. Il profilo può combinare quota fissa, soglia chilometrica, eccedenza, DDT, punti, giro/giornata e supplementi. Sconti e rettifiche sono espliciti e separati.

## DG-013 — Pagina di fatturazione

Stato: APPROVATA COME OBIETTIVO; IMPLEMENTAZIONE NON AUTORIZZATA

La pagina finale si chiama `fatturazione_committenti` e usa come base funzionale `fatturazione_v2`. La pagina precedente può essere sostituita solo dopo inventario, parità funzionale, test e rollback.

## DG-014 — Percorsi dati canonici

Stato: PARZIALMENTE APPROVATA

È approvata la radice concettuale Azienda e, per il target Firestore, `aziende/{azienda_id}`. Sotto l'Azienda i dati dei committenti restano isolati. Storage, sede della configurazione di fatturazione e compatibilità dei percorsi pubblicati restano aperti; nessuna migrazione è autorizzata.

## DG-015 — Auto-risanamento dei viaggi

Stato: APPROVATA COME OBIETTIVO; IMPLEMENTAZIONE NON AUTORIZZATA

`_get_viaggio_doc_self_healing()` non appartiene al runtime finale: una lettura normale non deve cercare, spostare o riscrivere dati sotto DNR. La rimozione richiede audit dei chiamanti, regola fail-closed, test e rollback.

## DG-016 — Preservazione dei dati

Stato: APPROVATA

I dati correnti sono reali. Analisi e sviluppo sono non distruttivi per impostazione predefinita. Correzioni, migrazioni o cancellazioni richiedono incarico esplicito, backup verificato e rapporto di esito.

## DG-017 — Organizzazione dello Storage

Stato: APPROVATA COME REGOLA LOGICA; IMPLEMENTAZIONE NON AUTORIZZATA

File importati e generati seguono la gerarchia `Azienda -> Committente -> Data -> Tipo documento`, senza percorsi privilegiati per DNR. Il nome fisico di bucket e collezioni esistenti deve essere classificato prima del cutover e non va rinominato alla cieca.

## DG-018 — Configurazione unica della fatturazione

Stato: APPROVATA

Ogni committente possiede un unico modulo tariffario ufficiale, usato da tutte le schermate e con storico delle versioni. Il modulo supporta più criteri e può prevedere un criterio eccezionale sul singolo viaggio senza duplicare l'anagrafica tariffaria.

## DG-019 — Storico nuovo e dati precedenti

Stato: APPROVATA

Ogni Azienda costruisce il proprio nuovo storico e backup. La nuova app non deve necessariamente aprire i vecchi link. I dati e viaggi attuali, essendo reali, restano temporaneamente disponibili come campione di confronto. Vecchi link e backup possono essere eliminati soltanto dopo equivalenza verificata dei nuovi risultati, nuovo backup disponibile e autorizzazione esplicita del proprietario.

## DG-020 — Gate di normalizzazione e matrice errori

Stato: APPROVATA NEL PRINCIPIO; CASI SPECIFICI DA DEFINIRE PER PAGINA

L'importazione controlla il Punto di Consegna nello scope del committente. Un punto sconosciuto viene creato provvisorio, geolocalizzato, completato e confermato dall'operatore. Nuovi articoli o altri dati non normalizzati sono segnalati e possono essere lavorati in parallelo da un altro utente. Il viaggio può essere preparato, ma link e rapporto finali richiedono i dati necessari normalizzati.

Non esiste una risposta unica per tutti gli errori: blocco, avviso o forzatura vengono definiti per pagina e categoria di errore durante la revisione funzionale.

## DG-021 — Link vivo e viaggio eseguito

Stato: APPROVATA

Il link del viaggio resta operativo durante l'esecuzione. Fotografie, problemi su merce o DDT, resi e messaggi dell'autista arrivano immediatamente all'ufficio. L'autista può cambiare l'ordine delle consegne. LogiDesk conserva separatamente viaggio pianificato e viaggio eseguito; differenze ripetute possono alimentare future proposte, non cambi automatici. Il confronto con il tracciato GPS è un'evoluzione futura.

## DG-022 — Ruoli e accessi

Stato: APPROVATA NEL PRINCIPIO; MATRICE DETTAGLIATA DA COMPLETARE

La pagina Impostazioni governa chi può vedere, inserire o modificare ciascun dominio. L'amministratore dispone di tutti i poteri; operatori, contabili e personale ricevono permessi granulari; fornitori esterni accedono soltanto alle funzioni assegnate, per esempio documenti e righe di manutenzione. L'autista usa il link del viaggio e non coincide con un operatore del gestionale. Le operazioni sensibili sono tracciate.

## DG-023 — Riutilizzo controllato del runtime precedente

Stato: APPROVATA

Motori, script, link e flussi della precedente app costituiscono una baseline funzionale da verificare, riutilizzare o riscrivere soltanto dove serve. Non si ricostruisce tutto da zero senza confronto. Dal codice riutilizzato vanno eliminati il ruolo privilegiato di DNR, il branding Logo Solution e le dipendenze improprie; gli identificatori infrastrutturali reali vengono prima classificati e poi migrati con compatibilità.

## Decisioni aperte

| ID | Domanda | Effetto del mancato accordo |
|---|---|---|
| OPEN-001 | Nomi fisici e piano di cutover di Storage/Firebase | vietate rinomine e migrazioni tecniche |
| OPEN-002 | Matrice pagina-per-pagina di errori, blocchi, avvisi e forzature | nessun comportamento generico viene inventato |
| OPEN-003 | Matrice dettagliata dei permessi per ogni ruolo e dominio | si applica soltanto il principio generale DG-022 |
