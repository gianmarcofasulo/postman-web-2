# HTTP Client - Progetto Pratico 2024/2025

## Descrizione del Progetto

Questo progetto consiste nello sviluppo di un client HTTP riutilizzabile simile a Postman, implementato utilizzando un framework front-end (React, Vue, Angular o Svelte). Il componente permette la gestione e l'invio di richieste HTTP, organizzate in collections, con una UI intuitiva per visualizzare richieste e risposte.

## Tecnologie Utilizzate

- Framework assegnato: **Angular**
- Strumento di build: **Vite.js (per React, Vue, Svelte) / Angular CLI (per Angular)**
- Backend fornito: **[SUPSI HTTP Client](https://supsi-ticket.cloudns.org/supsi-http-client/swagger-ui.html)**

## Funzionalità Principali

- Visualizzazione di una lista espandibile di richieste HTTP, raggruppate in collections
- Invio di richieste HTTP con configurazione di metodo, URI, headers e body
- Visualizzazione della risposta, con preview a seconda del tipo di dato
- Creazione, modifica e rimozione di richieste in una collection
- Ricerca di una richiesta o collection con filtro lato client
- Esportazione e importazione di collections da/su file
- Gestione del click su una risposta HTTP per visualizzare dettagli
- Configurabilità del componente tramite props

## Installazione e Avvio

1. **Clonare il repository:**
   ```bash
   git clone https://github.com/user/repository.git
   cd repository
   ```
2. **Installare le dipendenze:**
   ```bash
   npm install  # o yarn install
   ```
3. **Avviare il progetto:**
   ```bash
   npm run dev  # o yarn dev
   ```
4. **Aprire nel browser:**
   ```
   http://localhost:5173  # (o la porta specificata da Vite/Angular CLI)
   ```

## Configurazione del Componente

Il componente può essere utilizzato con diverse configurazioni:

```jsx
<HttpClient
  url="https://supsi-ticket.cloudns.org/supsi-http-client/bff/"
  search={false}
  collections={true}
  onResponseMessageClick={(response) => alert(response.statusCode)}
/>
```

### Props disponibili

| Prop                     | Tipo     | Descrizione                                             |
| ------------------------ | -------- | ------------------------------------------------------- |
| `url`                    | String   | URL di base per il backend                              |
| `search`                 | Boolean  | Abilita/disabilita la barra di ricerca                  |
| `collections`            | Boolean  | Mostra/nasconde la lista delle collections              |
| `onResponseMessageClick` | Function | Callback per la gestione del click su una risposta HTTP |

## API Endpoints Utilizzati

- **Lista delle collections:** `GET /collections`
- **Lista richieste per collection:** `GET /collections/{COLLECTION_ID}/requests?apiKey=API_KEY`
- **Creazione richiesta:** `POST /collections/{COLLECTION_ID}/requests`
- **Modifica richiesta:** `POST /requests/{REQUEST_ID}`
- **Eliminazione richiesta:** `DELETE /requests/{REQUEST_ID}`


## Contributori

- **Gianmarco Fasulo**

---

© 2025 - Progetto Applicazioni Web 2
