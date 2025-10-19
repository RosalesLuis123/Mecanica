import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Servicio, ServicioService } from 'src/app/services/servicio.service';
import { CategoriaServicio, CategoriaServicioService } from 'src/app/services/categoria-servicio.service';

@Component({
  selector: 'app-servicios',
  templateUrl: './servicios.component.html',
  styleUrls: ['./servicios.component.css']
})
export class ServiciosComponent implements OnInit {
  servicios: Servicio[] = [];
  serviciosFiltrados: Servicio[] = [];
  categorias: CategoriaServicio[] = []; // Store categories
  searchTerm: string = '';
  form: FormGroup;
  editMode: boolean = false;
  editId: number | null = null;
  modalOpen: boolean = false;
  deleteModalOpen: boolean = false;
  deleteId: number | null = null;

  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalPages: number = 1;
  itemsPerPageOptions: number[] = [5, 10, 20, 50, 100];

  // Sorting
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  constructor(
    private servicioService: ServicioService,
    private categoriaServicioService: CategoriaServicioService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      categoria_id: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadServicios();
    this.loadCategorias();
  }

  loadServicios() {
    this.servicioService.getServicios().subscribe(data => {
      this.servicios = data;
      this.filterServicios();
    });
  }

  loadCategorias() {
    this.categoriaServicioService.getCategorias().subscribe(data => {
      this.categorias = data;
    });
  }

  getCategoriaNombre(categoriaId?: number): string {
    if (!categoriaId) return 'Sin categoría';
    const categoria = this.categorias.find(c => c.id === categoriaId);
    return categoria ? categoria.nombre : 'Sin categoría';
  }

  filterServicios() {
    const term = this.searchTerm.toLowerCase();
    this.serviciosFiltrados = this.servicios.filter(c =>
      c.nombre.toLowerCase().includes(term) ||
      c.descripcion.toLowerCase().includes(term) ||
      this.getCategoriaNombre(c.categoria_id).toLowerCase().includes(term) // Buscar por nombre de categoría
    );
    this.sortServicios();
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.serviciosFiltrados.length / this.itemsPerPage);
  }

  sortServicios(column?: string) {
    if (column) {
      if (this.sortColumn === column) {
        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortColumn = column;
        this.sortDirection = 'asc';
      }
    }
    if (this.sortColumn) {
      this.serviciosFiltrados.sort((a, b) => {
        let aVal: any, bVal: any;
        if (this.sortColumn === 'categoria') {
          aVal = this.getCategoriaNombre(a.categoria_id).toLowerCase();
          bVal = this.getCategoriaNombre(b.categoria_id).toLowerCase();
        } else {
          aVal = (a as any)[this.sortColumn];
          bVal = (b as any)[this.sortColumn];
        }
        if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }
  }

  get paginatedServicios() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.serviciosFiltrados.slice(start, end);
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
  }

  changeItemsPerPage(count: number) {
    this.itemsPerPage = count;
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.serviciosFiltrados.length / this.itemsPerPage);
  }

  // Modal Create/Edit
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
    if (this.form.valid) {
      const servicioData = { ...this.form.value, categoria_id: Number(this.form.value.categoria_id) };
      console.log('Datos enviados al backend:', servicioData);
      if (this.editMode && this.editId !== null) {
        this.servicioService.updateServicio(this.editId, servicioData).subscribe({
          next: () => {
            this.loadServicios();
            this.closeModal();
          },
          error: (error) => {
            console.error('Error al actualizar servicio:', error);
          }
        });
      } else {
        this.servicioService.createServicio(servicioData).subscribe({
          next: () => {
            this.loadServicios();
            this.closeModal();
          },
          error: (error) => {
            console.error('Error al crear servicio:', error);
          }
        });
      }
    } else {
      console.log('Formulario inválido:', this.form.value);
    }
  }

  edit(servicio: Servicio) {
    this.editMode = true;
    this.editId = servicio.id!;
    this.form.setValue({
      nombre: servicio.nombre,
      descripcion: servicio.descripcion,
      categoria_id: servicio.categoria_id || ''
    });
    this.modalOpen = true;
  }

  // Modal Delete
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
      this.servicioService.deleteServicio(this.deleteId).subscribe(() => {
        this.loadServicios();
        this.deleteId = null;
        this.deleteModalOpen = false;
      });
    }
  }
}