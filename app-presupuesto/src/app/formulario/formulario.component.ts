import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IngresoService } from '../ingreso/ingreso.service';
import { EgresoService } from '../egreso/egreso.service';
import { Ingreso } from '../ingreso/ingreso.model';
import { Egreso } from '../egreso/egreso.model';


@Component({
  selector: 'app-formulario',
  imports: [NgClass, FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {
  tipo: string = 'ingresoOperacion';
  descripcionInput: string | null = null;
  valorInput: number | null = null;

  constructor(private ingresoServicio: IngresoService, private egresoServicio: EgresoService) {

  }

  tipoOperacion(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.tipo = selectElement.value;
  }

  agregarValor() {
    if (this.descripcionInput != null && this.valorInput !== null) {

      if (this.tipo === 'ingresoOperacion') {
        this.ingresoServicio.ingresos.push(
          new Ingreso(this.descripcionInput, this.valorInput)
        );
      } else if (this.tipo === 'egresoOperacion') {
        this.egresoServicio.egresos.push(
          new Egreso(this.descripcionInput, this.valorInput)
        );
      }
      this.descripcionInput = null;
      this.valorInput = null;

    } else {
      console.error("Debes ingresar descripción y valor");
    }
  }

}
