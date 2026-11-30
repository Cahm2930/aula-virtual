import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { LoginRequest } from '../model/LoginRequest';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private http = inject(HttpClient);
  private url = `${environment.baseUrl}api/usuarios`;

  constructor() {}

  iniciarSesion(credenciales: LoginRequest): Observable<any> {
    return this.http.post<any>(`${this.url}/login`, credenciales);
  }
}
