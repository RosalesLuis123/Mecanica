import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Cliente, ClienteService } from 'src/app/services/cliente.service';

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.component.html',
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  clientesFiltrados: Cliente[] = [];
  searchTerm: string = '';
  form: FormGroup;
  editMode: boolean = false;
  editId: number | null = null;
  modalOpen: boolean = false;
  deleteModalOpen: boolean = false;
  deleteId: number | null = null;

  // Paginación
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalPages: number = 1;
  itemsPerPageOptions: number[] = [5,10, 20, 50, 100];

  // Ordenamiento
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  constructor(private clienteService: ClienteService, private fb: FormBuilder) {
    this.form = this.fb.group({
      ci: ['', Validators.required],
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required],
      direccion: ['']
    });
  }

  ngOnInit() {
    this.loadClientes();
  }

  loadClientes() {
    this.clienteService.getClientes().subscribe(data => {
      this.clientes = data;
      this.filterClientes();
    });
  }

  filterClientes() {
    const term = this.searchTerm.toLowerCase();
    this.clientesFiltrados = this.clientes.filter(c =>
      c.ci.toLowerCase().includes(term) ||
      c.nombre.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term)
    );
    this.sortClientes();
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.clientesFiltrados.length / this.itemsPerPage);
  }

  sortClientes(column?: string) {
    if (column) {
      if (this.sortColumn === column) {
        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortColumn = column;
        this.sortDirection = 'asc';
      }
    }
    if (this.sortColumn) {
      this.clientesFiltrados.sort((a, b) => {
        const aVal = (a as any)[this.sortColumn];
        const bVal = (b as any)[this.sortColumn];
        if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }
  }

  get paginatedClientes() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.clientesFiltrados.slice(start, end);
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
  }

  changeItemsPerPage(count: number) {
    this.itemsPerPage = count;
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.clientesFiltrados.length / this.itemsPerPage);
  }

  // Modal Crear/Editar
  openModal() {
    this.modalOpen = true;
    this.editMode = false;
    this.editId = null;
    this.form.reset();
  }

  closeModal() {
    this.modalOpen = false;
    this.form.reset();
  }

  submit() {
    if (this.editMode && this.editId !== null) {
      this.clienteService.updateCliente(this.editId, this.form.value).subscribe(() => {
        this.loadClientes();
        this.closeModal();
      });
    } else {
      this.clienteService.createCliente(this.form.value).subscribe(() => {
        this.loadClientes();
        this.closeModal();
      });
    }
  }

  edit(cliente: Cliente) {
    this.editMode = true;
    this.editId = cliente.id!;
    this.form.setValue({
      ci: cliente.ci,
      nombre: cliente.nombre,
      email: cliente.email,
      telefono: cliente.telefono,
      direccion: cliente.direccion || ''
    });
    this.modalOpen = true;
  }

  // Modal eliminar
  confirmDelete(id: number) {
    this.deleteId = id;
    this.deleteModalOpen = true;
  }

  cancelDelete() {
    this.deleteId = null;
    this.deleteModalOpen = false;
  }

  deleteConfirmed() {
    if (this.deleteId !== null) {
      this.clienteService.deleteCliente(this.deleteId).subscribe(() => {
        this.loadClientes();
        this.deleteId = null;
        this.deleteModalOpen = false;
      });
    }
  }
}
