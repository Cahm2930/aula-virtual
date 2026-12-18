import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appAutoFocus]',
  standalone: true,
})
export class AutoFocusDirective {
  @Input() nextInput: string | null = null;

  constructor(private el: ElementRef<HTMLInputElement>) {}

  @HostListener('input')
  onInput(): void {
    const input = this.el.nativeElement;

    // Permitir únicamente números
    input.value = input.value.replace(/\D/g, '').slice(0, 1);

    if (input.value.length === 1 && this.nextInput) {
      document.getElementById(this.nextInput)?.focus();
    }
  }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    const input = this.el.nativeElement;

    if (event.key === 'Backspace' && !input.value) {
      event.preventDefault();

      const currentNumber = Number(input.id.replace('input', ''));

      if (currentNumber > 1) {
        const previous = document.getElementById(
          `input${currentNumber - 1}`,
        ) as HTMLInputElement;

        if (previous) {
          previous.focus();
          previous.value = '';
        }
      }
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    event.preventDefault();

    const texto = event.clipboardData?.getData('text') || '';

    const codigo = texto.replace(/\D/g, '').slice(0, 6);

    const inputs = document.querySelectorAll(
      '.codigo-contenedor .styled-input',
    ) as NodeListOf<HTMLInputElement>;

    inputs.forEach((input, index) => {
      input.value = codigo[index] || '';

      // Sincronizar con Angular Reactive Forms
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });

    const posicion = Math.min(codigo.length, 5);

    inputs[posicion]?.focus();
  }
}
