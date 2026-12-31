import { Component } from '@angular/core';
import { FuncionesService } from '../../service/funciones.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-invitado',
  standalone: true,
  imports: [],
  templateUrl: './invitado.component.html',
  styleUrl: './invitado.component.scss',
})
export class InvitadoComponent {
  fechaActual: any;

  constructor(
    private fechaService: FuncionesService,
    private router: Router,
  ) {
    this.fechaActual = this.fechaService.obtenerFechaFormateada();
  }

  capacitaciones() {
    this.router.navigate(['escritorio', 'capacitaciones']);
  }
}
