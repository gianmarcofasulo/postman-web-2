import {Component} from '@angular/core';
import {HttpClientComponet} from './components/http-client/http-client.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientComponet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  handleResponseFromHttpClient(response: any) {
    console.log("Risposta ricevuta dal componente:", response);
    alert("Risposta ricevuta:\n" + JSON.stringify(response, null, 2));
  }

  handleResponseFromSecondClient(response: any) {
    console.log("Risposta dal SECONDO http-client:", response);
    alert("SECONDO CLIENT");
  }

}
