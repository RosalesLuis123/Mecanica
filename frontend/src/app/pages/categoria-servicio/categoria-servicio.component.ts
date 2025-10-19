import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CategoriaServicio, CategoriaServicioService } from 'src/app/services/categoria-servicio.service';

@Component({
  selector: 'app-categoria-servicio',
  templateUrl: './categoria-servicio.component.html',
  styleUrls: ['./categoria-servicio.component.css']
})
export class CategoriaServicioComponent implements OnInit {
  categorias: CategoriaServicio[] = [];
  categoriasFiltradas: CategoriaServicio[] = [];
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
    private categoriaServicioService: CategoriaServicioService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadCategorias();
  }

  loadCategorias() {
    this.categoriaServicioService.getCategorias().subscribe({
      next: (data) => {
        console.log('Categorías cargadas:', data); // Log para depurar
        this.categorias = data;
        this.filterCategorias();
      },
      error: (error) => {
        console.error('Error al cargar categorías:', error);
      }
    });
  }

  filterCategorias() {
    const term = this.searchTerm.toLowerCase();
    this.categoriasFiltradas = this.categorias.filter(c =>
      c.nombre.toLowerCase().includes(term) ||
      c.descripcion.toLowerCase().includes(term)
    );
    this.sortCategorias();
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.categoriasFiltradas.length / this.itemsPerPage);
  }

  sortCategorias(column?: string) {
    if (column) {
      if (this.sortColumn === column) {
        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortColumn = column;
        this.sortDirection = 'asc';
      }
    }
    if (this.sortColumn) {
      this.categoriasFiltradas.sort((a, b) => {
        const aVal = (a as any)[this.sortColumn];
        const bVal = (b as any)[this.sortColumn];
        if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }
  }

  get paginatedCategorias() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.categoriasFiltradas.slice(start, end);
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
  }

  changeItemsPerPage(count: number) {
    this.itemsPerPage = count;
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.categoriasFiltradas.length / this.itemsPerPage);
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
      const categoriaData = { ...this.form.value };
      console.log('Datos enviados al backend:', categoriaData); // Log para depurar
      if (this.editMode && this.editId !== null) {
        this.categoriaServicioService.updateCategoria(this.editId, categoriaData).subscribe({
          next: () => {
            this.loadCategorias();
            this.closeModal();
          },
          error: (error) => {
            console.error('Error al actualizar categoría:', error);
          }
        });
      } else {
        this.categoriaServicioService.createCategoria(categoriaData).subscribe({
          next: () => {
            this.loadCategorias();
            this.closeModal();
          },
          error: (error) => {
            console.error('Error al crear categoría:', error);
          }
        });
      }
    } else {
      console.log('Formulario inválido:', this.form.value);
    }
  }

  edit(categoria: CategoriaServicio) {
    this.editMode = true;
    this.editId = categoria.id!;
    this.form.setValue({
      nombre: categoria.nombre,
      descripcion: categoria.descripcion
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
      this.categoriaServicioService.deleteCategoria(this.deleteId).subscribe({
        next: () => {
          this.loadCategorias();
          this.deleteId = null;
          this.deleteModalOpen = false;
        },
        error: (error) => {
          console.error('Error al eliminar categoría:', error);
        }
      });
    }
  }
}