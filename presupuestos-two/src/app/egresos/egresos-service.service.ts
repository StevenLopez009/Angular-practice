import { Injectable } from '@angular/core';
import { Egreso } from './egresos.model';

@Injectable({
  providedIn: 'root'
})
export class EgresosService {
  egresos: Egreso[] = [
    new Egreso('Renta departamento', 900),
    new Egreso('Ropa', 400)
  ]

  eliminar(egreso: Egreso) {
    const indice: number = this.egresos.indexOf(egreso);
    this.egresos.splice(indice, 1);
  }

}
