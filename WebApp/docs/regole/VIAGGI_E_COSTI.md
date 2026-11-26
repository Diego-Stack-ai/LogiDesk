# Regole dei viaggi e del centro costi

- Stato: CANONICO
- Ultimo aggiornamento: 2026-11-02
- Proprietario delle decisioni: Diego

## 1. Viaggio iniziale e viaggio operativo

L'importazione crea Viaggi Iniziali normalmente mono-committente. Lo stesso committente può avere più viaggi nella stessa giornata, in genere uno per mezzo o giro.

L'operatore può poi dividere, unire o riassegnare le consegne. Il Viaggio Operativo appartiene all'Azienda utilizzatrice e può contenere consegne di più committenti. Ogni consegna mantiene il proprio committente, punto, documenti, prodotti e regole di fatturazione.

La capacità di modificare e mescolare viaggi è stata dichiarata presente dall'utente, ma resta da certificare con audit del runtime e test prima di essere marcata VERIFICATA.

## 2. Fattibilità della riassegnazione

La vicinanza geografica non basta a rendere possibile uno spostamento. LogiDesk deve considerare almeno:

- magazzino di carico della merce;
- mezzo e capacità;
- orari e tempi di servizio;
- necessità di trasferimento della merce tra mezzi;
- committente e documenti di ogni consegna.

Se due consegne partono da magazzini diversi o presentano altri conflitti, il sistema avvisa e spiega il rischio. L'operatore può annullare oppure forzare consapevolmente la riassegnazione. La forzatura deve essere registrata con motivazione, autore e data; non può essere silenziosa.

## 3. Deposito del mezzo e magazzino di carico

Nel funzionamento normale ogni viaggio ha:

1. un deposito/parcheggio del mezzo;
2. un solo magazzino di carico;
3. una sequenza di consegne;
4. il rientro al deposito/parcheggio.

Un secondo magazzino di carico è un'eccezione operativa rara, inserita esplicitamente come tappa aggiuntiva e non come modello ordinario.

## 4. Percorso e costo reale

Il calcolo completo del centro costi segue il percorso reale:

`deposito mezzo -> magazzino di carico -> consegne -> deposito mezzo`

Ogni viaggio conserva sempre questo risultato completo come baseline.

Per analisi commerciali l'operatore può attivare, sul singolo viaggio, due flag indipendenti:

- includere/escludere la tratta iniziale deposito–magazzino;
- includere/escludere la tratta finale ultima consegna–deposito.

Entrambe le tratte sono incluse per impostazione predefinita. Le simulazioni non cancellano né riscrivono il risultato completo.

## 5. Dimensioni del centro costi

Il dettaglio deve restare analizzabile almeno per:

- viaggio;
- chilometri e costo chilometrico;
- mezzo e tipologia di mezzo;
- autista;
- tratte incluse o escluse nella simulazione;
- future dimensioni esplicitamente configurate.

Il centro costi misura il costo dell'Azienda e non coincide con la fattura al committente.

## 6. Consegne geograficamente coincidenti

Due consegne nello stesso luogo mantengono due identità commerciali. Nel percorso la distanza fra loro può essere zero, ma:

- si contano entrambe come consegne reali;
- le statistiche e il costo medio per consegna le mantengono separate;
- i tempi di servizio si sommano;
- documenti e fatturazione restano separati per committente.

Il tempo di servizio di ciascuna consegna deriva dal valore specifico del punto, quando presente, altrimenti dallo standard del committente.

## 7. Link operativo e viaggio eseguito

Il link del viaggio resta vivo durante l'esecuzione. L'autista può:

- cambiare l'ordine delle consegne;
- segnalare resi, problemi su DDT, merce o prodotti;
- inviare fotografie e messaggi immediatamente visibili all'ufficio.

LogiDesk conserva due rappresentazioni collegate ma distinte: il viaggio pianificato e il viaggio realmente eseguito. Il secondo non cancella il primo. Differenze ricorrenti possono generare future proposte di percorso, ma non modificano automaticamente le regole. Il confronto con un tracciato GPS è previsto come evoluzione futura.

## 8. Stati e responsabilità

Il sistema propone, calcola e avvisa. L'operatore decide la composizione finale del viaggio e risponde delle forzature. Il runtime non deve correggere automaticamente dati cross-tenant né usare DNR come fallback.
