import { Component,Input, OnInit, Output, EventEmitter } from '@angular/core';
import { RequestService } from '../../service/request.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';

import { HttpRequestService } from '../../service/http-request.service';
import { ResponseService } from '../../service/response.service';

@Component({
  selector: 'app-sendbar',
  templateUrl: './sendbar.component.html',
  styleUrls: ['./sendbar.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, FontAwesomeModule]
})

export class SendbarComponent implements OnInit {
  @Output() sendClicked = new EventEmitter<any>();
  selectedRequest: any = null;
  selectedMethod: string = 'GET';
  enteredUrl: string = '';
  headers: { name: string, value: string }[] = [];
  body: string = '';

  constructor(private requestService: RequestService, private library: FaIconLibrary, private httpRequestService: HttpRequestService,
    private responseService: ResponseService,) {
    library.addIcons(faPaperPlane);
  }

  ngOnInit() {
    this.requestService.request$.subscribe(request => {
      if (request) {
        this.selectedRequest = request;
      }
    });


    if (!this.selectedRequest) {
      this.selectedRequest = {
        method: 'GET',
        uri: '',
        headers: [],
        body: ''
      };
    }
  }


  async onSendClick() {

    const method = this.selectedRequest?.method || this.selectedMethod;
    const uri = this.selectedRequest?.uri || this.enteredUrl;

    if (!method || !uri) {
      console.warn("Metodo o URI mancanti.");
      return;
    }

    const headers = this.selectedRequest?.headers?.reduce((acc: any, item: any) => {
      acc[item.name] = item.value;
      return acc;
    }, {}) || this.headers.reduce((acc: any, h) => {
      acc[h.name] = h.value;
      return acc;
    }, {});

    const body = this.selectedRequest?.body || this.body;

    const response = await this.httpRequestService.sendRequest(method, uri, headers, body);
    this.responseService.setResponse(response);

    this.sendClicked.emit(response);
  }

}
