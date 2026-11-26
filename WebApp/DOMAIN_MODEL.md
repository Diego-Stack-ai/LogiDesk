# Modello di dominio e linguaggio di LogiDesk

- Stato: CANONICO PER LA SEMANTICA DEL DOMINIO
- Ultimo aggiornamento: 2026-11-02
- Autorità complementari: [docs/progetto/DECISIONI.md](docs/progetto/DECISIONI.md) e [docs/regole/](docs/regole/)

## 1. Confine del prodotto

LogiDesk è un prodotto indipendente da Logo Solution, riutilizzabile da aziende diverse. La distribuzione è multi-azienda, ma la singola installazione operativa è **mono-azienda e multi-committente**.

L'Azienda utilizzatrice governa dati fiscali, personale, mezzi, depositi, magazzini, committenti, pianificazione, costi e fatturazione. Ogni committente conserva il proprio perimetro commerciale. DNR è un committente paritetico e non ha privilegi strutturali.

## 2. Linguaggio ufficiale

| Termine | Definizione vincolante |
|---|---|
| Azienda utilizzatrice | Organizzazione titolare della singola installazione e del relativo perimetro dati. |
| Committente / Tenant | Cliente dell'Azienda che affida merci o consegne. `tenant_id` è il suo confine tecnico. |
| Canale sorgente | Variante documentale o commerciale di un committente, per esempio FRUTTA o LATTE; non è un committente separato. |
| Profilo di Importazione | Configurazione versionata che riconosce un formato e ne mappa campi, parser, committente e regole. |
| Punto di Consegna | Master commerciale e operativo appartenente a un solo committente. |
| `punto_id` | Identificativo interno stabile del Punto di Consegna nello scope azienda/committente. |
| `codice_esterno` | Codice assegnato dal committente, univoco soltanto nel suo perimetro. |
| Fermata Giornaliera | Evento di consegna per una specifica data, creato da importazione o pianificazione. |
| `stop_id` | Identificativo immutabile della Fermata Giornaliera; non è il `punto_id`. |
| Viaggio Iniziale | Raggruppamento importato, normalmente di un solo committente. |
| Viaggio Operativo | Itinerario reale dell'Azienda, modificabile dall'operatore e potenzialmente multi-committente. |
| Viaggio Commerciale | Vista delle sole consegne attribuite a un committente. |
| Viaggio Virtuale Fatturabile | Percorso contrattuale ricalcolato per un committente, indipendente dall'ottimizzazione fisica. |
| Deposito del mezzo | Luogo di parcheggio da cui il mezzo parte e a cui normalmente ritorna. |
| Magazzino di carico | Luogo in cui viene caricata la merce; di norma uno per viaggio. |
| Override giornaliero | Telefono, referente, orario o istruzione validi per una sola Fermata Giornaliera. |
| DDT | Documento di trasporto opzionale: non tutti i flussi o committenti lo forniscono. |

`pointUUID` è un nome legacy/tecnico ambiguo. Nei nuovi contratti si usano `punto_id` per il master e `stop_id` per l'evento giornaliero.

## 3. Confini e identità

La gerarchia concettuale è:

```text
Azienda utilizzatrice
├── asset aziendali: persone, mezzi, depositi, magazzini
├── Committente A
│   ├── profili di importazione
│   └── punti di consegna
├── Committente B
│   ├── profili di importazione
│   └── punti di consegna
└── viaggi operativi dell'Azienda
    └── fermate giornaliere con appartenenza originaria
```

L'identità completa di un punto è almeno `azienda_id + tenant_id + punto_id`. La coppia `tenant_id + codice_esterno` deve essere controllata come univoca quando il codice è presente.

Due committenti possono avere lo stesso codice esterno o lo stesso indirizzo. Restano punti distinti. La coincidenza geografica incide soltanto sul calcolo del percorso.

## 4. Importazione e provenienza

Un Profilo di Importazione certificato genera un ingresso rapido. Lo stesso committente può avere più profili per Excel, PDF, Word o altri formati.

Se il formato cambia, la procedura assistita propone una nuova mappatura e richiede conferma umana. Non riutilizza in silenzio una mappatura incompatibile e non crea automaticamente un committente.

Ogni dato conserva file sorgente, profilo, versione, committente e campo di origine. Il file può contenere punti, DDT, prodotti, telefoni, note e codici per separare i viaggi. Se il codice di viaggio manca, il raggruppamento è provvisorio e può essere diviso dall'operatore.

## 5. Punti, geolocalizzazione e anomalie

Un punto nuovo non viene fuso automaticamente con un punto simile. Il geocoder propone coordinate; l'operatore verifica e certifica. Duplicati o incoerenze restano nel dominio Punti di Consegna come dati da verificare, non in un'anagrafica parallela generica.

Due punti possono essere distinti anche a pochi metri. Lo stesso luogo per due committenti produce due punti e due consegne commerciali.

## 6. Viaggi e lineage

L'importazione genera Viaggi Iniziali. L'operatore può dividere i viaggi o riassegnare fermate. Il Viaggio Operativo appartiene all'Azienda e può essere misto, ma ogni fermata conserva:

- `stop_id`;
- committente originario;
- `punto_id`;
- file, profilo e viaggio iniziale;
- DDT, prodotti e note;
- regola commerciale applicabile.

Una riassegnazione non modifica il proprietario commerciale. Conflitti di magazzino, mezzo o orario generano un avviso; l'eventuale forzatura è una decisione umana tracciata.

Durante l'esecuzione, fotografie, problemi, resi e messaggi dell'autista aggiornano immediatamente il flusso operativo. Il Viaggio Pianificato e il Viaggio Eseguito restano separati e confrontabili. In futuro il secondo potrà essere verificato tramite GPS e usato per proporre, non imporre, miglioramenti.

## 7. Percorso, tempi e costi

Il percorso reale ordinario è:

`deposito del mezzo -> magazzino di carico -> consegne -> deposito del mezzo`

La baseline del centro costi include tutte le tratte. Due flag indipendenti permettono simulazioni che escludono la tratta iniziale e/o finale senza cancellare la baseline.

Consegne nello stesso luogo possono avere zero chilometri tra loro, ma restano due consegne e sommano i tempi di servizio. Il tempo specifico del punto prevale sul tempo standard del committente.

## 8. Fatturazione

Il costo reale dell'Azienda e il ricavo del committente sono due calcoli distinti. Per ogni committente si crea un Viaggio Virtuale Fatturabile con le sole consegne di quel committente e il rientro previsto dal contratto.

Il profilo tariffario può combinare quota fissa, chilometri inclusi, eccedenza, tariffa per DDT, per punto, per giro/giornata e supplementi. L'ottimizzazione fisica non riduce automaticamente la fattura. Sconti e rettifiche sono registrati separatamente.

## 9. Orari, contatti e note del giorno

Le finestre orarie normalizzate appartengono al Punto di Consegna. Un orario nelle note del giorno prevale soltanto nel routing di quella Fermata Giornaliera e non aggiorna il master.

I contatti normalizzati restano nel punto. Telefoni o referenti estratti dalle note vengono aggiunti alla fermata come contatti temporanei e mostrati nel link dell'autista con azione di chiamata.

## 10. Documenti e rientri DDT

Un flusso può contenere DDT digitali originali, segnaposto per documenti cartacei o una semplice lista di consegna. I rientri fisici dei DDT restano a inserimento manuale finché una decisione futura non autorizza un diverso processo.

## 11. Invarianti

1. nessun fallback automatico a DNR;
2. nessuna fusione automatica di punti o committenti;
3. nessuna perdita di lineage durante la pianificazione;
4. nessun auto-risanamento cross-tenant nel normale runtime;
5. nessuna promozione automatica degli override giornalieri nel master;
6. centro costi e fatturazione restano separati;
7. i dati reali non vengono migrati o cancellati senza incarico, backup e verifica.
8. il comportamento funzionante precedente è una baseline da confrontare, non una dipendenza identitaria da Logo Solution.

## 12. Documenti di regola

- [Modello operativo](docs/regole/MODELLO_OPERATIVO.md)
- [Importazioni](docs/regole/IMPORTAZIONI.md)
- [Viaggi e costi](docs/regole/VIAGGI_E_COSTI.md)
- [Fatturazione](docs/regole/FATTURAZIONE.md)

Le strutture Firestore e Storage descritte altrove restano proposte tecniche finché [docs/progetto/DECISIONI.md](docs/progetto/DECISIONI.md) non ne approva il percorso e un incarico runtime non ne autorizza l'adozione.

