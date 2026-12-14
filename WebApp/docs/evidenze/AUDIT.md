# Audit documentale iniziale

- Classe: EVIDENZA
- Data: 2026-11-02
- Perimetro: Markdown attivi di WebApp prima della nuova struttura

## Metodo

- inventario dei file Markdown esclusi dipendenze, archivio e output generati;
- ricerca dei riferimenti assoluti alla vecchia cartella;
- confronto tra README, AGENTS, Manifest, dominio, architettura, operazioni e piani attivi;
- distinzione tra stato corrente, obiettivi e certificazioni storiche;
- nessuna modifica a runtime o dati.

## Risultati misurabili

- Markdown preesistenti: 39.
- Riferimenti ereditati alla vecchia posizione assoluta su unità H: 96 al momento dell'analisi iniziale.
- Riferimenti assoluti ereditati ancora presenti dopo la sostituzione del README: 79.
- Collegamenti relativi mancanti rilevati dal controllo preliminare: 0.
- Documenti cancellati o spostati: 0.

## Contraddizioni rilevate

| Tema | Conflitto | Trattamento |
|---|---|---|
| Ingresso | README e AGENTS indicavano cinque Core, il Manifest si dichiarava Livello 0 | docs/LEGGIMI.md è ora ingresso operativo; il Manifest resta autorità di identità |
| Stato governance | documenti dichiaravano governance stabile durante una revisione autorizzata | stato fissato a REVISIONE STRAORDINARIA |
| Azienda | alcuni piani usavano Company First, altri negavano una radice globale | decisione DG-002 e DG-007 |
| Viaggi | convivevano descrizioni mono e multi-committente | decisione target DG-003; runtime da auditare |
| Identificativi | pointUUID veniva usato anche per concetti di fermata | separazione punto/stop in DG-004 |
| Percorsi | aziende, companies e configurazioni avevano forme concorrenti | Firestore target deciso; Storage e configurazioni restano aperti |
| M5 | audit vecchi descrivevano quantità e fasi superate da certificazioni successive | file classificati come evidenza o superati, non stato corrente |
| Fatturazione | pagina canonica target e pagine runtime conviventi erano confuse | decisione DG-008 separa obiettivo e implementazione |
| DNR | debito self-healing poteva essere interpretato come meccanismo normale | decisione DG-009 ne vieta il ruolo nel target |

## Limiti dell'audit

Questo audit non certifica:

- le collezioni Firebase correnti;
- i dati Storage;
- tutte le rotte frontend;
- il comportamento delle Cloud Functions;
- la completezza dei test.

Ogni affermazione runtime richiede un audit tecnico separato.

## Esito

La struttura documentale precedente non era sicura come unica fonte operativa perché mescolava livelli temporali e autorità. Nessun contenuto viene eliminato: il consolidamento è tracciato e graduale.

## Consolidamento delle decisioni del 2026-11-02

Le risposte del proprietario hanno chiuso le regole di business su installazione mono-azienda, punti tenant-scoped, profili multipli di importazione, viaggi misti, centro costi, fatturazione virtuale, tempi, orari e telefoni. Le decisioni sono state assorbite nei quattro documenti canonici di `docs/regole/`.

Le dichiarazioni secondo cui il runtime già mescola i viaggi ed estrae telefoni dalle note sono registrate come informazioni fornite dall'utente, non come esiti di questo audit. Richiedono una verifica tecnica separata.

Le sei decisioni successive hanno definito Storage logico, modulo tariffario unico, uso temporaneo dello storico precedente, gate di normalizzazione, link operativo vivo e principi dei ruoli. Restano da progettare soltanto cutover fisico e matrici dettagliate per pagina.
