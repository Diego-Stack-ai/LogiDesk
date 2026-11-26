# Stato verificato di LogiDesk

- Stato documento: CANONICO
- Data fotografia: 2026-11-02
- Perimetro: repository e revisione documentale

## Stato sintetico

LogiDesk è in sviluppo e revisione. I dati presenti sono reali e devono essere preservati. La revisione corrente consolida le regole documentali e di dominio; non certifica l'intero runtime e non autorizza migrazioni o deploy.

## Verificato in questa revisione

- i 39 Markdown preesistenti sono stati classificati senza spostarli o cancellarli;
- è stata introdotta una struttura documentale controllata e un audit locale;
- i documenti storici mescolavano stato, target, audit e istruzioni ereditate;
- restano riferimenti e identificatori collegati alla precedente app, da classificare prima di qualsiasi rinomina;
- DNR compare ancora nel debito tecnico, ma la regola canonica lo tratta come committente paritetico;
- le due pagine di fatturazione convivono ancora e la loro unificazione è un obiettivo;
- il self-healing DNR è debito da rimuovere soltanto con un incarico runtime separato.

## Decisioni di dominio acquisite

Sono ora definite le regole per installazione mono-azienda e multi-committente; punti e fermate; profili di importazione; viaggi iniziali e operativi; deposito, carico e costi; fatturazione virtuale; DDT opzionali; tempi, note, telefoni e orari giornalieri; Storage logico; storico; link vivo e principi autorizzativi.

Le sedi canoniche sono i documenti in `docs/regole/` elencati in [../LEGGIMI.md](../LEGGIMI.md).

## Dichiarato dall'utente, non ancora certificato

- il runtime consente già di modificare i viaggi e mescolare consegne di committenti diversi;
- l'app riconosce numeri telefonici nelle note e crea link di chiamata;
- parte dei calcoli di viaggio e fatturazione esiste già.

Queste capacità devono essere confrontate con codice, dati e test prima dello stato VERIFICATO.

## Non ancora certificato o deciso

- corrispondenza completa tra modello e collezioni Firebase;
- comportamento di tutti i profili di importazione;
- fatturazione corretta dei viaggi misti;
- nomi fisici e piano di cutover di Storage/Firebase;
- matrice pagina-per-pagina di errori, blocchi, avvisi e forzature;
- matrice dettagliata dei permessi per ogni ruolo e dominio;
- parità funzionale necessaria per eliminare la vecchia pagina di fatturazione.
