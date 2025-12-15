import { Injectable } from '@angular/core';
import { Producto } from './listado-producto/producto/producto.model';
import { DatosService } from './datos.service';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  productos: { [llave: string]: Producto } = {};
  productosActualizados = new Subject<{ [llave: string]: Producto }>();

  constructor(private datosService: DatosService) { }

  listarProductos() {
    return this.datosService.listarProductos();
  }

  guardarProducto(producto: Producto, llave: string | null = null) {
    if (llave === null) {
      //Agregar nuevo producto
      this.datosService.guardarProducto(producto).subscribe(() => {
        this.refrescarProductos();
      });
    } else {
      //Editar producto existente
      this.datosService.editarProducto(llave, producto).subscribe(() => {
        this.refrescarProductos();
      });
    }

    // if (producto.id === null) {
    //   // Agregar nuevo producto
    //   producto.id = this.nextId++;
    //   this.productos.push(producto);
    // } else {
    //   // Editar producto existente
    //   const index = this.productos.findIndex(p => p.id === producto.id);
    //   if (index !== -1) {
    //     this.productos[index] = producto;
    //   }
    // }

  }

  private refrescarProductos() {
    this.listarProductos().subscribe((productos: { [llave: string]: Producto }) => {
      this.setProductos(productos);
    })
  }

  setProductos(productos: { [llave: string]: Producto }) {
    this.productos = productos;
    this.productosActualizados.next({ ...this.productos });
  }

  getProductoByLlave(llave: string): Producto | undefined {
    // return this.productos.find(producto => producto.id === id);
    return this.productos[llave];
  }

  eliminarProducto(llave: string) {
    this.datosService.eliminarProducto(llave).subscribe(() => {
      this.refrescarProductos();
    });
  }

}
