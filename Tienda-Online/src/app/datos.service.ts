import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from './listado-producto/producto/producto.model';
import { LoginService } from './login.service';

@Injectable({
  providedIn: 'root'
})
export class DatosService {
  url = 'https://tienda-d3586-default-rtdb.firebaseio.com'

  constructor(private httpClient: HttpClient, private loginService: LoginService) { }

  listarProductos(): Observable<{ [llave: string]: Producto }> {
    const token = this.loginService.getIdToken();
    const url_listar = `${this.url}/datos.json?auth=${token}`;
    return this.httpClient.get<{ [llave: string]: Producto }>(url_listar);
  }

  guardarProducto(producto: Producto): Observable<any> {
    const token = this.loginService.getIdToken();
    const url_guardar = `${this.url}/datos.json?auth=${token}`;
    return this.httpClient.post<any>(url_guardar, producto);
  }

  editarProducto(llave: string, producto: Producto): Observable<any> {
    const token = this.loginService.getIdToken();
    const url_editar = `${this.url}/datos/${llave}.json?auth=${token}`;
    return this.httpClient.put<any>(url_editar, producto);
  }

  eliminarProducto(llave: string): Observable<any> {
    const token = this.loginService.getIdToken();
    const url_eliminar = `${this.url}/datos/${llave}.json?auth=${token}`;
    return this.httpClient.delete<any>(url_eliminar);
  }
}
