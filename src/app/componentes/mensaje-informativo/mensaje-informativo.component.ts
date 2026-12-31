import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-mensaje-informativo',
  standalone: true,
  imports: [MatButtonModule, MatDialogModule],
  templateUrl: './mensaje-informativo.component.html',
  styleUrl: './mensaje-informativo.component.scss',
})
export class MensajeInformativoComponent {
  mensaje!: string;
  constructor(@Inject(MAT_DIALOG_DATA) private data: any) {}

  ngOnInit(): void {
    this.mensaje = this.data;
  }
}
