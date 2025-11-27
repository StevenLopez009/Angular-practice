import { Injectable } from '@angular/core';
import { Ingreso } from './ingresos.model';

@Injectable({
  providedIn: 'root'
})
export class IngresosService {
  ingresos: Ingreso[] = [
    new Ingreso('Salario', 1100),
    new Ingreso('Venta coche', 1500)
  ];

  eliminar(ingreso: Ingreso) {
    const indice = this.ingresos.indexOf(ingreso);
    this.ingresos.splice(indice, 1);
  }

}
