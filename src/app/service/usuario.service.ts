import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Subject } from 'rxjs';
import { environment } from '../../environments/environment';
import { usuario } from '../model/usuario';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  usuariocambio = new Subject<usuario[]>();
  mensajecambio = new Subject<string>();
  url: string = `${environment.baseUrl}/colaboradores`;

  constructor(private http: HttpClient) {}

  logueo(user: usuario) {
    return this.http.post(`${this.url}`, user);
  }

  getDatosUsuario(json: any) {
    return this.http.post<any>(
      `http://172.17.2.53:8084/api/Sistemas/DatosTrabajador`,
      json,
      { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) },
    );
  }

  eliminarPerfil(id: number) {
    return this.http.delete(`${this.url}/eliminar-perfil/${id}`);
  }

  modificar(user: usuario) {
    return this.http.put(`${this.url}/actualizar`, user);
  }

  registrar_usuario(usuario: usuario) {
    return this.http.post(`${this.url}/guardar`, usuario);
  }

  verificar_login(user: usuario) {
    return this.http.post(`${this.url}/loguiarse`, user);
  }
  verificar_usuario(user: usuario) {
    return this.http.post(`${this.url}/verificar-usuario`, user);
  }

  listar() {
    return this.http.get<usuario[]>(`${this.url}/listar`);
  }

  llamar_excel_accesos(us: usuario) {
    return this.http.post(`${this.url}/ExportarExcelAccesos`, us, {
      responseType: 'blob',
    });
  }

  llamar_excel_perfiles(us: usuario) {
    return this.http.post(`${this.url}/ExportarExcelPerfil`, us, {
      responseType: 'blob',
    });
  }
}
