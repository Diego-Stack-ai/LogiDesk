# LogiDesk

LogiDesk è un prodotto indipendente per organizzare punti di consegna, importazioni giornaliere, viaggi, note operative, DDT quando presenti e fatturazione dei committenti. Non è un'estensione di Logo Solution e non assume DNR come committente privilegiato.

## Inizio obbligatorio

La porta d'ingresso documentale è [docs/LEGGIMI.md](docs/LEGGIMI.md).

Ordine minimo:

1. [docs/LEGGIMI.md](docs/LEGGIMI.md)
2. [docs/progetto/INCARICO_CORRENTE.md](docs/progetto/INCARICO_CORRENTE.md)
3. [docs/progetto/STATO.md](docs/progetto/STATO.md)
4. [docs/progetto/DECISIONI.md](docs/progetto/DECISIONI.md)
5. I documenti di dominio o tecnici indicati dall'incarico.

Il [PROJECT_MANIFEST.md](PROJECT_MANIFEST.md) resta la fonte per identità e visione del prodotto. Lo stato verificato, le decisioni approvate e il lavoro corrente hanno invece una sede separata, così una previsione futura non può essere scambiata per codice già disponibile.

## Stato della revisione

La governance documentale è in revisione straordinaria autorizzata il 2 novembre 2026.

- I 39 Markdown preesistenti sono conservati e classificati.
- Non è autorizzata la cancellazione di documenti o dati reali.
- Non è autorizzata alcuna modifica del runtime finché il cancello documentale del punto 8 non viene approvato.
- Ogni nuovo Markdown deve essere registrato nello stesso intervento nel manifesto documentale.

L'inventario completo è in [docs/evidenze/INVENTARI.md](docs/evidenze/INVENTARI.md). Il programma in otto punti è in [docs/progetto/PROGRAMMA.md](docs/progetto/PROGRAMMA.md).

## Controllo locale

Dalla cartella WebApp:

    node scripts/audit-docs.mjs

Il controllo rileva Markdown non registrati, file mancanti, duplicazioni nel manifesto e collegamenti locali non validi. I debiti ereditati vengono mostrati come avvisi finché il relativo documento non viene consolidato.

## Limiti correnti

Questa revisione non esegue deploy, migrazioni Firebase, rinomine di pagine, cancellazioni o modifiche ai dati. Le regole operative generali rimangono in [AGENTS.md](AGENTS.md), mentre la semantica di dominio e l'architettura restano rispettivamente in [DOMAIN_MODEL.md](DOMAIN_MODEL.md) e [ARCHITECTURE.md](ARCHITECTURE.md).
