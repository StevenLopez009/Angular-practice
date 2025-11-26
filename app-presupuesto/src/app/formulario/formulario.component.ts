import { Component } from '@angular/core';
import { NgClass } from "../../../node_modules/@angular/common/common_module.d-NEF7UaHr";

@Component({
  selector: 'app-formulario',
  imports: [NgClass],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {
  tipo: string = 'ingresoOperacion';

  tipoOperacion(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.tipo = selectElement.value;
  }
}
