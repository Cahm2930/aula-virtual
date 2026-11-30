import { Component } from '@angular/core';
import { FuncionesService } from '../../service/funciones.service';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  fechaActual: any;
  nombreUsuario: any;
  constructor(private fechaService: FuncionesService) {
    this.fechaActual = this.fechaService.obtenerFechaFormateada();
  }

  ngOnInit(): void {
    this.nombreUsuario = localStorage.getItem('nombreUsuario');
  }
}
