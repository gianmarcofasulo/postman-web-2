import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HttpRequestService {
  constructor(private http: HttpClient) {}

  async sendRequest(method: string, uri: string, headers: any, body: string) {
    const transformedHeaders = Object.entries(headers).reduce((acc: any, [key, value]) => {
      acc[key] = Array.isArray(value) ? value : [String(value)];
      return acc;
    }, {});

    const supsiData = {
      method,
      uri,
      headers: transformedHeaders,
      body: method === 'GET' ? '' : body
    };
    const start = performance.now();
    try {
      const response = await firstValueFrom(this.http.post(
        'https://supsi-ticket.cloudns.org/supsi-http-client/proxy/execute',
        supsiData,
        {
          headers: new HttpHeaders({
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          })
        }
      ));

    const end = performance.now(); // Tempo finale
    const duration = Math.round(end - start); // Tempo totale in millisecondi

    return {
      ...response,
      timeTaken: `${duration} ms`
    };
    } catch (error: any) {
      const end = performance.now();
      const duration = Math.round(end - start);
      console.error('Errore nella richiesta: ', error);
      return {
        error: true,
        message: error.message || 'Errore durante la richiesta',
        timeTaken: `${duration} ms`
      };
    }
  }
}
