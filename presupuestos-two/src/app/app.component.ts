import { Component } from '@angular/core';
import { CabeceraComponent } from "./cabecera/cabecera.component";
import { Ingreso } from './ingresos/ingresos.model';
import { Egreso } from './egresos/egresos.model';
import { IngresosService } from './ingresos/ingresos-service.service';
import { EgresosService } from './egresos/egresos-service.service';

@Component({
  selector: 'app-root',
  imports: [CabeceraComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  ingreso: Ingreso[] = [];
  egreso: Egreso[] = [];

  constructor(
    private ingresoServicio: IngresosService,
    private egresoServicio: EgresosService
  ) {
    this.ingreso = this.ingresoServicio.ingresos;
    this.egreso = this.egresoServicio.egresos;
  }

  getPresupuestoTotal(): number {
    return this.getIngresoTotal() - this.getEgresoTotal()
  }

  getIngresoTotal(): number {
    let ingresoTotal = 0
    this.ingreso.forEach(ingreso => {
      ingresoTotal += ingreso.valor
    })
    return ingresoTotal
  }

  getEgresoTotal(): number {
    let egresoTotal = 0
    this.egreso.forEach(egreso => {
      egresoTotal += egreso.valor
    })
    return egresoTotal
  }



}
