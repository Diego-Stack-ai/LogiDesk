# Regole delle importazioni

- Stato: CANONICO
- Ultimo aggiornamento: 2026-11-02
- Proprietario delle decisioni: Diego

## 1. Due ingressi complementari

L'importazione ordinaria usa pulsanti associati a Profili di Importazione conosciuti e certificati. La procedura assistita interviene soltanto quando il formato non è riconosciuto o non coincide più con il profilo selezionato.

L'assistenza può proporre una mappatura, ma non può creare in silenzio un committente, salvare un profilo o certificare un formato.

## 2. Profilo di Importazione

Un profilo identifica almeno:

- committente e, se presente, canale sorgente;
- tipo e firma del file;
- parser o adattatore;
- foglio, colonne, celle o aree da leggere;
- campo che divide i viaggi, per esempio giro, zona, agente o codice;
- mapping di indirizzi, note, telefoni, referenti, orari, prodotti e documenti;
- capacità documentali realmente supportate.

Excel, PDF, Word e altri formati possono richiedere profili distinti. Lo stesso committente può avere più profili certificati contemporaneamente; un nuovo formato non elimina quelli precedenti.

## 3. Formato sconosciuto o cambiato

Se la firma del file non coincide con il profilo, LogiDesk non forza la vecchia mappatura. Avvia una procedura guidata che distingue:

1. nuovo committente;
2. committente esistente con formato cambiato;
3. formato aggiuntivo di un committente esistente.

La procedura propone le corrispondenze dei campi e chiede conferma all'operatore. Solo dopo conferma, verifica e certificazione il nuovo profilo può diventare un pulsante riutilizzabile.

## 4. Creazione dei viaggi iniziali

Normalmente il file contiene un codice che permette di distinguere più viaggi. Il profilo dichiara quale campo usare. Ogni raggruppamento importato crea un Viaggio Iniziale riferito a un solo committente.

Se il codice manca o è ambiguo, l'importazione può creare un raggruppamento provvisorio. L'operatore può dividerlo in due o più viaggi dello stesso committente. Una futura automazione richiede un aggiornamento esplicito del profilo.

## 5. DDT opzionale e provenienza

Il DDT è una capacità della sorgente, non un requisito universale:

- alcuni committenti inviano semplici liste di punti e variazioni giornaliere;
- alcuni inviano uno o più DDT con dati utili a punti, prodotti e consegne;
- un formato può contenere entrambe le informazioni.

Ogni valore importato deve conservare provenienza, file, profilo e versione della mappatura. La mancanza di DDT non impedisce la creazione di una consegna quando il profilo supporta una lista di consegna.

## 6. Controllo umano

L'operatore conferma sempre:

- il committente proposto;
- la creazione di un nuovo committente;
- il mapping di un formato nuovo o cambiato;
- la pubblicazione del nuovo profilo;
- la divisione o correzione di viaggi ambigui;
- i nuovi punti prima della certificazione.

Nessuna AI o procedura assistita applica decisioni commerciali o anagrafiche senza conferma.

## 7. Stati minimi del profilo

`BOZZA -> REVISIONATO -> TESTATO -> CERTIFICATO`

Solo un profilo certificato può essere usato come ingresso rapido ordinario. Ogni cambio strutturale riporta la nuova variante in revisione senza invalidare automaticamente le varianti certificate precedenti.

## 8. Normalizzazione prima dell'output finale

Dopo l'importazione, LogiDesk controlla nello scope del committente se i Punti di Consegna esistono. Un punto nuovo viene creato provvisorio e richiede geolocalizzazione, completamento e conferma dell'operatore.

Nuovi articoli, DDT o altri dati da normalizzare vengono segnalati. Più utenti della stessa Azienda possono lavorare in parallelo: il viaggio può essere preparato, ma il link e il rapporto finali vengono prodotti soltanto quando i dati necessari risultano normalizzati.

Non esiste una risposta unica per ogni errore. Per ciascuna pagina e categoria, la revisione stabilirà se applicare blocco, avviso, correzione o forzatura tracciata.
