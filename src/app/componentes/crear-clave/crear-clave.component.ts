import {
  Component,
  ElementRef,
  EventEmitter,
  Output,
  Renderer2,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { catchError } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { OtpService } from '../../service/otp.service';
import { enviarcodigo } from '../../model/EnviarCodigo';
import { AutoFocusDirective } from '../../auto-focus.directive';
import { MensajeInformativoComponent } from '../mensaje-informativo/mensaje-informativo.component';
import { usuario } from '../../model/usuario';
import { UsuarioService } from '../../service/usuario.service';

@Component({
  selector: 'app-crear-clave',
  standalone: true,
  imports: [
    AutoFocusDirective,
    CommonModule,
    ReactiveFormsModule,
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatSelectModule,
  ],
  templateUrl: './crear-clave.component.html',
  styleUrl: './crear-clave.component.scss',
})
export class CrearClaveComponent {
  @Output() keyPress = new EventEmitter<string>();
  @Output() deletePress = new EventEmitter<void>();
  @Output() enterPress = new EventEmitter<void>();
  @ViewChild('keyboard') keyboard!: ElementRef;
  @ViewChild('passwordInput') passwordInput!: ElementRef;
  form: FormGroup;
  form2: FormGroup;
  form3: FormGroup;
  arreglo_docuemntos: string[] = ['DNI'];
  paso1 = 1;
  paso2 = 0;
  paso3 = 0;
  correo: any;
  celular: any;
  token: any;
  ntarjeta: any;
  ndocumento: any;
  codigo: any;
  a: any;
  partes = 10;
  cadenapw = '';
  showKeyboard: boolean = false;
  idcadenapw: any;
  otp: any;
  selectedOption = '1';
  botonactivo = true;
  constructor(
    private otpService: OtpService,
    private snackBar: MatSnackBar,
    private perservice: UsuarioService,
    private dialog: MatDialog,
    private renderer: Renderer2,
    private fb: FormBuilder,
    private router: Router,
  ) {
    //,private logueoService:LogueoService ,private otpService:OtpService )
    this.form = this.fb.group({
      // username: ['', [Validators.required, Validators.minLength(4)]],
      // password: ['', [Validators.required, Validators.minLength(6)]],
      email: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          ),
        ],
      ],
      nrodocumento: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      documento: [this.arreglo_docuemntos[0]],
    });
    this.form2 = this.fb.group({
      opcion: ['1'],
      codigo: [],
    });

    this.form3 = this.fb.group({
      password: ['', [Validators.required, Validators.pattern(/^.{6,}$/)]],
      checkdeuda: [],
      digito1: [, Validators.required],
      digito2: [, Validators.required],
      digito3: [, Validators.required],
      digito4: [, Validators.required],
      digito5: [, Validators.required],
      digito6: [, Validators.required],
    });
  }

  onInputClick() {}

  solicitarCodigo() {
    this.paso2 = 1;
    this.paso3 = 0;
    this.form3.get('password')?.setValue('');
    this.form3.get('digito1')?.setValue('');
    this.form3.get('digito2')?.setValue('');
    this.form3.get('digito3')?.setValue('');
    this.form3.get('digito4')?.setValue('');
    this.form3.get('digito5')?.setValue('');
    this.form3.get('digito6')?.setValue('');
  }

  continuar() {
    let user = new usuario();
    user.correo = this.form.value.email;
    user.documento = this.form.value.nrodocumento;
    this.perservice
      .verificar_usuario(user)
      .pipe(
        catchError((error) => {
          console.log(error);
          const errorCode = error.error?.code;
          const errorMessage = error.error?.message;
          //console.log(error.status)
          if (error.status == '0') {
            this.dialog.open(MensajeInformativoComponent, {
              disableClose: true,
              autoFocus: true,
              data: 'no se puede conectar al servidor.',
            });
          }
          if (error.status == '404') {
            this.dialog.open(MensajeInformativoComponent, {
              disableClose: true,
              autoFocus: true,
              data: 'Los datos ingresados no son correctos.',
            });
          }
          return '';
        }),
      )
      .subscribe(
        (data: any) => {
          console.log(data);
          this.correo = data.correo;
          this.paso1 = 0;
          this.paso2 = 1;
        },
        (error) => {
          console.log('error' + error);
        },
      );
  }

  guardar() {
    console.log('error');
  }

  continuar2() {
    let jsonenviarcodigo = new enviarcodigo();
    jsonenviarcodigo.codigo =
      this.form3.value.digito1 +
      this.form3.value.digito2 +
      this.form3.value.digito3 +
      this.form3.value.digito4 +
      this.form3.value.digito5 +
      this.form3.value.digito6;
    jsonenviarcodigo.metodoenvio = this.form.value.nrodocumento;
    jsonenviarcodigo.clave = this.form3.value.password;
    jsonenviarcodigo.correo = this.correo;
    console.log(jsonenviarcodigo);
    this.otpService.verificar_otp(jsonenviarcodigo).subscribe((data: any) => {
      console.log(data);
      if (data.codigo == '201') {
        this.snackBar.open('Codigo de verificación es incorrecto', 'Cerrar', {
          duration: 5000, // Duración en milisegundos
          horizontalPosition: 'center', // 'start' | 'center' | 'end' | 'left' | 'right'
          verticalPosition: 'bottom', // 'top' | 'bottom'
        });
      } else {
        this.snackBar.open('Se creo correctamente su contraseña', 'Cerrar', {
          duration: 5000, // Duración en milisegundos
          horizontalPosition: 'center', // 'start' | 'center' | 'end' | 'left' | 'right'
          verticalPosition: 'bottom', // 'top' | 'bottom'
        });
        setTimeout(() => {
          this.router.navigate(['login']);
        }, 1000);
      }
    });
  }

  /*
onKeyClick(key: teclado) {
  const currentValue = this.form3.get('password')?.value || '';
  const newValue = currentValue + key.indice;
  this.cadenapw=this.cadenapw+ key.codigo

  if (newValue.length <= 6) {
    this.form3.get('password')?.setValue(newValue);
    console.log(newValue)
  }

  if (newValue.length === 6) {
    this.showKeyboard = false; // Cierra el teclado cuando se alcanzan 6 caracteres
  }
}
*/
  onDeleteClick() {
    this.form3.get('password')?.setValue('');
  }

  onEnterClick() {
    this.enterPress.emit();
  }

  /*
private shuffleKeys() {
  for (let i = this.keys.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [this.keys[i], this.keys[j]] = [this.keys[j], this.keys[i]];
  }
}


dividirCadena(cadena: string, partes: number): teclado[] {
  const longitudParte = Math.floor(cadena.length / partes);
 

  for (let i = 0; i < partes; i++) {
      const inicio = i * longitudParte;
      const fin = inicio + longitudParte;

      const nuevoTeclado = new teclado()
      nuevoTeclado.codigo=cadena.slice(inicio, fin)
      nuevoTeclado.indice=String(i)
      this.teclado.push(nuevoTeclado);
     // this.teclado.push(cadena.slice(inicio, fin));
  }

  return this.teclado;
}
*/

  enviar_codigo() {
    this.paso2 = 0;
    this.paso3 = 1;

    let jsonenviarcodigo = new enviarcodigo();
    jsonenviarcodigo.codigo = this.form.value.nrodocumento;
    jsonenviarcodigo.metodoenvio = this.correo;
    console.log(jsonenviarcodigo);
    this.otpService.enviar_otp(jsonenviarcodigo).subscribe((data) => {
      console.log(data);
    });

    /*
    let enviar= new EnviarCodigo()
    enviar.codigo=this.ndocumento
    enviar.metodoenvio=this.ntarjeta
    this.otpService.enviarCodigoCorreo(enviar,this.token).subscribe(

         data=>{
          console.log(data)
          this.codigo=1

         }
    )
    */
  }

  verificar_codigo() {
    /*
  let log= new LoginReq()
  log.nrodocumento=this.ndocumento//this.form.value.nrodocumento
  log.nrotarjeta=this.ntarjeta//this.form.value.nrotarjeta
  log.token=this.form2.value.codigo
    this.otpService.verificarCodigoOtp(log,this.token).subscribe(

         data=>{
          console.log(data)
          this.otp=this.form2.value.codigo
          //this.codigo=1
          this.paso1=0
          this.paso2=0
          this.paso3=1

         }
    )
   */
  }

  solonumeros(event: KeyboardEvent): void {
    const charCode = event.which ? event.which : event.keyCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }

  validar() {}
  /*
continuar()
{
   let log= new LoginReq()
   log.nrodocumento=this.form.value.nrodocumento
   log.nrotarjeta=this.form.value.nrotarjeta.replace(/\s+/g, '')
   this.ndocumento=this.form.value.nrodocumento
   this.ntarjeta=this.form.value.nrotarjeta.replace(/\s+/g, '')
   this.logueoService.actualizarDatosObtenerToken(log)
   
   .pipe(
    catchError((error: HttpErrorResponse) => {
      console.log(error)
      this.dialog.open(MensajePrincipalComponent,{
        disableClose :true,
        autoFocus: true,         
        data: "Los datos ingresados son incorrecto."
       })
      return ""
  }))
   
   
   
   .subscribe(
    data=>
    {
      console.log(data)
      this.token=data
      this.otpService.actualizarDatosRecuperar(log,data).subscribe(
        (data:any)=>{
          this.paso1=0
          this.paso2=1
          this.correo=data.email
          this.celular=data.celular
              console.log(data)
        }
      )
    }
   )
   

}
 */

  obfuscatePhone(phone: string): string {
    if (!phone || phone.trim().length === 0) {
      return phone;
    }

    if (phone == 'NINGUNO') {
      return phone;
    }

    // Define how many digits to leave visible at the start and end
    const visibleDigitsStart = 3;
    const visibleDigitsEnd = 2;

    if (phone.length <= visibleDigitsStart + visibleDigitsEnd) {
      // If the phone number is too short, just return it as-is
      return phone;
    }

    const start = phone.substring(0, visibleDigitsStart);
    const end = phone.substring(phone.length - visibleDigitsEnd);
    const obfuscatedMiddle = '*'.repeat(
      phone.length - visibleDigitsStart - visibleDigitsEnd,
    );

    return `${start}${obfuscatedMiddle}${end}`;
  }

  obfuscateEmail(email: string): string {
    if (!email || email.trim().length === 0) {
      return email;
    }

    const parts = email.split('@');
    if (parts.length !== 2) {
      // Invalid email format
      return email;
    }

    const localPart = parts[0];
    const domainPart = parts[1];

    if (localPart.length <= 3) {
      return `${localPart}*****@${domainPart}`;
    }

    const obfuscatedLocalPart = `${localPart.substring(0, 3)}*****`;

    return `${obfuscatedLocalPart}@${domainPart}`;
  }
  cerrar() {}
  regresar() {
    this.router.navigate(['login']);
  }
  retroceder() {
    this.codigo = 0;
  }
}
