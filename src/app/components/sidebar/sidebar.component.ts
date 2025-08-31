import {Component, Input, ElementRef, HostListener} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import {FaIconLibrary, FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {
  faFolder,
  faFolderOpen,
  faAngleDown,
  faAngleRight,
  faSearch,
  faDownload,
  faUpload,
  faPen,
  faBars,
  faTrash,
  faFloppyDisk,
  faPlus,
  faEllipsisV
} from '@fortawesome/free-solid-svg-icons';
import {RequestService} from '../../service/request.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule, FontAwesomeModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})

export class SidebarComponent {
  collections: any[] = [];
  filteredCollections: any[] = [];
  searchQuery: string = '';
  apiKey: string = 'gagliardi_fasulooo';

  @Input() searchEnabled: boolean = true;
  @Input() public sendUrl: string = '';
  @Input() public collectionsEnabled: boolean = true;

  constructor(private http: HttpClient, private library: FaIconLibrary, private requestService: RequestService, private elementRef: ElementRef) {
    library.addIcons(faFolder, faFolderOpen, faAngleDown, faAngleRight, faSearch, faDownload, faUpload, faPen, faBars, faTrash, faFloppyDisk, faPlus, faEllipsisV);
  }

  ngOnInit() {
    this.fetchCollections();
  }

  fetchCollections() {
    const url = `${this.sendUrl}/collections`;
    this.http.get<any[]>(url)
      .subscribe(data => {
        console.log('➡️ Collections ricevute:', data);
        this.collections = data.map(collection => ({
          ...collection,
          expanded: false,
          requests: []
        }));
        this.filteredCollections = [...this.collections];
      }, error => {
        console.error('Errore nel recupero delle collezioni:', error);
      });
  }

  toggleCollection(collection: any) {
    collection.expanded = !collection.expanded;
    if (collection.expanded && collection.requests.length === 0) {
      this.fetchRequests(collection);
    }
  }

  fetchRequests(collection: any) {
    const url = `${this.sendUrl}/collections/${collection.id}/requests?apiKey=${this.apiKey}`;
    this.http.get<any[]>(url)
      .subscribe(data => {
        collection.requests = data.map(request => {
          let requestBody;
          let extractedName = 'Senza Nome';

          // Prova a parsare il body se presente
          if (request.body) {
            try {
              requestBody = JSON.parse(request.body);
              extractedName = requestBody.name || 'Senza Nome';
            } catch (e) {
              extractedName = 'Senza Nome'; // Se il parsing fallisce, lascia 'Senza Nome'
            }
          }

          // Se il nome è ancora 'Senza Nome', prova a usare l'URI o il metodo HTTP
          if (extractedName === 'Senza Nome') {
            extractedName = request.uri ? request.uri.split('/').pop() : request.method;
          }

          return {
            id: request.id,
            name: request.name || 'Senza Nome',
            uri: request.uri,
            method: request.method,
            headers: request.headers || {},
            body: request.body || ''
          };
        });
      }, error => {
        console.error(`Errore nel recupero delle richieste per la collection ${collection.id}:`, error);
      });
  }

  filterCollections() {
    const query = this.searchQuery.trim().toLowerCase();

    if (!query) {
      this.filteredCollections = this.collections.map(collection => ({
        ...collection,
        requests: [...collection.requests]
      }));
      return;
    }

    this.filteredCollections = this.collections
      .map(original => {
        const collectionNameMatch = original.name.toLowerCase().includes(query);

        const matchingRequests = original.requests.filter((request: any) =>
          request.name.toLowerCase().includes(query)
        );

        // Mostra:
        // - tutte le richieste se la collection combacia
        // - solo quelle trovate se matchano singolarmente
        if (collectionNameMatch || matchingRequests.length > 0) {
          return {
            ...original,
            expanded: true,
            requests: collectionNameMatch ? [...original.requests] : matchingRequests
          };
        }

        return null;
      })
      .filter(c => c !== null);
  }

  // Metodo per scaricare la collection con tutte le richieste
  downloadCollection(collection: any, event: Event) {
    event.stopPropagation(); // Evita che il click apra/chiuda la collection

    // Mostra una finestra di conferma prima di scaricare
    const userConfirmed = window.confirm(`Vuoi davvero scaricare la collection "${collection.name}"?`);

    if (userConfirmed) {
      this.fetchRequestsForDownload(collection);
    }
  }

  // Metodo separato per ottenere le richieste solo per il download
  fetchRequestsForDownload(collection: any) {
    const url = `${this.sendUrl}/collections/${collection.id}/requests?apiKey=${this.apiKey}`;

    this.http.get<any[]>(url).subscribe(
      data => {
        const completeCollection = {...collection, requests: data}; // Aggiunge tutte le richieste alla collection
        this.generateJsonFile(completeCollection); // Genera il file JSON con tutti i dati
      },
      error => {
        console.error(`Errore nel recupero delle richieste per la collection ${collection.id}:`, error);
      }
    );
  }

  // Funzione per generare e scaricare il file JSON
  generateJsonFile(collection: any) {
    const jsonData = JSON.stringify(collection, null, 2);
    const blob = new Blob([jsonData], {type: 'application/json'}); // Crea il file JSON
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${collection.name ? collection.name.replace(/\s+/g, '_') : 'Collection'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }

  // Metodo chiamato quando l'utente clicca su una richiesta
  selectRequest(request: any) {
    console.log("Richiesta selezionata:", request);
    this.requestService.setRequest(request);
  }

  handleFileUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const json = JSON.parse(reader.result as string);

        // Valida struttura minima
        if (!json.id || !json.name || !Array.isArray(json.requests)) {
          throw new Error("Formato JSON non valido");
        }


        const formattedRequests = json.requests.map((request: any) => {
          const name = request.name || 'Senza Nome';

          return {
            id: request.id,
            name: request.name || 'Senza Nome',
            uri: request.uri,
            method: request.method,
            headers: request.headers || {},
            body: request.body || ''
          };
        });

        const importedCollection = {
          id: json.id,
          name: json.name + ' (importato)',
          expanded: false,
          requests: formattedRequests
        };

        this.collections.push(importedCollection);
        this.filteredCollections = [...this.collections];
      } catch (error) {
        alert("Errore nel parsing del file JSON: " + (error as any).message);
      }
    };

    reader.readAsText(file);
  }

  isDragging = false;

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;

    const file = event.dataTransfer?.files?.[0];
    if (file && file.type === "application/json") {
      const reader = new FileReader();

      reader.onload = () => {
        try {
          const json = JSON.parse(reader.result as string);
          if (!json.id || !json.name || !Array.isArray(json.requests)) {
            throw new Error("Formato JSON non valido");
          }

          const formattedRequests = json.requests.map((request: any) => {
            return {
              id: request.id,
              name: request.name || 'Senza Nome',
              uri: request.uri,
              method: request.method,
              headers: request.headers || {},
              body: request.body || ''
            };
          });

          const importedCollection = {
            id: json.id,
            name: json.name + ' (imported)',
            expanded: false,
            requests: formattedRequests
          };

          this.collections.push(importedCollection);
          this.filteredCollections = [...this.collections];
        } catch (err: any) {
          alert("Errore nel parsing del file JSON: " + err.message);
        }
      };

      reader.readAsText(file);
    } else {
      alert("Trascina solo file .json validi");
    }
  }

  editCollectionName(collection: any, event: Event) {
    event.stopPropagation(); // 👈 evita il toggle
    collection.editing = true;
  }

  saveCollectionName(collection: any) {
    collection.editing = false;
    collection.name = collection.name.trim() || 'Senza Nome';
  }

  deleteRequest(request: any, collection: any) {
    const confirmed = window.confirm(`Vuoi eliminare la richiesta "${request.name}"?`);
    if (!confirmed) return;

    const url = `${this.sendUrl}/requests/${request.id}?apiKey=${this.apiKey}`;
    console.log('🔗 DELETE URL:', url);

    this.http.delete(url).subscribe({
      next: () => {
        collection.requests = collection.requests.filter((r: any) => r.id !== request.id);
        console.log(`✅ Richiesta "${request.name}" eliminata con successo.`);
      },
      error: (err) => {
        console.error("❌ Errore durante l'eliminazione della richiesta:", err);
        alert("Errore durante l'eliminazione della richiesta.");
      }
    });
  }

  createRequest(collection: any) {
    const name = (collection.newRequestName || '').trim();

    if (!name) {
      alert("Inserisci un nome per la richiesta.");
      return;
    }

    const requestBody = {
      name,
      uri: `/custom/${name.toLowerCase().replace(/\s+/g, '-')}`,
      collectionId: `${collection.id}`,
      method: 'GET',
      headers: {},
      body: ''
    };

    const url = `${this.sendUrl}/collections/${collection.id}/requests?apiKey=${this.apiKey}`;

    this.http.post(url, requestBody, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).subscribe({
      next: (response: any) => {
        const newRequest = {
          ...requestBody,
          id: response.id || 'temp-' + Math.random()
        };
        collection.requests.push(newRequest);
        collection.newRequestName = '';
        console.log(`✅ Richiesta "${name}" creata con successo.`);
      },
      error: (err) => {
        console.error("❌ Errore durante la creazione della richiesta:", err);
        alert("Errore durante la creazione della richiesta.");
      }
    });
  }

  saveRequest(request: any, collection: any, event: Event) {
    event.stopPropagation();

    const updatedRequest = this.requestService.getCurrentRequest();

    if (!updatedRequest || !updatedRequest.id) {
      alert("Nessuna richiesta selezionata per il salvataggio.");
      return;
    }

    const url = `${this.sendUrl}/requests/${updatedRequest.id}?apiKey=${this.apiKey}`;

    let headers: any = {};
    if (Array.isArray(updatedRequest.headers)) {
      headers = updatedRequest.headers.reduce((acc: any, item: any) => {
        if (item.name && item.value) {
          acc[item.name] = item.value;
        }
        return acc;
      }, {});
    } else if (typeof updatedRequest.headers === 'object') {
      headers = updatedRequest.headers;
    }

    const body = updatedRequest.body || '';

    const data = {
      name: request.name,
      uri: updatedRequest.uri,
      method: updatedRequest.method,
      headers,
      body
    };

    console.log("📦 Dati che sto per salvare:", data);

    this.http.put(url, data, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).subscribe({
      next: () => {
        console.log(`Richiesta "${updatedRequest.name}" aggiornata con successo.`);
        alert("Richiesta salvata!");
      },
      error: (err) => {
        console.error("❌ Errore durante il salvataggio:", err);
        alert("Errore durante il salvataggio della richiesta.");
      }
    });

  }

  saveRequestName(request: any, event: Event) {
    event.stopPropagation();
    request.editingName = false;

    const url = `${this.sendUrl}/requests/${request.id}?apiKey=${this.apiKey}`;

    const headers = (Array.isArray(request.headers) ? request.headers : []).reduce((acc: any, item: any) => {
      if (item.name && item.value) {
        acc[item.name] = item.value;
      }
      return acc;
    }, {});

    const data = {
      uri: request.uri,
      method: request.method,
      headers,
      body: request.body || '',
      name: request.name
    };

    this.http.put(url, data, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).subscribe({
      next: () => {
        console.log(`✅ Nome della richiesta aggiornato a: ${request.name}`);
      },
      error: (err) => {
        console.error("❌ Errore durante la rinomina:", err);
        alert("Errore durante l'aggiornamento del nome della richiesta.");
      }
    });
  }

  editRequestName(request: any, event: Event) {
    event.stopPropagation();
    request.showMenu = false;
    request.editingName = true;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside) {
      this.collections.forEach(collection => {
        collection.requests?.forEach((req: any) => {
          req.showMenu = false;
        });
      });
    }
  }

}
