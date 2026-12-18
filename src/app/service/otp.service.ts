import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { environment } from '../../environments/environment';
import { enviarcodigo } from '../model/EnviarCodigo';

@Injectable({
  providedIn: 'root',
})
export class OtpService {
  url: string = `${environment.baseUrl2}/otp`;
  constructor(private http: HttpClient) {}

  enviar_otp(jsoncodigo: enviarcodigo) {
    return this.http.post(`${this.url}/enviar`, jsoncodigo);
  }

  verificar_otp(jsoncodigo: enviarcodigo) {
    return this.http.post(`${this.url}/verificar-otp-aula`, jsoncodigo);
  }
}
