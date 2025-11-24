import { Component, Input } from '@angular/core';
import { ProductosService } from '../../productos.service';

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {
  productos: any[] = [];

  constructor(private productService: ProductosService) { }

  ngOnInit() {

    this.productos = this.productService.obtenerProductos();
  }
}
