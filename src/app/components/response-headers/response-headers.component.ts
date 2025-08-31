import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResponseService } from '../../service/response.service';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faFileCsv, faFileLines, faFileExcel } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-response-headers',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './response-headers.component.html',
  styleUrls: ['./response-headers.component.css']
})
export class ResponseHeadersComponent implements OnInit {
  headers: { key: string; value: string[] }[] = [];

  constructor(private responseService: ResponseService, library: FaIconLibrary) {
    library.addIcons(faFileCsv, faFileLines, faFileExcel);
  }

  ngOnInit(): void {
    this.responseService.response$.subscribe(response => {
      if (response?.headers) {
        this.headers = Object.entries(response.headers).map(([key, value]) => ({
          key,
          value: Array.isArray(value) ? value : [value]
        }));
      } else {
        this.headers = [];
      }
    });
  }

  downloadAs(format: 'json' | 'csv' | 'txt') {
    if (!this.headers.length) return;

    let content = '';
    let mime = 'text/plain';
    let filename = `response-headers.${format}`;

    if (format === 'json') {
      const jsonObj: Record<string, string[]> = {};
      this.headers.forEach(h => jsonObj[h.key] = h.value);
      content = JSON.stringify(jsonObj, null, 2);
      mime = 'application/json';
    }

    if (format === 'csv') {
      content = 'Header,Value(s)\n' + this.headers
        .map(h => `${h.key},"${h.value.join(', ')}"`).join('\n');
      mime = 'text/csv';
    }

    if (format === 'txt') {
      content = this.headers.map(h => `${h.key}: ${h.value.join(', ')}`).join('\n');
    }

    const blob = new Blob([content], { type: mime });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  }
}