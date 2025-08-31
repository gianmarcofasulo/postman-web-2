# HTTP Client – Practical Project 2024/2025

## Project Overview
This project involves the development of a reusable HTTP client component similar to Postman, built with **Angular**. The client enables users to organize, send, and view HTTP requests in collections through an intuitive UI, supporting configuration and direct interaction with responses.

## Technologies Used
- **Frontend Framework:** Angular
- **Build Tool:** Angular CLI
- **Backend:** [SUPSI HTTP Client](https://supsi-ticket.cloudns.org/supsi-http-client/swagger-ui.html)

## Main Features
- **Expandable list of HTTP requests, grouped in collections**
- **Send HTTP requests**: Configure method, URI, headers, and body
- **Response visualization**: Preview responses based on data type
- **Create, edit, and remove requests** within a collection
- **Search functionality**: Client-side filter for requests/collections
- **Import/Export collections** to/from file
- **Response click management**: View HTTP response details upon selection
- **Component configurability via props**

## Installation and Startup

1. **Clone the repository:**
git clone https://github.com/user/repository.git
cd repository

2. **Install dependencies:**
npm install # or yarn install

3. **Start the project:**
npm run dev # or yarn dev

4. **Open in your browser:**
http://localhost:5173 # or the port specified by Angular CLI

## Component Configuration

The HTTP client component can be used with various configuration options:
<HttpClient
url="https://supsi-ticket.cloudns.org/supsi-http-client/bff/"
search={false}
collections={true}
onResponseMessageClick={(response) => alert(response.statusCode)}
/>

### Available Props

| Prop                     | Type     | Description                                               |
|--------------------------|----------|-----------------------------------------------------------|
| `url`                    | String   | Base URL for backend                                      |
| `search`                 | Boolean  | Enables/disables the search bar                           |
| `collections`            | Boolean  | Shows/hides the collections list                          |
| `onResponseMessageClick` | Function | Callback for handling click on HTTP response message      |

## API Endpoints Used

- **List collections:** `GET /collections`
- **List requests for collection:** `GET /collections/{COLLECTION_ID}/requests?apiKey=API_KEY`
- **Create request:** `POST /collections/{COLLECTION_ID}/requests`
- **Edit request:** `POST /requests/{REQUEST_ID}`
- **Delete request:** `DELETE /requests/{REQUEST_ID}`

## Contributors
- **Gianmarco Fasulo**

---

© 2025 – Web Applications 2 Project
