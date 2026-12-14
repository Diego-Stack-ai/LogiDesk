# Procedura di gestione della documentazione

- Stato: CANONICO
- Ambito: creazione, modifica, consolidamento e archiviazione dei Markdown

## A. Prima del lavoro

1. Leggere docs/LEGGIMI.md.
2. Leggere l'incarico corrente.
3. Consultare stato e decisioni.
4. Identificare la sede autorevole dell'informazione.
5. Verificare l'inventario e la mappa origine-destinazione.
6. Dichiarare se il lavoro è solo documentale o coinvolge il runtime.

## B. Durante il lavoro

1. Modificare la sede autorevole, non creare una copia.
2. Etichettare chiaramente corrente, obiettivo e aperto.
3. Collegare le evidenze senza trasformarle in regole.
4. Aggiornare manifesto e mappa se cambia la struttura.
5. Non spostare un file DA_MERGE finché il consolidamento non è verificato.
6. Conservare dati reali e segreti fuori dalla documentazione.

## C. Consolidamento

Per ogni sorgente DA_MERGE:

1. elencare i fatti ancora validi;
2. individuare la destinazione per ciascun fatto;
3. confrontare con codice e prove quando il fatto riguarda il runtime;
4. migrare solo il contenuto confermato;
5. lasciare in evidenza le questioni aperte;
6. aggiornare scripts/docs-source-map.json;
7. eseguire il controllo.

## D. Archiviazione

1. Verificare che la sorgente non contenga informazioni uniche.
2. Verificare che nessun collegamento attivo dipenda dal percorso.
3. Ottenere approvazione esplicita.
4. Spostare il file senza cancellarne la storia.
5. Aggiornare manifesto, mappa e collegamenti nello stesso intervento.
6. Registrare l'operazione in docs/storico/REGISTRO.md.
7. Rieseguire l'audit.

## E. Chiusura

Il rapporto finale deve indicare:

- documenti letti e modificati;
- decisioni aggiunte o cambiate;
- conflitti ancora aperti;
- esito dell'audit;
- codice modificato sì/no;
- dati modificati sì/no;
- deploy, commit e push eseguiti sì/no.

## F. Errore o contraddizione

Se una fonte canonica confligge con un'altra dello stesso ambito:

1. non scegliere in silenzio;
2. registrare il conflitto in docs/evidenze/AUDIT.md;
3. creare o aggiornare una decisione APERTA;
4. fermare le sole azioni irreversibili dipendenti dalla scelta;
5. proseguire con le attività non coinvolte.
