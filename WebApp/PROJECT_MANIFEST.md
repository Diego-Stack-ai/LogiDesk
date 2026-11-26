# 📜 Manifesto Identitario del Progetto LogiDesk — PROJECT_MANIFEST.md

> **NOTA DI GOVERNANCE — 2026-11-02**
> Questo Manifesto resta autorevole per identità e visione di LogiDesk.
> Stato verificato, decisioni, programma e incarico corrente sono ora separati
> e raggiungibili da [docs/LEGGIMI.md](docs/LEGGIMI.md). Le dichiarazioni di stato
> più vecchie presenti nel Manifesto non prevalgono su quelle sedi.

> **Piattaforma Logistica Modulare, Distribuibile a Più Aziende e Multi-Committente**
> **Identità del prodotto**: indipendente e cedibile/noleggiabile; ogni installazione appartiene a una sola Azienda utilizzatrice
> **Natura del Documento**: COSTITUZIONE E SISTEMA DI GOVERNANCE DEL PROGETTO  
> **Stato Documento**: IN SVILUPPO PROGRESSIVO — REVISIONE STRAORDINARIA
> **Versione Documentale**: v2.0 (Governance & Capitolo M-001 Definitivi)  
> **Capitoli**: 36 capitoli governati — M-001 definitivo, M-002/M-036 in compilazione progressiva  
> **Ultimo Aggiornamento**: 2 novembre 2026

---

## 📑 INDICE GENERALE DEL MANIFESTO

* [🏛️ Governance e Regole del Manifesto](#%EF%B8%8F-governance-e-regole-del-manifesto)

### 🔴 Capitoli Fondativi (Livello A — 16 Capitoli)
* [M-001 — Visione del Progetto](#m-001--visione-del-progetto) `[DEFINITIVO]`
* [M-002 — Missione](#m-002--missione) `[BOZZA]`
* [M-003 — Obiettivi Strategici](#m-003--obiettivi-strategici) `[DA COMPILARE]`

* [M-005 — Profilo dell'Azienda utilizzatrice](#m-005--profilo-dellazienda-utilizzatrice) `[DA COMPILARE]`
* [M-008 — Panoramica del Dominio Logistico](#m-008--panoramica-del-dominio-logistico) `[DA COMPILARE]`
* [M-009 — Visione Multi-Tenant](#m-009--visione-multi-tenant) `[DA COMPILARE]`
* [M-010 — Visione Offline First](#m-010--visione-offline-first) `[DA COMPILARE]`
* [M-013 — Data Lineage](#m-013--data-lineage) `[DA COMPILARE]`
* [M-017 — Punti di Consegna](#m-017--punti-di-consegna) `[DA COMPILARE]`
* [M-018 — Clienti](#m-018--clienti) `[DA COMPILARE]`
* [M-019 — Committenti](#m-019--committenti) `[DA COMPILARE]`
* [M-020 — Tenant](#m-020--tenant) `[DA COMPILARE]`
* [M-021 — Viaggi](#m-021--viaggi) `[DA COMPILARE]`
* [M-023 — DDT](#m-023--ddt) `[DA COMPILARE]`
* [M-031 — Principi Architetturali](#m-031--principi-architetturali) `[DA COMPILARE]`
* [M-032 — Glossario ad Alto Livello](#m-032--glossario-ad-alto-livello) `[DA COMPILARE]`

### 🟡 Capitoli Strategici (Livello B — 17 Capitoli)
* [M-004 — Storia ed Evoluzione del Progetto](#m-004--storia-ed-evoluzione-del-progetto) `[DA COMPILARE]`
* [M-006 — Problema di Business che l'App Risolve](#m-006--problema-di-business-che-lapp-risolve) `[DA COMPILARE]`
* [M-007 — Modello di Business](#m-007--modello-di-business) `[DA COMPILARE]`
* [M-011 — Visione AI Native](#m-011--visione-ai-native) `[DA COMPILARE]`
* [M-012 — Visione dell'Orchestratore AI](#m-012--visione-dellorchestratore-ai) `[DA COMPILARE]`
* [M-014 — Pipeline Completa dei Dati](#m-014--pipeline-completa-dei-dati) `[DA COMPILARE]`
* [M-015 — Importazione dei Dati](#m-015--importazione-dei-dati) `[DA COMPILARE]`
* [M-016 — Parser](#m-016--parser) `[DA COMPILARE]`
* [M-022 — Distinte](#m-022--distinte) `[DA COMPILARE]`
* [M-024 — Routing](#m-024--routing) `[DA COMPILARE]`
* [M-025 — Ottimizzazione](#m-025--ottimizzazione) `[DA COMPILARE]`
* [M-026 — Presenze](#m-026--presenze) `[DA COMPILARE]`
* [M-027 — Fatturazione](#m-027--fatturazione) `[DA COMPILARE]`
* [M-028 — KPI](#m-028--kpi) `[DA COMPILARE]`
* [M-029 — Architettura Evolutiva](#m-029--architettura-evolutiva) `[DA COMPILARE]`
* [M-030 — Roadmap del Progetto](#m-030--roadmap-del-progetto) `[DA COMPILARE]`
* [M-036 — Visione Futura](#m-036--visione-futura) `[DA COMPILARE]`

### 🔵 Capitoli Operativi (Livello C — 3 Capitoli)
* [M-033 — Collegamenti ai Documenti Core](#m-033--collegamenti-ai-documenti-core) `[DA COMPILARE]`
* [M-034 — Collegamenti alla Documentazione Specialistica](#m-034--collegamenti-alla-documentazione-specialistica) `[DA COMPILARE]`
* [M-035 — Stato Attuale del Progetto](#m-035--stato-attuale-del-progetto) `[DA COMPILARE]`

---

## 🏛️ GOVERNANCE E REGOLE DEL MANIFESTO

### G.1 Source of Truth e Primato Costituzionale (Scope-Based Authority)
Il documento PROJECT_MANIFEST.md costituisce il **Project Orchestrator (Livello 0)** dell'intero progetto LogiDesk. È AUTHORITATIVE per: visione generale, governance, domain registry, roadmap macro, project status, conflict routing e document lifecycle.
* **AUTHORITY IS SCOPE-BASED**: La precedenza documentale non è assoluta ma basata sull'ambito di competenza.
* Ogni documento (es. DOMAIN_MODEL.md per la semantica, ARCHITECTURE.md per l'architettura software, AGENTS.md per il comportamento degli agenti, OPERATIONS.md per le procedure, e i vari Domain Authority Document per i loro rispettivi ambiti) è sovrano nel proprio dominio.
* PROJECT_MANIFEST.md prevale sugli altri ESCLUSIVAMENTE per i temi esplicitamente appartenenti alla governance di progetto. Non è un documento che "vince sempre su tutto".

### G.2 Principio di Primato del Dominio sulla Tecnologia
Il Dominio applicativo rappresenta l'elemento permanente e sovrano del progetto; la tecnologia costituisce uno strumento evolutivo e temporaneo.
* Framework web, linguaggi di programmazione, motori di database, cloud provider, modelli di intelligenza artificiale ed architetture software potranno variare ed evolvere nel tempo senza condizionare l'identità del sistema.
* Il Modello del Dominio, il Linguaggio Ubiquo e la Filosofia distributiva definiti nel Manifesto rimangono stabili, garantendo la continuità concettuale nei decenni.

### G.3 Gerarchia Documentale Ufficiale
La documentazione dell'infrastruttura è governata da una gerarchia a 3 livelli rigidi:

```text
┌──────────────────────────────────────────────────────────────────────────────────┐
│                          GERARCHIA DOCUMENTALE UFFICIALE                         │
├──────────────────────────────────────────────────────────────────────────────────┤
│ LIVELLO 0 — COSTITUZIONE DEL PROGETTO (Source of Truth Assoluta)                 │
│ └── PROJECT_MANIFEST.md                                                          │
│                                                                                  │
│ LIVELLO 1 — DOCUMENTI CORE DERIVATI (Governance Operativa ed Architetturale)     │
│ ├── README.md       : Mappa di Ingresso e Bootstrap                              │
│ ├── AGENTS.md       : Costituzione Operativa Agenti, Safety e Deploy             │
│ ├── DOMAIN_MODEL.md : Modello DDD, Linguaggio Ubiquo e Tassonomia                │
│ ├── ARCHITECTURE.md : Blueprint Architetturale Tecnico                           │
│ └── OPERATIONS.md   : Procedure Operative, Backup e Disaster Recovery            │
│                                                                                  │
│ LIVELLO 2 — DOCUMENTAZIONE SPECIALISTICA (Consultabile all'occorrenza)           │
│ └── UI Docs, Workflows, Design System, Parser, Routing, Disaster Recovery, etc. │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### G.4 Livelli di Immutabilità e Procedura di Modifica
I 36 capitoli del Manifesto sono classificati secondo 3 livelli di stabilità normativa:

1. **Livello A — Fondativo (Immutabilità Elevata — 16 Capitoli)**:
   Comprende l'Identità, la Visione, la Missione, i Valori, il Dominio, il Linguaggio Ubiquo ed i Principi Architetturali Fondativi (*M-001, M-002, M-003, M-005, M-008, M-009, M-010, M-013, M-017, M-018, M-019, M-020, M-021, M-023, M-031, M-032*).
   *Procedura*: Richiede una **Revisione Architetturale Straordinaria**, motivazione formale, analisi d'impatto ed approvazione esplicita del Project Owner.
2. **Livello B — Strategico (Stabilità Evolutiva — 17 Capitoli)**:
   Comprende l'Organizzazione, i Modelli di Business, le Visioni AI ed Orchestratore, le Pipeline Dati, il Routing, la Fatturazione e la Roadmap (*M-004, M-006, M-007, M-011, M-012, M-014, M-015, M-016, M-022, M-024, M-025, M-026, M-027, M-028, M-029, M-030, M-036*).
   *Procedura*: Richiede una **revisione strategica ordinaria** e la verifica di coerenza con i principi di Livello A.
3. **Livello C — Operativo (Aggiornamento Continuo — 3 Capitoli)**:
   Comprende i Collegamenti documentali e lo Stato Attuale temporaneo del progetto (*M-033, M-034, M-035*).
   *Procedura*: Possono essere aggiornati attraverso il normale processo documentale mantenendo la tracciabilità delle modifiche.

### G.5 Identificativo Permanente e Riferimenti nel Codice
Ciascun capitolo del Manifesto possiede un codice identificativo unico ed immutabile nel formato `M-XXX` (da `M-001` a `M-036`).
* L'identificativo `M-XXX` rimane inalterato per sempre, anche qualora il titolo del capitolo dovesse subire affinamenti linguistici.
* **Documenti Core e Specialistici**: Devono utilizzare gli identificativi `M-XXX` nei riferimenti formali.
* **Piani, ADR, Issue e Report**: Devono citare gli identificativi `M-XXX`.
* **Codice Sorgente**: Non è obbligato a citare il Manifesto. Eventuali riferimenti nel codice sono ammessi soltanto quando realmente utili e non devono generare accoppiamento documentale superfluo. Il codice implementa il dominio e non dipende dalla numerazione editoriale del Manifesto.

### G.6 Principio di Invarianza del Dominio nei Refactoring
Qualsiasi intervento di refactoring o di ristrutturazione tecnica (inclusi i progetti `S0` e `REF-001`) deve agire esclusivamente sull'implementazione software ed infrastrutturale, senza mai alterare:
1. Il Modello del Dominio;
2. Il Linguaggio Ubiquo Ufficiale;
3. I Principi Fondamentali e gli Assiomi del Manifesto;
4. L'Identità aziendale del Vettore e la pariteticità dei Committenti.

> **"La tecnologia evolve. Il Dominio permane."**

### G.7 Struttura del Template Ufficiale del Manifesto

#### A. STRUTTURA OBBLIGATORIA COMUNE (10 Sezioni Presenti in Ogni Capitolo)
Tutti i capitoli del Manifesto devono rispettare ed includere la seguente struttura di base:
* `X.0 Perimetro`: Definizione esplicita di cosa tratta il capitolo, cosa NON tratta e argomenti demandati.
* `X.1 Scopo`: Definizione concettuale e ragione d'essere del capitolo nel manifesto.
* `X.2 Contesto`: Inquadramento strategico, di business e principi di dominio.
* `X.3 Visione o Principio Guida`: Assioma fondativo svincolato dalla tecnologia e valore guida a lungo termine.
* `X.4 Principi Fondamentali`: Regole inviolabili ed assiomi guida di dominio ed architettura.
* `X.5 Implicazioni sul Dominio`: Effetti su entità DDD, Bounded Contexts, attori ed eventi logistici.
* `X.6 Implicazioni Architetturali`: Effetti sull'infrastruttura, disaccoppiamento, isolamento e tracciabilità.
* `X.7 Collegamenti ai Documenti Core`: Puntatori formali a README, AGENTS, DOMAIN_MODEL, ARCHITECTURE, OPERATIONS.
* `X.8 Collegamenti alla Documentazione Specialistica`: Puntatori formali a file di Livello 2.
* `X.9 Stato del Capitolo`: Indicatore ufficiale dello stato: `[DA COMPILARE]` | `[BOZZA]` | `[IN REVISIONE]` | `[APPROVATO]` | `[DEFINITIVO]`.

#### B. SEZIONI SPECIALISTICHE OPZIONALI
In base alla specificità dell'argomento, i singoli capitoli possono integrare sezioni specialistiche pertinenti, quali:
* *Catena del Valore Informativo* (es. Capitolo M-001)
* *Eventi Logistici vs Sorgenti Informative* (es. Capitolo M-001)
* *Tecnologia come Strumento Evolutivo* (es. Capitoli M-001, M-011, M-029)
* *Data Lineage e Tracciabilità Immutabile* (es. Capitolo M-013)
* *Modello Economico e Tariffario* (es. Capitoli M-007, M-027)
* *Flussi ed Esecuzione Operativa* (es. Capitoli M-008, M-014, M-021)
* *Vincoli Normativi e Sicurezza* (es. Capitoli M-026, M-031)
* *KPI e Metriche di Prestazione* (es. Capitolo M-028)

---

## M-001 — Visione del Progetto


### 1.0 Perimetro
* **Tratta**: La filosofia fondativa, la natura immutabile dell'informazione, la centralità dell'evento logistico reale, la catena del valore informativo e la prospettiva strategica a lungo termine (2026–2046) di LogiDesk.
* **NON tratta**: Dettagli implementativi di codice, scelte di framework, specifiche delle API, formati di file o algoritmi di calcolo dei percorsi.
* **Demanda a**: 
  * Capitolo 2 (*Missione*): Per le finalità operative verso autisti e logistica di sede.
  * Capitolo 8 (*Panoramica del Dominio Logistico*): Per la modellazione esecutiva dei flussi sul campo.
  * Capitolo 13 (*Data Lineage*): Per la disciplina di custodia e tracciabilità dei dati.
  * Capitolo 14 (*Pipeline Completa dei Dati*): Per la sequenza tecnica dei passaggi informativi.

### 1.1 Scopo
Definire il pilastro filosofico ed istituzionale su cui poggia LogiDesk. Il presente capitolo stabilisce l'assioma fondativo del sistema, affrancando la gestione logistica dalla dipendenza dai supporti documentali per elevarla a governo proattivo della conoscenza e degli eventi operativi sul territorio.

### 1.2 Contesto
La distribuzione merci nell'ambito del trasporto merci su strada e della distribuzione capillare è stata storicamente subordinata alla rigidità del supporto documentale cartaceo ed al condizionamento dei formati elettronici proprietari. Questo approccio basato sul "documento" ha generato nel tempo una grave frammentazione dei flussi, una dipendenza dall'inserimento manuale dei dati ed un'opacità strutturale tra il momento in cui una merce viene ordinata ed il momento in cui viene fisicamente consegnata. LogiDesk nasce per ribaltare questo paradigma, ponendo la sovranità dell'informazione e la certezza dell'evento al centro dell'architettura di qualsiasi Azienda utilizzatrice.

### 1.3 Visione Strategica: Il Principio Universale
La visione del progetto si fonda su un principio immortale e svincolato da qualsiasi epoca o tecnologia:

> **"La logistica non deve essere governata dai documenti, ma dalle informazioni."**

I documenti sono rappresentazioni temporanee, imperfette e cangianti. Le informazioni e gli eventi fisici che esse descrivono sono la sola realtà oggettiva del dominio. La piattaforma si configura come l'**orchestratore universale della catena distributiva**, garantendo che la realtà operativa sul territorio preceda, governi e validi ogni rappresentazione informale o contabile.

### 1.4 La Catena del Valore Informativo (Piramide della Conoscenza)
La piattaforma guida ed organizza il processo evolutivo dell'informazione secondo una catena concettuale rigida ed inviolabile:

```text
┌──────────────────────────────────────────────────────────────────────────────────┐
│                   LA CATENA DEL VALORE INFORMATIVO DEL SISTEMA                   │
├──────────────────────────────────────────────────────────────────────────────────┤
│ 1. DOCUMENTO   : Supporto estrinseco e volatile (PDF, file, carta, XML, API)      │
│       │                                                                          │
│       ▼                                                                          │
│ 2. DATO        : Elemento grezzo estratto, strutturato e disaccoppiato           │
│       │                                                                          │
│       ▼                                                                          │
│ 3. INFORMAZIONE: Contestualizzazione del dato nel Dominio (Punto, Fermata, DDT)   │
│       │                                                                          │
│       ▼                                                                          │
│ 4. CONOSCENZA  : Comprensione delle dinamiche geografiche, vincoli e flussi       │
│       │                                                                          │
│       ▼                                                                          │
│ 5. VALORE      : Creazione di efficienza, trasparenza e qualità operativa        │
└──────────────────────────────────────────────────────────────────────────────────┘
```

Il software ha lo scopo primario di elevare continuamente l'azienda dal livello grezzo del *Documento* al livello supremo del *Valore*. L'Azione e la Decisione rappresentano i veicoli intermedi; la generazione di **Valore** (operativo per il vettore, commerciale per il committente, ergonomico per l'autista e di servizio per il destinatario) costituisce il fine ultimo ed immutabile dell'intera piattaforma.

### 1.5 Eventi Logistici vs Sorgenti Informative
La piattaforma non è un gestore di file o un archiviatore di documenti. **LogiDesk gestisce Eventi Logistici**.

* **Sorgenti Informative**: I PDF, i fogli di calcolo, le chiamate via web-service, i messaggi strutturati o la carta fisica rappresentano unicamente *veicoli temporanei di trasporto del dato*. Essi possono mutare nel tempo, scomparire o essere sostituiti da nuovi standard senza che la logica di business ne sia scossa.
* **Eventi Logistici**: L'arresto reale del veicolo presso un punto geografico, l'atto fisico di consegna di un collo, l'attraversamento di una finestra oraria, il rilevamento della sosta e la validazione della ricezione costituiscono *Eventi Logistici Immutabili*.

La piattaforma astrae completamente la natura della sorgente informativa, convertendo qualsiasi input esterno in un Evento Logistico univocamente identificato e tracciato nel tempo.

### 1.6 Principi Fondamentali della Visione
1. **Neutralità e Pariteticità Multi-Tenant**: Nessun committente commerciale possiede privilegi di dominio o d'infrastruttura rispetto agli altri. La piattaforma garantisce un isolamento ed una dignità informatica del tutto paritetica.
2. **Sovranità dell'Azienda utilizzatrice**: La pianificazione reale degli itinerari, l'assegnazione delle risorse umane e dei veicoli, l'ottimizzazione del carico e la gestione della flotta spettano all'Azienda che utilizza LogiDesk.
3. **Resilienza e Continuità Operativa**: Il sistema garantisce l'operatività sul campo in qualsiasi scenario geografico o di rete, preservando la capacità di registrare eventi anche in assenza temporanea di connettività.
4. **Tracciabilità Immutabile (Data Lineage)**: L'origine di qualsiasi evento logistico deve poter essere ricostruita con esattezza matematica dal momento dell'ingestione fino alla conservazione storica decennale.

### 1.7 Implicazioni sul Dominio
* L'entità *Tenant* viene formalizzata come identificativo puro del committente aziendale, privata di qualsiasi ruolo strutturale di governo sull'infrastruttura software.
* L'entità *Punto di Consegna* è un master tenant-scoped. Due committenti che servono lo stesso indirizzo mantengono due punti distinti; soltanto le Fermate Giornaliere possono essere riconosciute come co-locate dal Journey Engine, senza fusione anagrafica.
* Il *Viaggio Operativo Finale* appartiene concettualmente al Bounded Context del Vettore, svincolato dalle proposte di carico o dalle partizioni documentali fornite dai singoli committenti.

### 1.8 Implicazioni Architetturali
* **Disaccoppiamento delle Sorgenti**: L'architettura separa nettamente gli adattatori di ingestione (Parser) dal cuore del modello di dominio, consentendo l'aggiunta di nuove fonti informative a impatto zero sul motore operativo.
* **Astrazione dei Bucket di Archiviazione**: Eliminazione di qualsiasi percorso o cartella privilegiata a level radice di storage, uniformando la conservazione dei report under la gerarchia aziendale del relativo tenant.
* **Progettazione Event-Driven**: L'infrastruttura muta lo stato del sistema in risposta all'avvenire di eventi operativi verificati, non alla semplice presenza di file archiviati.

### 1.9 La Tecnologia come Strumento Evolutivo (Visione a 20–30 Anni)
La Visione strategica della piattaforma è **interamente indipendente dallo stack tecnologico di qualsiasi epoca**. 

Linguaggi di programmazione, framework frontend o backend, motori di database, infrastrutture cloud, modelli di intelligenza artificiale, algoritmi di routing, droni o veicoli a guida autonoma costituiscono unicamente **strumenti transitori ed evolutivi**:
* **Indipendenza dai Mezzi Tecnologici**: Qualsiasi componente tecnologico potrà essere sostituito, aggiornato o rifondato nel tempo senza che l'identità del progetto, il linguaggio ubiquo o i principi di dominio subiscano alcuna alterazione.
* **Maturità e Proattività Sistemica**: L'evoluzione della piattaforma nel corso dei prossimi decenni si misurerà nella capacità di elevare l'autonomia decisionale del sistema, intercettare ed auto-correggere le anomalie delle sorgenti prima dell'uscita dei veicoli e trasformare l'esperienza sul campo in conoscenza predittiva.
* **Orchestrazione Simbiotica**: Capacità di coordinare in modo trasparente operatori umani e tecnologie emergenti, mantenendo inalterati i pilastri fondativi della centralità dell'Evento Logistico e della tracciabilità immutabile.

### 1.10 Collegamenti ai Documenti Core
* **[`README.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/README.md)**: Sezione 1 (Inquadramento generale) e Sezione 8 (Livelli di intervento).
* **[`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md)**: Sezione 1 (Bounded Context Vettore vs Committenti) e Sezione 3 (Modello dei Committenti).
* **[`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)**: Sezione 2 (Visione del Progetto) e Sezione 3 (Identità Aziendale e Ruoli).

### 1.11 Collegamenti alla Documentazione Specialistica
* **[`.agent/workflows/workflow_automazione.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/.agent/workflows/workflow_automazione.md)**: Panoramica concettuale del motore di elaborazione.

### 1.12 Stato del Capitolo
* **Stato**: `[DEFINITIVO]`






---

## M-002 — Missione

### M-002.0 Perimetro
* **Tratta**: La ragione d'essere operativa quotidiana di LogiDesk, l'impegno verso i beneficiari diretti (Azienda utilizzatrice, Autisti, Committenti e Destinatari), i risultati operativi permanenti, le responsabilità della piattaforma ed il criterio esplicito di valutazione delle funzionalità.
* **NON tratta**: La prospettiva a lunghissimo termine (demandata a M-001), la storia del progetto (M-004), la modellazione di dettaglio del dominio (M-008), gli algoritmi di calcolo delle rotte (M-024), le implementazioni dei parser (M-016), le configurazioni di sicurezza multi-tenant (M-020) o i KPI numerici puntuali (M-028).
* **Demanda a**: 
  * Capitolo M-001 (*Visione del Progetto*): Per i pilastri filosofici ed il principio universale.
  * Capitolo M-003 (*Obiettivi Strategici*): Per le tappe di sviluppo ed i traguardi quantitativi.
  * Capitolo M-006 (*Problema di Business che l'App Risolve*): Per l'analisi dettagliata delle inefficienze storiche.
  * Capitolo M-008 (*Panoramica del Dominio Logistico*): Per la formalizzazione di entità, Bounded Contexts ed eventi.
  * Capitolo M-009 (*Visione Multi-Tenant*): Per l'isolamento e la pariteticità tra committenti.
  * Capitolo M-010 (*Visione Offline First*): Per l'ergonomia sul dispositivo mobile dell'autista.
  * Capitolo M-013 (*Data Lineage*): Per la tracciabilità delle trasformazioni dato.
  * Capitolo M-021 (*Viaggi*): Per la modellazione operativa dell'itinerario e delle fermate.

### M-002.1 Scopo
Definire l'impegno operativo quotidiano di LogiDesk nel trasformare le informazioni eterogenee di trasporto in Valore misurabile. Se il Capitolo M-001 stabilisce la *Visione*, il Capitolo M-002 stabilisce la *Missione* quotidiana sul territorio.

### M-002.2 Contesto
La distribuzione merci capillare nell'ambito del trasporto su strada si svolge in un ambiente altamente instabile, caratterizzato da variabilità dei volumi, disomogeneità delle sorgenti dati fornite dai diversi committenti commerciali, vincoli di sosta sul territorio e complessità operative per gli autisti. In questo contesto, LogiDesk agisce come motore operativo dell'**Azienda utilizzatrice**, dal momento dell'ingestione fino alla consegna fisica e alla rendicontazione finale.

### M-002.3 Missione e Principio Guida
La Missione della piattaforma deriva direttamente dalla catena del valore informativo definita in M-001 (*Documento ➔ Dato ➔ Informazione ➔ Conoscenza ➔ Valore*) ed è sintetizzata dal seguente **Principio Guida dell'Operatività**:

> **"Trasformare l'incertezza operativa e la frammentazione informativa in Valore quotidiano, affidabile e misurabile per il Vettore, gli Autisti, i Committenti ed i Destinatari."**

La piattaforma non si limita a "digitalizzare documenti cartacei" o ad archiviare file. La sua Missione consiste nell'organizzare proattivamente la conoscenza logistica per eliminare gli errori operativi, ottimizzare le risorse sul campo, proteggere il lavoro umano ed assicurare la massima qualità del servizio distributivo.

### M-002.4 Beneficiari della Missione e Valore Generato
La Missione si declina in impegni concreti e trasparenti verso i quattro attori principali del dominio logistico:

#### 1. Azienda utilizzatrice
* **Governo Autonomo della Distribuzione**: Garantire al vettore la piena sovranità organizzativa nella trasformazione delle proposte di carico eterogenee in Viaggi Operativi Finali unificati ed ottimizzati.
* **Efficienza Esecutiva**: Ridurre chilometraggi a vuoto, tempi improduttivi di sosta, sovrapposizioni di percorso e consumo inefficiente della flotta aziendale.
* **Certezza Contabile ed Operativa**: Fornire dati matematicamente certi e non manipolabili per la consuntivazione delle presenze degli autisti, il controllo di gestione e la fatturazione delle prestazioni di trasporto.

#### 2. Autisti sul Campo
* **Semplificazione ed Ergonomia**: Fornire una guida chiara, lineare ed inequivocabile per l'esecuzione del viaggio, eliminando ambiguità sui punti di consegna, sulle finestre orarie e sulle merci da scaricare.
* **Resilienza Offline**: Garantire la piena continuità operativa dell'applicazione mobile anche in totale assenza di connettività cellulare o in condizioni ambientali avverse.
* **Protezione dallo Stress Operativo**: Ridurre la necessità di inserimenti manuali ripetitivi o duplicati, consentendo all'autista di concentrarsi sulla guida sicura e sulle operazioni fisiche di sosta.

#### 3. Committenti Commerciali (Tenants)
* **Riservatezza ed Isolamento Rigoroso**: Assicurare che i dati commerciali di ciascun committente siano rigorosamente protetti, isolati e non accessibili da altri tenant.
* **Pariteticità Multi-Tenant**: Trattare ogni committente con pari dignità informatica ed infrastrutturale, senza privilegi di canale o di radice.
* **Tracciabilità e Rendicontazione Verificabile**: Garantire la ricostruibilità matematica (Data Lineage) di ciascun Documento di Trasporto (DDT), dalla sorgente d'ingestione fino al report di avvenuta consegna.

#### 4. Destinatari delle Consegne
* **Puntualità e Rispetto delle Finestre Orarie**: Aumentare la prevedibilità degli arrivi e ridurre i ritardi di consegna presso i punti fisici sul territorio.
* **Integrità e Correttezza della Merce**: Minimizzare gli errori di scarico, le inversioni di collo ed i disservizi distributivi.
* **Trasparenza del Servizio**: Fornire la certezza dell'avvenuta consegna attraverso rilevazioni oggettive ed immutabili sul luogo della sosta.

### M-002.5 Risultati Permanenti della Missione
Per adempiere alla propria ragione d'essere, la piattaforma deve perseguire su base quotidiana otto risultati operativi permanenti:

1. **Riduzione dell'Errore Umano**: Prevenire errori di ordinamento, duplicazioni, omissioni, associazioni errate tra merci e punti di scarico o smarrimento di dati lungo la filiera.
2. **Isolamento e Confrontabilità Territoriale**: Identificare univocamente ogni *Punto di Consegna* nello scope del proprio tenant. La coincidenza geografica tra punti di tenant diversi può ottimizzare il viaggio, ma non unifica master, codici, contatti o regole commerciali.
3. **Ottimizzazione Operativa della Flotta**: Minimizzare la percorrenza chilometrica, la durata dei viaggi e la congestione delle risorse del vettore.
4. **Continuità Ininterrotta del Servizio**: Garantire che qualsiasi interruzione di rete o degrado tecnologico non blocchi l'esecuzione delle consegne sul campo.
5. **Tracciabilità End-to-End Immutabile**: Mantenere la storia completa delle trasformazioni subite dai dati, rendendo ogni evento di consegna auditabile in qualsiasi momento.
6. **Pariteticità Multi-Tenant Strutturale**: Impedire che vincoli o specificità di un singolo committente alterino la struttura globale o l'isolamento della piattaforma.
7. **Sovranità Operativa dell'Azienda**: Separare nettamente le richieste commerciali ricevute dalle decisioni di pianificazione, assegnazione ed esecuzione adottate dall'Azienda utilizzatrice.
8. **Produzione di Valore Verificabile**: Rendere quantificabile e dimostabile il beneficio generato dal sistema per tutti gli attori coinvolti.

### M-002.6 Principi Fondamentali della Missione
1. **L'Operatività Precede la Burocrazia**: Nessun vincolo documentale o burocratico deve ostacolare la sicurezza dell'autista o la riuscita della sosta fisica sul territorio.
2. **Trasparenza e Neutralità del Dato**: La piattaforma registra e presenta i fatti operativi con assoluta imparzialità, senza manipolazioni o alterazioni artificiali.
3. **Disaccoppiamento tra Proposta di Carico ed Esecuzione**: Le informazioni ricevute dai committenti costituiscono *proposte di carico*; l'itinerario reale costituisce il *Viaggio Operativo del Vettore*.
4. **Ergonomia Come Fattore di Sicurezza**: Un'interfaccia mobile semplice ed efficiente riduce il carico cognitivo dell'autista e promuove la sicurezza stradale.

### M-002.7 Implicazioni sul Dominio
* L'entità *Viaggio Operativo Finale* viene modellata nel Bounded Context del Vettore come aggregato autonomo e sovrano, composto da fermate geografiche ordinate in base ai vincoli territoriali reali.
* L'entità *Punto di Consegna* è definita dalle sue coordinate geografiche e caratteristiche di sosta, separata concettualmente dai *Clienti Commerciali* censiti nei sistemi gestionali dei singoli committenti.
* L'atto di *Consegna* viene formalizzato come *Evento Logistico di Dominio* corredato da riscontri temporali, geografici ed operativi non modificabili.

### M-002.8 Implicazioni Architetturali
* **Architettura Event-Driven e Disaccoppiata**: Il sistema reagisce all'accadimento di eventi operativi verificati sul campo, mantenendo i moduli di ingrandimento/ingestione separati dal motore di esecuzione.
* **Motore di Sincronizzazione Offline-First**: L'architettura mobile adotta un modello di persistenza locale e coda di transazioni asincrone con riconciliazione automatica al ripristino della connettività.
* **Tracciabilità Integrata nelle Pipeline**: Ogni fase di elaborazione (dall'ingestione del file alla generazione dei report) registra il proprio stato e la propria datazione nell'audit trail aziendale.

### M-002.9 Criterio di Coerenza delle Funzionalità
Per garantire che lo sviluppo del software rimanga fedele alla propria ragione d'essere, la piattaforma applica un principio di valutazione vincolante per ogni futura estensione o refactoring:

> **"Una funzionalità è coerente con la Missione soltanto se genera Valore verificabile, riduce l'incertezza operativa, preserva la tracciabilità o migliora concretamente il lavoro degli attori del dominio."**

Qualsiasi proposta di modifica, nuova schermata o componente tecnico che introduca complessità senza soddisfare direttamente almeno uno di questi criteri deve essere considerata spuria e sottoposta a revisione prima dell'approvazione.

### M-002.10 Collegamenti ai Documenti Core
* **[`README.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/README.md)**: Sezione 1 (Inquadramento generale del progetto e beneficiari).
* **[`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md)**: Sezione 1 (Bounded Context Vettore vs Committenti) e Sezione 4 (Gestione Consegne e Viaggi).
* **[`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)**: Sezione 3 (Identità Aziendale e Ruoli) e Sezione 5 (Motore Mobile Offline).
* **[`OPERATIONS.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/OPERATIONS.md)**: Sezione 2 (Procedure di Monitoraggio ed Audit Operativo).

### M-002.11 Collegamenti alla Documentazione Specialistica
* **[`.agent/workflows/Gestione CONSEGNE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/.agent/workflows/Gestione%20CONSEGNE.md)**: Workflow operativo dettagliato dell'esecuzione delle consegne sul campo.

### M-002.12 Stato del Capitolo
* **Stato**: `[BOZZA]`


---

## M-003 — Obiettivi Strategici
* **Scopo del Capitolo**: Illustrare i traguardi aziendali e tecnologici a medio-lungo termine. Tratterà la scalabilità multi-committente paritetica, l'indipendenza operativa su campo via mobile, la riduzione dei tempi di geocoding ed il passaggio all'orchestrazione autonoma.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-004 — Storia ed Evoluzione del Progetto
* **Scopo del Capitolo**: Raccontare la nascita dell'infrastruttura, dalle prime soluzioni locali accentrate su un unico committente storico (DNR) fino alla rifondazione architetturale v3.00 ed alla formalizzazione delle 21 sezioni di governance.
* **Documenti Core Collegati**: [`AGENTS.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/AGENTS.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-005 — Profilo dell'Azienda utilizzatrice
* **Scopo del Capitolo**: Definire l'organizzazione che utilizza LogiDesk, i propri dati fiscali, il personale, i mezzi e gli asset logistici, mantenendola distinta sia dal prodotto software sia dai committenti commerciali serviti.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-006 — Problema di Business che l'App Risolve
* **Scopo del Capitolo**: Dettagliare le criticità operative del trasporto merci su strada: frammentazione dei formati DDT (PDF, Excel, carte fisiche), inefficienze dei percorsi, sovrapposizione di soste nello stesso punto di consegna e complessità di rendicontazione.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`OPERATIONS.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/OPERATIONS.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-007 — Modello di Business
* **Scopo del Capitolo**: Spiegare le dinamiche economiche di valorizzazione dei servizi resi dall'Azienda utilizzatrice ai committenti: calcolo dei corrispettivi distributivi basati su km, tappe, colli, peso, navette ed accessori di consegna.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-008 — Panoramica del Dominio Logistico
* **Scopo del Capitolo**: Offrire una mappa concettuale dell'intero ecosistema della distribuzione: dall'arrivo del camion di linea in deposito fino all'esito della consegna al punto finale (ristorante, bar, scuola) con tracciamento HR dell'autista.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md)
* **Documenti Specialistici Collegati**: [`.agent/workflows/Gestione CONSEGNE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/.agent/workflows/Gestione%20CONSEGNE.md)
* **Stato**: `[DA COMPILARE]`

---

## M-009 — Visione Multi-Tenant
* **Scopo del Capitolo**: Descrivere la filosofia di isolamento e pariteticità dei committenti (DNR, Cattel, GranChef, Bauer), eliminando qualsiasi privilegio strutturale legacy e garantendo l'interoperabilità su viaggi misti.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-010 — Visione Offline First
* **Scopo del Capitolo**: Illustrare il principio di resilienza dell'applicazione su dispositivi mobili operanti in zone prive di copertura di rete cellular (gallerie, garage, valli), tramite cache persistente IndexedDB e sincronizzazione differita.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-011 — Visione AI Native
* **Scopo del Capitolo**: Delineare la traiettoria futura in cui l'intelligenza artificiale non è un semplice componente aggiuntivo, ma l'ossatura autonoma di classificazione file, geocoding intelligente ed auditing della sicurezza.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-012 — Visione dell'Orchestratore AI
* **Scopo del Capitolo**: Presentare la figura dell'Orchestratore Centrale AI e della sua rete di sub-agenti specializzati capaci di supervisionare la pipeline dei dati ed il rispetto della governance in tempo reale.
* **Documenti Core Collegati**: [`AGENTS.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/AGENTS.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-013 — Data Lineage
* **Scopo del Capitolo**: Descrivere la filosofia della tracciabilità immutabile del dato: ogni informazione (dal peso del collo al DDT originario) mantiene la catena di custodia fino all'archivio ultra-sessantennale.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: [`.agent/workflows/workflow_automazione.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/.agent/workflows/workflow_automazione.md)
* **Stato**: `[DA COMPILARE]`

---

## M-014 — Pipeline Completa dei Dati
* **Scopo del Capitolo**: Spiegare concettualmente gli 8 passaggi del dato dall'acquisizione del file di input fino alla generazione delle distinte di viaggio, alla rendicontazione delle presenze ed alla fatturazione.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: [`.agent/workflows/workflow_automazione.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/.agent/workflows/workflow_automazione.md)
* **Stato**: `[DA COMPILARE]`

---

## M-015 — Importazione dei Dati
* **Scopo del Capitolo**: Dettagliare la filosofia di gestione dell'ingestione multiformato (PDF cumulativi, file Excel foglio unico/multi-foglio, file TXT) in modalità sicura e controllata.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-016 — Parser
* **Scopo del Capitolo**: Presentare il ruolo degli adattatori di parsing isolati nel backend Python, progettati per convertire dati non strutturati o semi-strutturati nei modelli di dominio del sistema.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: [`.agent/workflows/workflow_automazione.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/.agent/workflows/workflow_automazione.md)
* **Stato**: `[DA COMPILARE]`

---

## M-017 — Punti di Consegna
* **Scopo del Capitolo**: Definire l'entità geografica del Punto di Consegna sul territorio, distinguendolo dal codice cliente commerciale e spiegando la gestione degli indirizzi e delle coordinate GPS.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-018 — Clienti
* **Scopo del Capitolo**: Spiegare l'anagrafica dei Clienti Commerciali appartenenti a ciascun committente, la loro associazione ai Punti di Consegna e la conservazione delle note operative sul campo.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-019 — Committenti
* **Scopo del Capitolo**: Definire l’identità aziendale dei committenti dell'Azienda utilizzatrice (DNR, Cattel, GranChef, Bauer), la gestione dei loro listini ed il rispetto della loro riservatezza commerciale.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-020 — Tenant
* **Scopo del Capitolo**: Spiegare la rappresentazione informatica del Tenant (`tenantId` e `sourceChannel`) come chiave di partizionamento dei dati e come garanzia di isolamento strutturale.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-021 — Viaggi
* **Scopo del Capitolo**: Spiegare la natura evolutiva del Viaggio: dalla proposta di carico del committente fino all'itinerario operativo reale assegnato al veicolo dell'Azienda utilizzatrice.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: [`.agent/workflows/Gestione CONSEGNE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/.agent/workflows/Gestione%20CONSEGNE.md)
* **Stato**: `[DA COMPILARE]`

---

## M-022 — Distinte
* **Scopo del Capitolo**: Descrivere il valore operativo della Distinta di Viaggio (foglio di carico e sequenza consegne) prodotta in PDF e stampata o inviata sul dispositivo dell'autista.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`OPERATIONS.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/OPERATIONS.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-023 — DDT
* **Scopo del Capitolo**: Dettagliare la gestione dei Documenti di Trasporto, distinguendo l'origine dei PDF nativi (`ORIGINAL_DDT`) dai documenti cartacei coperti da segnaposto A4 (`DELIVERY_PLACEHOLDER`).
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-024 — Routing
* **Scopo del Capitolo**: Presentare la filosofia di calcolo dei percorsi, il consumo delle API di geolocalizzazione ed il tracciamento delle distanze reali tra i depositi ed i punti di sosta.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-025 — Ottimizzazione
* **Scopo del Capitolo**: Descrivere il ruolo degli algoritmi di ottimizzazione (OR-Tools / Greedy) per ridurre i tempi di guida, rispettare i vincoli orari delle scuole/locali e ridurre le emissioni.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-026 — Presenze
* **Scopo del Capitolo**: Spiegare l'integrazione del modulo HR per il personale autisti (registrazione orari, straordinari, pause) e l'associazione con la targa ed i viaggi eseguiti.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-027 — Fatturazione
* **Scopo del Capitolo**: Delineare il principio contabile di rendicontazione dei trasporti emessi dall'Azienda utilizzatrice verso i committenti, fondato sull'esattezza dei dati di sosta e dei colli.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-028 — KPI
* **Scopo del Capitolo**: Presentare gli indicatori chiave di prestazione (percentuale di consegne puntuali, colli per ora, costo per sosta, efficienza carburante) monitorati dal sistema.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-029 — Architettura Evolutiva
* **Scopo del Capitolo**: Spiegare la capacità dell'infrastruttura cloud di adattarsi nel tempo a nuovi volumi, nuovi committenti ed integrazioni esterne senza richiedere riscritture del core.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-030 — Roadmap del Progetto
* **Scopo del Capitolo**: Delineare la traiettoria di sviluppo organizzata nelle Fasi A-G, dalla messa in sicurezza degli ambienti fino al rilascio dell'Orchestratore AI.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-031 — Principi Architetturali
* **Scopo del Capitolo**: Ricapitolare i pilastri tecnici inviolabili (Idempotenza, Quarantena anomalie, Audit Trail, Guardie anti-troncamento, Soft Delete).
* **Documenti Core Collegati**: [`AGENTS.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/AGENTS.md), [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-032 — Glossario ad Alto Livello
* **Scopo del Capitolo**: Fornire una visione sintetica e divulgativa dei concetti primari del manifesto per permettere una rapida fruizione da parte di qualsiasi stakeholder.
* **Documenti Core Collegati**: [`DOMAIN_MODEL.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/DOMAIN_MODEL.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-033 — Collegamenti ai Documenti Core
* **Scopo del Capitolo**: Mappare formalmente la relazione ed i puntatori verso i 5 documenti della Base di Conoscenza Obbligatoria (README, AGENTS, DOMAIN_MODEL, ARCHITECTURE, OPERATIONS).
* **Documenti Core Collegati**: Tutti i 5 Documenti Core
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-034 — Collegamenti alla Documentazione Specialistica
* **Scopo del Capitolo**: Mappare l'elenco dei documenti specialistici di Livello 2 (UI Style Guide, Workflows, Disaster Recovery) ed il loro contesto di consultazione.
* **Documenti Core Collegati**: [`README.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/README.md)
* **Documenti Specialistici Collegati**: Tutti i documenti di Livello 2
* **Stato**: `[DA COMPILARE]`

---

## M-035 — Stato Attuale del Progetto
* **Scopo del Capitolo**: Descrivere la fotografia reale dell'applicazione alla data corrente: versione v3.00, ambienti Dev/Prod attivi, governance stabilizzata.
* **Documenti Core Collegati**: [`README.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/README.md), [`OPERATIONS.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/OPERATIONS.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`

---

## M-036 — Visione Futura
* **Scopo del Capitolo**: Concludere il manifesto con il quadro prospettico a lungo termine: piattaforma totalmente autonoma, multi-committente universale ed impatto zero sulle inefficienze logistiche.
* **Documenti Core Collegati**: [`ARCHITECTURE.md`](file:///H:/Il%20mio%20Drive/App/AppLogSolutionsWeb/ARCHITECTURE.md)
* **Documenti Specialistici Collegati**: Nessuno
* **Stato**: `[DA COMPILARE]`



## M-037 — Governance degli Ambienti e Strategia di Cutover (Integrazione Target)

### 37.1 Terminologia Ufficiale e Ruoli
- **PRODUZIONE (log-solution-60007)**: Ruolo strategico: LEGACY_OPERATIONAL_FROZEN. È l'app legacy operativa attuale, congelata rispetto al refactoring. Serve come fonte read-only di dati/confronto.
- **CANTIERE (log-solutions-cantiere)**: Ruolo strategico: NEW_INDEPENDENT_APPLICATION_ENTITY. È la nuova entità applicativa autonoma, con proprio modello dati, repository, pipeline e struttura Firebase. "CANTIERE MUST WORK STANDALONE".
- **SVILUPPO**: Ruolo strategico: SEPARATE_APPLICATION_ENVIRONMENT. Ambiente distinto da Produzione e Cantiere.
- **TARGET_LOGIDESK**: L'architettura definitiva progettata, verso la quale CANTIERE deve convergere.

### 37.2 Strategia di Separazione e Cutover
Viene istituito un **PRODUCTION_FREEZE** (nessuna modifica strutturale alla produzione, salvo hotfix autorizzati).
CANTIERE e PRODUZIONE dovranno avere **repository Git separati** e **progetti Firebase completamente separati** (Firestore, Storage, Auth, Functions, Rules, Hosting).
La futura sostituzione non sarà un deploy sopra l'esistente, ma un **CUTOVER_PLAN** formalizzato tra due applicazioni distinte.



## AGGIORNAMENTO LOGIDESK
- PRODUCT_NAME = LogiDesk
- TARGET_REPOSITORY = LogiDesk

## 🛡️ PROJECT DOCUMENTATION & AI AGENT GOVERNANCE

### 1. GERARCHIA DOCUMENTALE

La documentazione è strutturata in 5 livelli gerarchici per separare visione, regole di dominio e implementazione:

**LIVELLO 0 — PROJECT ORCHESTRATOR**
- PROJECT_MANIFEST.md (Governa la visione globale, roadmap, domini, registro e governance)

**LIVELLO 1 — CORE PROJECT DOCUMENTS**
- README.md
- AGENTS.md
- DOMAIN_MODEL.md
- ARCHITECTURE.md
- OPERATIONS.md

**LIVELLO 2 — DOMAIN AUTHORITIES**
Documenti specialistici e prescrittivi per specifici domini architetturali (esempi):
- LOGIDESK_DATA_ARCHITECTURE_PLAN.md
- LOGIDESK_COMPANY_TENANT_MODEL.md (PLANNED)
- LOGIDESK_INGESTION_AI_PLAN.md (PLANNED)
- LOGIDESK_JOURNEY_ARCHITECTURE.md (PLANNED)
- LOGIDESK_BILLING_MODEL.md (PLANNED)
- LOGIDESK_SECURITY_MODEL.md (PLANNED)
- LOGIDESK_AI_AGENT_ARCHITECTURE.md (PLANNED)

**LIVELLO 3 — IMPLEMENTATION / MIGRATION DOCUMENTS**
- Specifiche tecniche per M5/M6/M6A, hardening plans, piani di migrazione tecnici.

**LIVELLO 4 — HISTORICAL / ARCHIVED**
- Documenti conservati sotto ARCHIVIO_STORICO (non sono più fonti operative di verità).

### 2. AUTHORITY SCOPE E STANDARD DOCUMENTALE

Per ogni documento di Livello 2 (Domain Authority) deve essere compilato uno standard header prescrittivo, ad esempio:

**DOCUMENT ROLE**: Domain authority
**Authority Scope**: Target Data Architecture, Master vs Operational Data, Migration Policy
**Upstream**: PROJECT_MANIFEST.md, DOMAIN_MODEL.md
**Downstream**: LOGIDESK_INGESTION_AI_PLAN.md, LOGIDESK_JOURNEY_ARCHITECTURE.md
**Related Agents**: IngestionAgent, PlanningAgent
**Status**: ACTIVE
**Version**: 1.0
**Last Reviewed**: Data corrente
**Supersedes**: (opzionale)
**Superseded By**: (opzionale)

*(Le limitazioni "CAN_OVERRIDE" / "CANNOT_OVERRIDE" tutelano i confini di ciascun dominio; ad esempio il piano dati non può sovrascrivere regole di sicurezza esterne allo scope dati).*

### 3. DOCUMENTATION & DOMAIN REGISTRY

| DOMAIN | AUTHORITATIVE_DOCUMENT | STATUS | OWNER | UPSTREAM | DOWNSTREAM |
|---|---|---|---|---|---|
| PROJECT GOVERNANCE | PROJECT_MANIFEST.md | ACTIVE | Project Owner | - | Livello 1 |
| DOMAIN MODEL | DOMAIN_MODEL.md | ACTIVE | Domain Expert | PROJECT_MANIFEST | Livello 2 |
| DATA ARCHITECTURE | LOGIDESK_DATA_ARCHITECTURE_PLAN.md | ACTIVE | Data Architect | PROJECT_MANIFEST, DOMAIN_MODEL | INGESTION, JOURNEY |
| COMPANY/TENANT | LOGIDESK_COMPANY_TENANT_MODEL.md | PLANNED | Domain Expert | DATA ARCHITECTURE | BILLING, SECURITY |
| INGESTION | LOGIDESK_INGESTION_AI_PLAN.md | PLANNED | System Arch | DATA ARCHITECTURE | JOURNEY ENGINE |
| AI AGENTS | LOGIDESK_AI_AGENT_ARCHITECTURE.md| PLANNED | AI Lead | PROJECT_MANIFEST | OPERATION |
| JOURNEY ENGINE | LOGIDESK_JOURNEY_ARCHITECTURE.md | PLANNED | Domain Expert | DATA ARCHITECTURE | PLANNING/MAPS |
| PLANNING/MAPS | LOGIDESK_PLANNING_MAPS_PLAN.md | PLANNED | Routing Eng | JOURNEY ENGINE | DRIVER EXECUTION |
| DRIVER EXECUTION| LOGIDESK_DRIVER_EXECUTION.md | PLANNED | Domain Expert | JOURNEY ENGINE | OPERATIONS |
| BILLING | LOGIDESK_BILLING_MODEL.md | PLANNED | Domain Expert | JOURNEY ENGINE | REPORTS |
| SECURITY/PERMISSIONS| LOGIDESK_SECURITY_MODEL.md | PLANNED | Security Arch | PROJECT_MANIFEST | Livello 3 |
| OFFLINE/SYNC | LOGIDESK_OFFLINE_SYNC_MODEL.md | PLANNED | System Arch | DATA ARCHITECTURE | DRIVER EXECUTION |
| OPERATIONS | OPERATIONS.md | ACTIVE | DevOps | PROJECT_MANIFEST | IMPLEMENTATION |
| UI/BRANDING | LOGIDESK_UI_BRANDING_MODEL.md | PLANNED | UX/UI Lead | COMPANY/TENANT | - |
| MIGRATION | LOGIDESK_MIGRATION_POLICY.md | PLANNED | Data Architect | DATA ARCHITECTURE | IMPLEMENTATION |

### 4. CONFLICT RESOLUTION RULES

Le regole per la risoluzione dei conflitti tra documenti e le relative competenze sono inflessibili:
1. **PROJECT_MANIFEST governa**: visione globale, domini, roadmap, registry, governance e regole d'ingaggio degli agenti.
2. **DOMAIN_MODEL governa**: semantica delle entità, relazioni e tassonomia.
3. **Documento Domain Authority governa**: esclusivamente il proprio ambito tecnico (scope).
4. **AGENTS.md governa**: il comportamento operativo standard, l'etica e i vincoli degli agenti AI nel repository.
5. **ARCHITECTURE.md governa**: l'architettura software generale e la topologia dei sistemi.
6. **OPERATIONS.md governa**: procedure operative, deploy, monitoring e manutenzione.
7. **Documenti migration/spec**: NON possono cambiare autonomamente il modello target del DB. Se divergono, sono in errore.
8. **Documenti storici**: NON sono fonti di verità operative e non devono essere usati per estrarre regole correnti.

Se due documenti autorevoli sembrano contraddirsi: CONFLICT_FOUND → L'agente si **FERMA (STOP)** → identifica gli scope coinvolti → verifica quale documento ha authority su quel tema → se il conflitto attraversa più domini: HUMAN ARCHITECTURAL DECISION REQUIRED → attende decisione umana → procede all'aggiornamento di tutti i documenti coinvolti. (N.B. NON si applica la regola "vince sempre PROJECT_MANIFEST" salvo su temi esplicitamente appartenenti alla governance di progetto).

### 5. AI AGENT GOVERNANCE

**Principio Assoluto: AI AGENTS ARE DOMAIN WORKERS, NOT SOURCES OF TRUTH.**
Gli agenti artificiali assistono l'umano applicando i Domain Authorities, ma NON inventano regole non mappate.

Ciascun agente previsto (implementato o futuro) deve possedere un perimetro d'azione chiaro, con:
- AGENT_NAME: Identificativo
- MISSION: Scopo operativo
- AUTHORITY: Su quali flussi può deliberare (senza sovrascrivere i master document)
- READS: Documenti da cui estrae regole
- WRITES: Codice o documenti che è autorizzato a manipolare
- CANNOT_CHANGE: Perimetro di read-only (es. le policy di sicurezza)
- HUMAN_APPROVAL_REQUIRED: Flag per operazioni irreversibili (es. migrazioni master data)
- AUDIT_OUTPUT: Metrica obbligatoria di resoconto (es. report post-esecuzione)

*(Esempi di futuri sub-agenti: IngestionAgent, TenantOnboardingAgent, DataQualityAgent, PlanningAgent, RoutingAgent, BillingAssistant, DocumentationAgent, ProjectOrchestratorAgent)*.

### 6. PROJECT ORCHESTRATOR AGENT

Concettualmente viene istituito il ruolo del **PROJECT_ORCHESTRATOR_AGENT**.
**Responsabilità:**
- Individuare sempre il documento autorevole corretto per lo scope in esame (incluso PROJECT_MANIFEST.md per la governance).
- Rilevare preventivamente i conflitti tra gli MD e bloccare le derivazioni di codice.
- Coordinare i sub-task o i prompt all'agente di dominio più corretto.
- **NON poter sovrascrivere autonomamente una Domain Authority**.
- Richiedere obbligatoriamente una decisione umana (HUMAN ARCHITECTURAL DECISION REQUIRED) per i conflitti cross-domain.

### 7. AGENT ↔ DOCUMENT MATRIX (Concettuale)

| AGENT | PRIMARY_DOCUMENT | SECONDARY_DOCUMENTS | WRITE_SCOPE | HUMAN_APPROVAL |
|---|---|---|---|---|
| **IngestionAgent** | LOGIDESK_INGESTION_AI_PLAN.md | DATA_ARCHITECTURE_PLAN.md, DOMAIN_MODEL.md | Scrive dati normalizzati da parser | Approval required per config permanenti/onboarding tenant. |
| **PlanningAgent** | LOGIDESK_JOURNEY_ARCHITECTURE.md | DATA_ARCHITECTURE_PLAN.md, Config routing | Propone viaggi da fermate | Approval policy su salvataggio definitivo. |
| **BillingAssistant**| LOGIDESK_BILLING_MODEL.md | JOURNEY_ARCHITECTURE, Config tariffarie | Calcolo assistito | Deterministic core; l'approvazione è la freeze snapshot. |

### 8. DOCUMENT LIFECYCLE

Ogni documento (specialmente di Livello 2 e 3) ha uno stato codificato nel proprio Header:
- **DRAFT**: In stesura. Non può mai prevalere su un Authoritative.
- **ACTIVE / AUTHORITATIVE**: Fonte formale di verità attiva per il suo dominio. (Ogni Domain Authority ha UN SOLO documento Authoritative alla volta).
- **DEPRECATED**: Da non usare per i nuovi sviluppi, in attesa di sostituzione.
- **SUPERSEDED**: Sostituito. Deve contenere il link esplicito al nuovo documento che ne ha preso il posto.
- **ARCHIVED**: Sotto ARCHIVIO_STORICO. Non ha valenza operativa per le scelte attuali.

### 9. CHANGE CONTROL

Qualsiasi futura decisione o variazione strutturale è soggetta alla seguente pipeline di controllo del cambiamento (Change Control Flow):
PROPOSAL → IMPACT ANALYSIS (Agenti leggono le regole upstream/downstream) → DOCUMENT UPDATE (Redazione nel file di competenza) → HUMAN APPROVAL (Validazione dell'utente) → IMPLEMENTATION (Modifica del codice / runtime) → VALIDATION (Test) → STATUS UPDATE.

*Vincolo:* Nessun agente è autorizzato a manipolare *contemporaneamente* il codice runtime, il modello architetturale target e la policy di migrazione senza l'esplicita e frazionata autorizzazione umana in passaggi successivi.

### 10. PROJECT STATUS REGISTER

| DOMAIN | CURRENT_PHASE | STATUS | NEXT_STEP | BLOCKERS | AUTHORITATIVE_DOC |
|---|---|---|---|---|---|
| DATA ARCHITECTURE | A4 | ACTIVE | Modello UI Punti -> Articoli -> AI Ingestion | None | LOGIDESK_DATA_ARCHITECTURE_PLAN.md |
| DOCUMENT GOVERNANCE | GOV-1 | ACTIVE | Approvazione nuovi template specialistici | None | PROJECT_MANIFEST.md |

### 11. CURRENT DEVELOPMENT SCOPE
L'attuale revisione straordinaria R1 segue un ordine rigoroso per evitare entanglement:
1. consolidamento dell'identità LogiDesk e classificazione dei residui branding, persistenti e infrastrutturali;
2. consolidamento della pagina unica `fatturazione_committenti.html`, basata sul motore V2, con rimozione del doppione soltanto dopo l'inventario delle capacità uniche;
3. rimozione dell'auto-risanamento DNR e introduzione di lookup runtime tenant-strict;
4. consolidamento dei Punti di Consegna come master tenant-scoped e degli override giornalieri sulle Fermate;
5. profili di ingestione certificati che generano pulsanti rapidi; AI limitata alla scoperta dei formati nuovi/incerti;
6. inventario consumer/capacità delle restanti pagine legacy prima di qualsiasi cancellazione.

*Nota Bene*: il Preflight e il Journey Engine definitivo restano capitoli aperti. La revisione R1 non autorizza migrazioni dati, cancellazioni Firebase/Storage, merge automatici cross-tenant o riscrittura generale dei report giornalieri.


### 12. PRINCIPLE: COMMITTENTE/TENANT SINGLE SOURCE OF TRUTH

Registriamo come requisito architetturale assoluto la Single Source of Truth per l'anagrafica dei committenti/tenant:
\COMMITTENTE_TENANT_SINGLE_SOURCE_OF_TRUTH = REQUIRED\

NON devono esistere due anagrafiche indipendenti (es. una lista committenti usata per la fatturazione e una lista tenant usata per i punti di consegna). Le diverse pagine e domini devono consumare la medesima anagrafica canonica, strutturata concettualmente come:

- **AZIENDA**
  - **COMMITTENTI / TENANT** (Single Source of Truth)
    - Anagrafica del Committente
    - Configurazione del Tenant
    - Fatturazione Committente
    - Punti di Consegna
    - ...altri dati tenant-scoped

*(Nota: la struttura fisica esatta su Firestore verra' definita tramite audit in fasi successive, ma il vincolo concettuale e' gia' sancito).*
