# Regole di governance documentale

- Stato: CANONICO
- Decorrenza: 2026-11-02

## 1. Principio di necessità

Un documento esiste solo se ha una funzione distinta. Prima di crearne uno nuovo si verifica se l'informazione appartiene a una sede canonica già presente.

## 2. Principio della sede unica

Lo stesso fatto non può avere due fonti autorevoli. Gli altri documenti devono collegare la fonte, dichiarare che si tratta di evidenza oppure indicare che il contenuto è storico.

## 3. Classificazione obbligatoria

Ogni Markdown deve essere classificato:

- CANONICO;
- DA_MERGE;
- EVIDENZA;
- SUPERATO;
- STORICO.

La classificazione è registrata in scripts/docs-manifest.json e spiegata nell'inventario.

## 4. Congelamento strutturale

Durante la revisione un nuovo Markdown è ammesso soltanto se:

1. l'incarico lo autorizza;
2. non duplica una sede esistente;
3. dichiara stato, scopo e proprietario;
4. viene registrato nel manifesto nello stesso intervento;
5. supera l'audit locale.

Un file creato senza questi requisiti è fuori governance.

## 5. Stato del contenuto

Quando un documento parla di software o dati deve distinguere:

- DECISO;
- IMPLEMENTATO;
- VERIFICATO;
- PUBBLICATO.

Sono vietate formule che trasformano un obiettivo in un fatto senza prova.

## 6. Precedenza per ambito

La precedenza non dipende dalla lunghezza o dalla data del file, ma dall'ambito:

- identità e visione: PROJECT_MANIFEST.md;
- stato corrente: docs/progetto/STATO.md;
- decisioni: docs/progetto/DECISIONI.md;
- incarico: docs/progetto/INCARICO_CORRENTE.md;
- semantica: DOMAIN_MODEL.md;
- architettura: ARCHITECTURE.md;
- operazioni: OPERATIONS.md;
- condotta agenti: AGENTS.md.

Se due fonti dello stesso ambito confliggono, il conflitto va registrato e il lavoro irreversibile si ferma.

## 7. Preservazione

Durante la revisione:

- non si elimina un file perché appare duplicato;
- non si sovrascrivono dati reali;
- non si usa lo spostamento come sostituto del consolidamento;
- si mantiene una mappa origine-destinazione;
- si conserva la possibilità di ricostruire la provenienza.

## 8. Regola di archiviazione

Lo stato SUPERATO o STORICO non autorizza da solo lo spostamento. L'archiviazione richiede:

1. contenuto utile assorbito;
2. verifica della destinazione;
3. aggiornamento dei collegamenti;
4. audit riuscito;
5. registrazione nello storico;
6. approvazione di Diego.

## 9. Collegamenti

I nuovi documenti usano collegamenti relativi al repository. I percorsi assoluti locali e gli URI con schema file sono vietati nei documenti nuovi. I riferimenti ereditati sono debito tracciato fino al consolidamento.

## 10. Nomi e cartelle

- progetto/: stato, decisioni, programma, incarico;
- regole/: vincoli normativi;
- procedure/: sequenze ripetibili;
- evidenze/: audit, collaudi e inventari;
- storico/: registro delle sostituzioni e decisioni non più correnti;
- active-plans/: transitorio, non nuova sede canonica.

## 11. Modifiche al runtime

Una decisione documentata non autorizza da sola il codice. Ogni intervento runtime richiede un incarico dedicato, test, rollback e verifica del perimetro dati.

## 12. Controllo minimo

Prima della consegna:

    node scripts/audit-docs.mjs

Gli errori bloccano la consegna. Gli avvisi sono debito noto e devono diminuire durante il consolidamento, non aumentare.
