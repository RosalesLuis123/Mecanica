import { Pipe, PipeTransform } from '@angular/core';
import { Cliente } from '../services/cliente.service';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {
  transform(clientes: Cliente[], searchTerm: string): Cliente[] {
    if (!clientes) return [];
    if (!searchTerm) return clientes;

    searchTerm = searchTerm.toLowerCase();
    return clientes.filter(c =>
      c.nombre.toLowerCase().includes(searchTerm) ||
      c.ci.toLowerCase().includes(searchTerm) ||
      (c.email && c.email.toLowerCase().includes(searchTerm))
    );
  }
}
