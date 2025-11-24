import { Component, Input } from '@angular/core';
import { DetalleComponent } from "./detalle/detalle.component";

@Component({
  selector: 'app-producto',
  imports: [DetalleComponent],
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.css'
})
export class ProductoComponent {
  @Input() titulo: string = '';
  productoDetalle = { nombre: 'Laptop', precio: 2500 };
  productPrice: number = 0;

  mostrarPrecio(precio: number) {
    this.productPrice = precio;
  }
}
