import { Component } from '@angular/core';
import { Producto } from '../listado-producto/producto/producto.model';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../producto.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {
  llaveProducto: string | null = null;
  descripcionInput: string = '';
  precioInput: number | null = null;

  constructor(private productoService: ProductoService,
    private router: Router,
    private route: ActivatedRoute

  ) { }

  ngOnInit() {
    // Aquí podríamos cargar datos si estamos en modo edición
    const llave = this.route.snapshot.paramMap.get('llave');
    if (llave) {
      const producto = this.productoService.getProductoByLlave(llave);
      if (producto) {
        // Cargar los datos del producto en el formulario
        this.llaveProducto = llave;
        this.descripcionInput = producto.descripcion;
        this.precioInput = producto.precio;
      }
    }
  }


  guardarProducto() {
    if (this.descripcionInput && this.precioInput !== null) {
      const nuevoProducto = new Producto(this.descripcionInput, this.precioInput);
      //Agregamos el nuevo producto usando el servicio
      this.productoService.guardarProducto(nuevoProducto, this.llaveProducto);
      // limpiamos los campos del formulario
      this.llaveProducto = null;
      this.descripcionInput = '';
      this.precioInput = null;
      this.router.navigate(['/']);
    }
  }

  cancelar() {
    this.router.navigate(['/']);
  }

  eliminarProducto() {
    if (this.llaveProducto !== null) {
      this.productoService.eliminarProducto(this.llaveProducto);
      // Limpiamos los campos del formulario
      this.llaveProducto = null;
      this.descripcionInput = '';
      this.precioInput = null;
      // Navegamos de vuelta al listado de productos
      this.router.navigate(['/']);
    }
  }
}
