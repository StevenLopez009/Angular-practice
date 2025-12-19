import { Component, OnInit } from '@angular/core';
import { Cliente } from '../../modelo/cliente.modelo';
import { ClienteService } from '../../servicios/cliente.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-clientes',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  nuevoCliente: Cliente = {
    nombre: '',
    apellido: '',
    email: '',
    saldo: 0
  };

  constructor(private clientesServicio: ClienteService) { }

  ngOnInit(): void {
    this.clientesServicio.getClientes().subscribe((datosClientes: Cliente[]) => {
      this.clientes = datosClientes;
    });
  }

  getSaldoTotal(): number {
    let saldoTotal: number = 0;
    if (this.clientes) {
      this.clientes.forEach(cliente => {
        if (cliente.saldo !== undefined) {
          saldoTotal += cliente.saldo
        }
      })
    }
    return saldoTotal;
  }

  guardarCliente() {
    this.clientesServicio.agregarCliente(this.nuevoCliente).then(() => {
      console.log('Cliente guardado');
      this.nuevoCliente = {
        nombre: '',
        saldo: 0
      };
    });
  }

}
