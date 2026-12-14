# Regole della fatturazione dei committenti

- Stato: CANONICO
- Ultimo aggiornamento: 2026-11-02
- Proprietario delle decisioni: Diego

## 1. Separazione dal centro costi

Il centro costi misura il percorso e le risorse realmente utilizzati dall'Azienda. La fatturazione misura il corrispettivo contrattuale di ciascun committente. I due risultati devono restare distinti e confrontabili.

L'ottimizzazione di un viaggio misto genera un vantaggio operativo dell'Azienda e non riduce automaticamente la fattura del committente.

## 2. Viaggio virtuale contrattuale

Per la fatturazione ogni committente viene calcolato come se le proprie consegne viaggiassero da sole, ignorando deviazioni, consegne e ottimizzazioni degli altri committenti.

Il percorso virtuale parte normalmente dal magazzino del committente, visita solo le sue consegne e termina nel punto previsto dal contratto. Il contratto può indicare come rientro:

- il magazzino del committente;
- il deposito dell'Azienda;
- un altro punto esplicitamente configurato in futuro.

## 3. Profilo tariffario

Ogni committente possiede un unico modulo tariffario ufficiale, usato da tutte le schermate. Ogni modifica crea una nuova versione mantenendo consultabili le precedenti. Il profilo può combinare più componenti, fra cui:

- quota fissa per viaggio o giro;
- chilometri inclusi fino a una soglia;
- maggiorazione per chilometro eccedente;
- tariffa per DDT;
- tariffa per Punto di Consegna;
- tariffa giornaliera;
- supplementi e regole future esplicite.

Esempio: 350 euro fino a 300 km più 0,80 euro per ogni km successivo. Un viaggio virtuale di 320 km produce 350 euro più 20 km eccedenti.

Il singolo viaggio può usare una regola eccezionale esplicita, per esempio una tariffa giornaliera quando le consegne o i DDT sono troppo pochi, senza creare una seconda configurazione del committente. L'eccezione viene tracciata nello snapshot del viaggio.

## 4. DDT e punti di consegna

La fatturazione segue il profilo del singolo committente:

- con tariffa per DDT, ogni DDT è una voce anche quando più DDT vengono scaricati nello stesso punto;
- con tariffa per punto, la regola conta i punti/consegne secondo il contratto;
- con tariffa per giro o giornata, i singoli DDT o punti possono non generare importi aggiuntivi.

Tre DDT da 10 euro nello stesso punto valgono 30 euro. Un altro committente nello stesso luogo viene calcolato separatamente secondo il proprio contratto.

## 5. Viaggi misti

Un viaggio fisico può contenere più committenti, ma non esiste una fattura mista implicita. Ogni fermata conserva il proprio committente e alimenta esclusivamente il relativo calcolo commerciale.

La coincidenza geografica può azzerare i chilometri aggiuntivi del percorso reale, ma non fonde consegne, DDT o fatture.

## 6. Sconti e rettifiche

Un eventuale risparmio può essere riconosciuto al committente soltanto con una decisione commerciale esplicita. Lo sconto o la rettifica viene registrato separatamente, senza alterare il calcolo originario.

## 7. Tracciabilità

Ogni calcolo deve conservare:

- profilo e versione tariffaria applicati;
- componenti e quantità;
- percorso virtuale e chilometri fatturabili;
- origine di DDT, punti e consegne;
- sconti o forzature manuali;
- snapshot immutabile alla chiusura del viaggio o della fattura.

## 8. Pagina applicativa target

La pagina pubblica finale deve chiamarsi `fatturazione_committenti` e usare come base il motore evoluto oggi associato a `fatturazione_v2`. La sostituzione del runtime richiede inventario, parità funzionale, test e rollback; questa regola non autorizza la rinomina o la cancellazione immediata. Il modulo tariffario del committente è l'unica fonte logica; il percorso fisico sarà applicato nel cutover tecnico.
