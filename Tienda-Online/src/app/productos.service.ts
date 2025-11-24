import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private productos: { nombre: string; precio: number }[] = [
    { nombre: 'Producto 1', precio: 100 },
    { nombre: 'Producto 2', precio: 200 },
    { nombre: 'Producto 3', precio: 300 }
  ];

  constructor() { }

  obtenerProductos(): { nombre: string; precio: number }[] {
    return this.productos;
  }
  agregarProducto(producto: { nombre: string; precio: number }): void {
    this.productos.push(producto);
  }
}
