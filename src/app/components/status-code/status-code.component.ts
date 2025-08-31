import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faTriangleExclamation, faStopwatch, faMemory, faTrash, faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import { ResponseService } from '../../service/response.service';
import { ResponsebarComponent } from '../responsebar/responsebar.component';

@Component({
  selector: 'app-status-code',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule, ResponsebarComponent],
  templateUrl: './status-code.component.html',
  styleUrls: ['./status-code.component.css']
})
export class StatusCodeComponent implements OnInit {
  status: string | null = null;
  time: string | null = null;
  size: string | null = null;
  showPreview = false;

  constructor(
    private responseService: ResponseService,
    private library: FaIconLibrary
  ) {
    library.addIcons(faTriangleExclamation, faStopwatch, faMemory, faTrash, faPenToSquare);
  }


  onPreviewClick() {
    this.showPreview = !this.showPreview;
  }

  ngOnInit(): void {
    this.responseService.response$.subscribe(response => {
      if (response) {
        this.status = response.status ?? 'Unknown';
        this.time = response.timeTaken ?? null;

        const contentLength = response.headers?.['Content-Length']?.[0];
        this.size = contentLength ? `${Math.round(+contentLength / 1024)} KB` : null;
      }
    });
  }

  getStatusClass(): string {
    if (!this.status) return '';

    const code = parseInt(this.status.split(' ')[0], 10);

    if (code >= 200 && code < 300) return 'status-success';
    if (code >= 300 && code < 400) return 'status-redirect';
    if (code >= 400 && code < 500) return 'status-client-error';
    if (code >= 500) return 'status-server-error';

    return 'status-unknown';
  }

  onDelete() {
    console.log('Eliminazione richiesta');
  }

  onEdit() {
    console.log('Modifica nome richiesta');
  }
}