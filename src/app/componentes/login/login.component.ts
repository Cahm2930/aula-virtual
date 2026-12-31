import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { LoginService } from '../../service/login.service';
import { LoginRequest } from '../../model/LoginRequest';
import { NotificacionService } from '../../service/notificacion.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  loginForm: FormGroup;
  a: any;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private http: HttpClient,
    private loginService: LoginService,
    private notificacionService: NotificacionService,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  iniciarSesion() {
    let login = new LoginRequest();
    login.correo = this.loginForm.get('email')?.value;
    login.password = this.loginForm.get('password')?.value;
    console.log('login', login);
    this.loginService.iniciarSesion(login).subscribe({
      next: (data) => {
        console.log(data);
        localStorage.setItem('usuario', '2');
        localStorage.setItem(
          'nombreUsuario',
          data.nombres?.trim().split(' ')[0] || '',
        );

        this.router.navigate(['escritorio', 'dashboard']);
      },
      error: (error) => {
        console.error('Error al iniciar sesión:', error);
        const mensaje =
          error.error?.message || 'Correo o contraseña incorrectos';
        // Aquí puedes mostrar un mensaje en pantalla
        console.log(mensaje);
        this.notificacionService.mostrarMensaje(mensaje);
      },
    });
  }

  crear_clave() {
    this.router.navigate(['crear-clave']);
    // this.router.navigate(['escritorio', 'votaciones']);
  }

  reseteo_clave() {
    this.router.navigate(['resetear-clave']);
  }

  regresar() {
    this.router.navigate(['']);
  }

  invitado() {
    localStorage.setItem('usuario', '1');
    this.router.navigate(['escritorio', 'invitado']);
  }
}
