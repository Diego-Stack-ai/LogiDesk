# Modello operativo di LogiDesk

- Stato: CANONICO
- Ultimo aggiornamento: 2026-11-02
- Proprietario delle decisioni: Diego

## 1. Topologia del prodotto

LogiDesk è un prodotto riutilizzabile, cedibile o noleggiabile a più aziende, ma ogni installazione operativa appartiene a una sola **Azienda utilizzatrice**.

L'Azienda configura e governa i propri dati fiscali, banche, sedi, depositi dei mezzi, magazzini, personale, veicoli, committenti, costi e fatturazione. Una seconda azienda usa una propria installazione e un proprio perimetro dati: non condivide la stessa radice operativa con la prima.

Dentro una installazione possono esistere molti **Committenti**. DNR è un committente paritetico e non può essere radice, fallback o cartella padrona.

### Archivio logico

Ogni file importato o generato appartiene logicamente alla gerarchia `Azienda -> Committente -> Data -> Tipo documento`. DNR non usa percorsi speciali. Bucket, collezioni e nomi infrastrutturali esistenti richiedono inventario e cutover controllato prima di essere modificati.

## 2. Punti di consegna e identità

Ogni Punto di Consegna appartiene a un solo committente. La sua identità completa comprende almeno:

- `azienda_id`;
- `tenant_id` del committente;
- `punto_id` interno stabile;
- eventuale `codice_esterno` del committente.

Il `codice_esterno` è univoco nel perimetro del committente, non nell'intera installazione. Due committenti possono entrambi usare il codice `01` senza conflitto.

Due committenti che consegnano allo stesso ristorante mantengono due anagrafiche commerciali distinte, anche con nome, indirizzo e coordinate uguali. La coincidenza geografica può ottimizzare il percorso, ma non fonde punti, consegne, documenti, contatti, statistiche o fatturazione.

Se nello stesso committente arrivano un codice duplicato o dati incoerenti, LogiDesk segnala il conflitto. L'operatore decide se si tratta dello stesso punto da correggere oppure di due punti distinti con codifica errata. Non sono ammesse fusioni automatiche.

## 3. Normalizzazione e geolocalizzazione

Un nuovo punto importato resta provvisorio anche quando sembra uguale o molto vicino a un punto esistente. Il geocoder può proporre indirizzo e coordinate, ma l'operatore verifica ogni nuovo punto e lo marca come certo/certificato.

Possono esistere punti distinti a pochi metri di distanza. La prossimità non costituisce identità.

Stati minimi concettuali:

1. importato/proposto;
2. geolocalizzato automaticamente, da verificare;
3. verificato dall'operatore;
4. certificato come master utilizzabile.

## 4. Fermata giornaliera

La Fermata Giornaliera è l'evento operativo di consegna. Usa uno `stop_id` immutabile distinto dal `punto_id` del master e conserva sempre azienda, committente, punto, sorgente e viaggio corrente.

Spostare una fermata tra viaggi non cambia il committente originario, i documenti, i prodotti o la regola di fatturazione.

## 5. Orari e tempi di servizio

Ogni committente può avere un tempo di servizio standard. Un Punto di Consegna può avere un tempo specifico che prevale sullo standard del committente.

Un'eccezione occasionale alla durata dello scarico non crea un terzo livello permanente. Se diventa abituale, l'operatore aggiorna il tempo specifico del punto.

Una finestra oraria contenuta nelle note del giorno prevale per quella sola Fermata Giornaliera e deve essere considerata dal routing. Non modifica gli orari normalizzati del Punto di Consegna; alla consegna successiva tornano validi i valori master, salvo un nuovo override.

## 6. Contatti e link dell'autista

Il Punto di Consegna può conservare più referenti e telefoni normalizzati. Il link di viaggio dell'autista li mostra con azione di chiamata.

Se le note del giorno contengono un nuovo referente o telefono, LogiDesk lo estrae e lo aggiunge come contatto temporaneo della Fermata Giornaliera, senza sostituire i contatti master. Il contatto temporaneo non riappare nelle consegne successive se non viene nuovamente fornito.

Il contatto giornaliero viene mostrato per primo ed evidenziato come temporaneo, lasciando visibili anche i contatti master.

## 7. Utenti, ruoli e accessi

La pagina Impostazioni assegna permessi granulari per dominio e azione:

- l'amministratore dell'Azienda dispone di tutti i poteri;
- operatori, contabili e personale vedono o modificano soltanto le aree assegnate;
- fornitori esterni accedono a funzioni circoscritte, per esempio documenti, note e manutenzioni dei mezzi;
- l'autista opera attraverso il link del viaggio e non è equiparato a un operatore del gestionale.

Le azioni sensibili devono registrare identità, data e operazione. La matrice completa dei singoli permessi sarà verificata pagina per pagina.

## 8. Invarianti

- nessun fallback implicito a DNR;
- nessuna fusione automatica di punti;
- nessuna perdita del committente e della sorgente;
- nessuna promozione automatica degli override giornalieri nel master;
- la decisione finale sui dati dubbi appartiene all'operatore;
- i dati reali esistenti si preservano fino a migrazione esplicitamente autorizzata.
- ogni Azienda costruisce il proprio nuovo storico; i dati precedenti restano temporaneamente come campione di confronto e vengono eliminati soltanto dopo verifica e autorizzazione.
