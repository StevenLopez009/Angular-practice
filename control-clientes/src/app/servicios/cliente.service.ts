import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente } from '../modelo/cliente.modelo';
import { collection, collectionData, Firestore, addDoc, orderBy, query, CollectionReference } from '@angular/fire/firestore';


@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private clientesCollection: CollectionReference<Cliente>;
  private clientes$: Observable<Cliente[]>;

  constructor(private firestore: Firestore) {
    this.clientesCollection = collection(this.firestore, 'clientes');
    const consulta = query(this.clientesCollection, orderBy('nombre', 'asc'));
    this.clientes$ = collectionData(consulta, { idField: 'id' }) as Observable<Cliente[]>;
  }

  getClientes(): Observable<Cliente[]> {
    return this.clientes$;
  }

  agregarCliente(cliente: Cliente): Promise<any> {
    return addDoc(this.clientesCollection, cliente);
  }

}
