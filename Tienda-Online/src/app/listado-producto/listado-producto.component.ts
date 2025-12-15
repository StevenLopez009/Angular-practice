import { Component } from '@angular/core';
import { ProductoComponent } from "./producto/producto.component";
import { Producto } from './producto/producto.model';
import { ProductoService } from '../producto.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-listado-producto',
  imports: [ProductoComponent],
  templateUrl: './listado-producto.component.html',
  styleUrl: './listado-producto.component.css'
})
export class ListadoProductoComponent {
  productos: { [llave: string]: Producto } = {};
  productosSuscripcion: Subscription | null = null;

  constructor(private productoService: ProductoService, private router: Router
  ) { }

  ngOnInit() {
    this.cargarProductos();
    //Escuchar cambios en los productos
    this.productosSuscripcion = this.productoService.productosActualizados
      .subscribe((productos: { [llave: string]: Producto }) => {
        this.productos = productos;
      });
  }

  cargarProductos() {
    this.productoService.listarProductos().subscribe((productos: { [llave: string]: Producto }) => {
      this.productos = productos;
      this.productoService.setProductos(productos);
    });
  }

  obtenerLlaves(): string[] {
    if (this.productos) {
      return Object.keys(this.productos);
    }
    return [];
  }

  agregarProducto() {
    this.router.navigate(['/agregar']);
  }

  ngOnDestroy(): void {
    if (this.productosSuscripcion) {
      this.productosSuscripcion.unsubscribe();
    }
  }

}
