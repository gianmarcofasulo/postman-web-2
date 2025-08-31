import { Component, OnInit, Input } from '@angular/core';
import { ResponseService } from "../../service/response.service"
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-responsebar',
  imports: [CommonModule],
  templateUrl: './responsebar.component.html',
  styleUrl: './responsebar.component.css',
  standalone: true
})
export class ResponsebarComponent implements OnInit {
  responseData: any = null;
  @Input() showRaw: boolean = false;

  constructor(private responseService: ResponseService) {}

  ngOnInit() {
    this.responseService.response$.subscribe(response => {
      this.responseData = response;
    });
  }

  transformToHtml(base64: string): string {
    if (this.showRaw) {
      // Risposta grezza (senza decodifica)
      return `<pre>${base64}</pre>`;
    }

    try {
      const decoded = atob(base64);

      // Controllo contenuto HTML
      if (decoded.trim().startsWith('<!DOCTYPE html') || decoded.trim().startsWith('<html')) {
        return decoded;
      }

      // JSON?
      try {
        const parsed = JSON.parse(decoded);
        return `<pre>${JSON.stringify(parsed, null, 2)}</pre>`;
      } catch {}

      // PNG o JPEG?
      const mimeType = this.detectMimeType(base64);
      if (mimeType === 'image/png' || mimeType === 'image/jpeg') {
        return `<img src="data:${mimeType};base64,${base64}" style="max-width:100%;">`;
      }

      // PDF?
      if (mimeType === 'application/pdf') {
        return `<embed src="data:${mimeType};base64,${base64}" type="application/pdf" width="100%" height="600px" />`;
      }

      // Altrimenti testo semplice
      return `<pre>${decoded}</pre>`;
    } catch (e) {
      return `<pre>Errore nella decodifica del contenuto.</pre>`;
    }
  }

  private detectMimeType(base64: string): string | null {
    if (base64.startsWith('iVBOR')) return 'image/png';
    if (base64.startsWith('/9j/')) return 'image/jpeg';
    if (base64.startsWith('JVBER')) return 'application/pdf';
    return null;
  }

  downloadResponse() {
    if (!this.responseData?.body) return;

    try {
      const base64 = this.responseData.body;
      const mimeType = this.detectMimeType(base64);

      let blob: Blob;
      let filename: string;

      if (mimeType === 'image/png') {
        blob = this.base64ToBlob(base64, 'image/png');
        filename = 'response.png';
      } else if (mimeType === 'image/jpeg') {
        blob = this.base64ToBlob(base64, 'image/jpeg');
        filename = 'response.jpg';
      } else if (mimeType === 'application/pdf') {
        blob = this.base64ToBlob(base64, 'application/pdf');
        filename = 'response.pdf';
      } else {
        const decoded = atob(base64);

        if (decoded.trim().startsWith('<')) {
          blob = new Blob([decoded], { type: 'text/html' });
          filename = 'response.html';
        } else {
          try {
            const json = JSON.stringify(JSON.parse(decoded), null, 2);
            blob = new Blob([json], { type: 'application/json' });
            filename = 'response.json';
          } catch {
            blob = new Blob([decoded], { type: 'text/plain' });
            filename = 'response.txt';
          }
        }
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Errore nel download della risposta:', e);
      alert('❌ Errore durante il download.');
    }
  }

  private base64ToBlob(base64: string, mime: string): Blob {
    const byteCharacters = atob(base64);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += 512) {
      const slice = byteCharacters.slice(offset, offset + 512);
      const byteNumbers = Array.from(slice).map(c => c.charCodeAt(0));
      byteArrays.push(new Uint8Array(byteNumbers));
    }

    return new Blob(byteArrays, { type: mime });
  }
}
