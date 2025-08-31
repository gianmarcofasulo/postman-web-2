import {Component, Input, Output, EventEmitter} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {SidebarComponent} from '../sidebar/sidebar.component';
import {SendbarComponent} from '../sendbar/sendbar.component';
import {HeadersSectionComponent} from "../headers-section/headers-section.component";
import {ResponsebarComponent} from '../responsebar/responsebar.component';
import {ResponseHeadersComponent} from '../response-headers/response-headers.component';
import {StatusCodeComponent} from "../status-code/status-code.component";

import {faCode, faEye} from '@fortawesome/free-solid-svg-icons';
import {FontAwesomeModule, FaIconLibrary} from '@fortawesome/angular-fontawesome';
import {ResponseService} from '../../service/response.service';
import {RequestService} from '../../service/request.service';

@Component({
  selector: 'app-http-client',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, SendbarComponent, HeadersSectionComponent, ResponsebarComponent, ResponseHeadersComponent, FontAwesomeModule, StatusCodeComponent],
  templateUrl: './http-client.component.html',
  styleUrl: './http-client.component.css',
  providers: [ResponseService,RequestService]
})
export class HttpClientComponet {
  @Input() url: string = '';
  @Input() search: boolean = true;
  @Input() collections: boolean = true;
  @Input() onSendResponseFn: (response: any) => void = () => {
  };

  title = 'gruppo_07';

  constructor(library: FaIconLibrary) {
    library.addIcons(faCode, faEye);
  }

  onSendResponse(response: any) {
    if (this.onSendResponseFn) {
      this.onSendResponseFn(response);
    } else {
      console.warn("Nessuna funzione onSendResponseFn fornita.");
    }
  }

}
