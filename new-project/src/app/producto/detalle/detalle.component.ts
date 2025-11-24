import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-detalle',
  imports: [],
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.css'
})
export class DetalleComponent {
  @Output() productoPrecio = new EventEmitter<number>();
  @Input() productoDetalle!: { nombre: string; precio: number };

  enviarPrecio() {
    this.productoPrecio.emit(this.productoDetalle.precio);
  }
}
