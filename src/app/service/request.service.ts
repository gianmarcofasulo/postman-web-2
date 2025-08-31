import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RequestService {
  private requestSubject = new BehaviorSubject<any>(null);
  request$ = this.requestSubject.asObservable();

  setRequest(request: any) {
    const formattedHeaders = Array.isArray(request.headers)
      ? request.headers // Già nel formato corretto
      : this.formatHeaders(request.headers || {});

    this.requestSubject.next({
      ...request,
      headers: formattedHeaders,
      body: request.body || ''
    });
  }

  private formatHeaders(headersObj: any) {
    return Object.entries(headersObj).map(([name, value]) => ({
      name,
      value: Array.isArray(value) ? value.join(', ') : value
    }));
  }

  getCurrentRequest() {
    return this.requestSubject.getValue();
  }

}
