import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-saludo',
  imports: [FormsModule, CommonModule],
  templateUrl: './saludo.component.html',
  standalone: true,
  styleUrl: './saludo.component.css'
})
export class SaludoComponent {
  saludo: string = '¡Hola, bienvenido a nuestro sitio web!';
  deshabilitador: boolean = true;
  contador: number = 7;
  newMessage: string = '';
  nombre: string = '';
  apellido: string = '';
  teclaPresionada: string = '';
  imagenUrl: string = 'https://i.pinimg.com/1200x/a3/c4/82/a3c4821e99eabe8f1913ae3093db2a5b.jpg';
  imageDescription: string = 'Imagen de ejemplo';
  newFruta: string = '';

  frutas: string[] = ['Manzana', 'Banana', 'Cereza', 'Dátil'];

  agregarFruta() {
    this.frutas.push(this.newFruta);
    this.newFruta = '';
  }

  eliminarFruta() {
    this.frutas = this.frutas.filter(fruta => fruta.toLowerCase() !== this.newFruta.toLowerCase());
    this.newFruta = '';
  }

  cambiar() {
    this.saludo = '¡Has hecho clic en el botón!';
  }

  incrementarContador() {
    this.contador++;
  }

  onKeyUp($event: KeyboardEvent) {
    this.teclaPresionada = `Tecla presionada: ${$event.key}`;
  }



}
