# Inventario documentale

- Classe: EVIDENZA CONTROLLATA
- Data: 2026-11-02

## Struttura canonica introdotta

| Documento | Funzione |
|---|---|
| docs/LEGGIMI.md | ingresso unico |
| docs/progetto/STATO.md | stato reale verificato |
| docs/progetto/DECISIONI.md | decisioni e questioni aperte |
| docs/progetto/PROGRAMMA.md | sequenza 1–8 |
| docs/progetto/INCARICO_CORRENTE.md | autorizzazione corrente |
| docs/regole/GOVERNANCE_DOCUMENTALE.md | regole |
| docs/regole/MODELLO_OPERATIVO.md | azienda, committenti, punti, tempi e contatti |
| docs/regole/IMPORTAZIONI.md | profili e flussi di importazione |
| docs/regole/VIAGGI_E_COSTI.md | viaggi, routing e centro costi |
| docs/regole/FATTURAZIONE.md | fatturazione contrattuale |
| docs/procedure/GESTIONE_DOCUMENTAZIONE.md | procedura |
| docs/evidenze/AUDIT.md | prova dell'analisi |
| docs/evidenze/INVENTARI.md | inventario |
| docs/storico/REGISTRO.md | registro storico |

## Classificazione dei 39 Markdown preesistenti

| Origine | Classe | Destinazione o ruolo |
|---|---|---|
| README.md | CANONICO | ingresso breve collegato a docs/LEGGIMI.md |
| PROJECT_MANIFEST.md | CANONICO | identità e visione; non stato corrente |
| AGENTS.md | CANONICO | condotta agenti; gerarchia in transizione |
| DOMAIN_MODEL.md | CANONICO | semantica del dominio |
| ARCHITECTURE.md | CANONICO | architettura target e corrente, da separare meglio |
| OPERATIONS.md | CANONICO | procedure operative |
| docs/CODEX_HANDOFF_LOGIDESK.md | STORICO | cronologia di incarichi precedenti |
| docs/active-plans/Aggiornamento_profondo.md | DA_MERGE | progetto/DECISIONI e progetto/PROGRAMMA |
| docs/active-plans/DATA_PIPELINE_HARDENING_PLAN.md | DA_MERGE | regole future di importazione e provenienza |
| docs/active-plans/DEBT_ISOLAMENTO_TENANT_DNR.md | DA_MERGE | DG-002, DG-009 e futuro incarico runtime |
| docs/active-plans/implementation_plan.md | DA_MERGE | progetto/PROGRAMMA; resta dettaglio tecnico transitorio |
| docs/active-plans/INGESTION_SAMPLE_VALIDATION_2026-09-04.md | EVIDENZA | collaudo ingestione |
| docs/active-plans/LOGIDESK_AI_PARSER_AND_ARCHIVE_PLAN.md | DA_MERGE | importazione assistita e archivio |
| docs/active-plans/LOGIDESK_DATA_ARCHITECTURE_PLAN.md | DA_MERGE | dominio, architettura e decisioni percorsi |
| docs/active-plans/ROADMAP_OTTIMIZZAZIONE_FRONTEND.md | DA_MERGE | programma frontend |
| docs/architecture/CANTIERE_GOVERNANCE/AGENTS_CANTIERE.md | STORICO | regole del vecchio cantiere |
| docs/architecture/CANTIERE_GOVERNANCE/ARCHITECTURE_CANTIERE.md | STORICO | architettura del vecchio cantiere |
| docs/architecture/CANTIERE_GOVERNANCE/OPERATIONS_CANTIERE.md | STORICO | operazioni del vecchio cantiere |
| docs/architecture/CANTIERE_GOVERNANCE/README_CANTIERE.md | STORICO | ingresso del vecchio cantiere |
| docs/architecture/CANTIERE_GOVERNANCE/SECURITY_CANTIERE.md | EVIDENZA | fotografia sicurezza del cantiere |
| docs/architecture/CANTIERE_GOVERNANCE/VERSIONING_CANTIERE.md | STORICO | versione del vecchio cantiere |
| docs/architecture/REGISTRO_HARDCODED_APPLOGSOLUTIONSWEB.md | EVIDENZA | inventario debito di disaccoppiamento |
| docs/data-model/FIRESTORE_TARGET_SCHEMA.md | DA_MERGE | ARCHITECTURE e decisioni percorsi |
| docs/migration/CONFIG_ROOT_CUTOVER.md | EVIDENZA | migrazione configurazioni |
| docs/migration/CORE_V1_MIGRATION_PLAN.md | EVIDENZA | piano ed esiti di migrazione |
| docs/migration/DIPENDENTI_ROOT_CUTOVER.md | EVIDENZA | migrazione dipendenti |
| docs/migration/LOGIDESK_BASELINE_CERTIFICATION.md | EVIDENZA | certificazione baseline |
| docs/migration/M5_DELIVERY_POINT_MIGRATION_SPEC.md | SUPERATO | specifica precedente alla linea 609 |
| docs/migration/M5_DELIVERY_POINTS_609_LIVE_WRITE_CERTIFICATION.md | EVIDENZA | certificazione live-write 609 |
| docs/migration/M5_DELIVERY_POINTS_609_SHADOW_WRITE_SPEC.md | EVIDENZA | specifica shadow-write 609 |
| docs/migration/M5_DELIVERY_POINTS_CURRENT_STATE_AUDIT.md | SUPERATO | fotografia precedente al completamento |
| docs/migration/M5_DELIVERY_POINTS_LIVE_RECONCILIATION.md | STORICO | riconciliazione conclusa o da verificare |
| docs/migration/M5_DELIVERY_POINTS_SHADOW_WRITE_SPEC.md | SUPERATO | specifica precedente |
| docs/migration/M5_ORIGINAL_609_MODEL_RECOVERY.md | EVIDENZA | recupero modello 609 |
| docs/migration/M6_SETTINGS_SCOPE_CERTIFICATION.md | EVIDENZA | certificazione scope impostazioni |
| docs/migration/M6A_SETTINGS_SHADOW_WRITE_SPEC.md | EVIDENZA | specifica shadow-write impostazioni |
| frontend/docs/design-system.md | CANONICO | regole visive frontend |
| frontend/docs/differenze_modali.md | DA_MERGE | design system o evidenze UI |
| test-data/README.md | CANONICO | istruzioni per dati di test |

## Regola di interpretazione

CANONICO indica autorità soltanto per l'ambito dichiarato. EVIDENZA non descrive automaticamente il presente. DA_MERGE resta disponibile finché il contenuto non è stato assorbito e verificato. SUPERATO e STORICO non vengono cancellati in questa fase.

La mappa delle 39 sorgenti preesistenti è `scripts/docs-source-map.json`. Il manifesto completo registra ora 53 Markdown: 39 preesistenti e 14 appartenenti alla nuova struttura controllata.
