import { Component } from '@angular/core';
import { ProductosComponent } from "../productos/productos.component";
import { FormsModule } from '@angular/forms';
import { ProductosService } from '../../productos.service';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule, ProductosComponent],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {
  nuevoProducto: string = '';
  nuevoPrecio: number | null = null;

  constructor(private productService: ProductosService) { }

  agregarProducto() {
    if (this.nuevoProducto && this.nuevoPrecio !== null) {
      this.productService.agregarProducto({ nombre: this.nuevoProducto, precio: this.nuevoPrecio });
      this.nuevoProducto = '';
      this.nuevoPrecio = null;
    }
  }
}
