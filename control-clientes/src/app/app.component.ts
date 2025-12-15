import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CabeceraComponent } from "./componentes/cabecera/cabecera.component";
import { PiePaginaComponent } from "./componentes/pie-pagina/pie-pagina.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CabeceraComponent, PiePaginaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'control de clientes';
}
