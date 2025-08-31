import {Component, OnInit} from '@angular/core';
import {RequestService} from '../../service/request.service';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {FontAwesomeModule, FaIconLibrary} from '@fortawesome/angular-fontawesome';
import {faPlus, faTrash} from '@fortawesome/free-solid-svg-icons';
import {StatusCodeComponent} from '../status-code/status-code.component';


@Component({
    selector: 'app-headers-section',
    standalone: true,
    imports: [CommonModule, FormsModule, FontAwesomeModule, StatusCodeComponent],
    templateUrl: './headers-section.component.html',
    styleUrls: ['./headers-section.component.css']
})
export class HeadersSectionComponent implements OnInit {
    headers: { name: string, value: string }[] = [];
    requestBody: string = '';

    constructor(private requestService: RequestService, private library: FaIconLibrary) {
        library.addIcons(faTrash);
        library.addIcons(faPlus);
    }

    ngOnInit() {
        this.requestService.request$.subscribe(request => {
            if (request) {
                console.log("🔹 Dati ricevuti in HeadersSection:", request);
                console.log("🔹 Headers ricevuti:", request.headers);
                console.log("🔹 Body ricevuto:", request.body);

                this.headers = request.headers.length > 0 ? request.headers : [];

                // Se il body non esiste, lascia una stringa vuota
                this.requestBody = request.body || '';
            }
        });
    }

    addHeader() {
        this.headers.push({name: '', value: ''});
        this.emitChanges();
    }

    removeHeader(index: number) {
        this.headers.splice(index, 1);
        this.emitChanges();
    }

    emitChanges() {
        this.requestService.setRequest({
          ...this.requestService.getCurrentRequest(),
          headers: this.headers,
          body: this.requestBody
        });
    }
}