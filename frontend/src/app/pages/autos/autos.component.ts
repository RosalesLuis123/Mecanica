import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { AutoService, Auto } from 'src/app/services/auto.service';
import { ClienteService, Cliente } from 'src/app/services/cliente.service';

@Component({
  selector: 'app-autos',
  templateUrl: './autos.component.html',
  styleUrls: ['./autos.component.css']
})
export class AutosComponent implements OnInit {
  autos: Auto[] = [];
  autosFiltrados: Auto[] = [];
  clientes: Cliente[] = [];
  clientesFiltrados: Cliente[] = [];

  form!: FormGroup;
  modalOpen = false;
  editMode = false;
  editId: number | null = null;
  searchTerm = '';
  clienteSearchTerm = '';

  constructor(
    private fb: FormBuilder,
    private autoService: AutoService,
    private clienteService: ClienteService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      placa: ['', Validators.required],
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      tipo_auto: [''],
      indicativo: [''],
      cliente: new FormControl<Cliente | null>(null, Validators.required)
    });

    this.loadAutos();
    this.loadClientes();
  }

  loadAutos(): void {
  this.autoService.getAutos().subscribe({
    next: (data) => {
      console.log('Loaded autos:', data);
      this.autos = data.map(auto => ({
        ...auto,
        cliente: this.clientes.find(c => c.id === auto.clienteId) || null
      }));
      this.autosFiltrados = this.autos;
    },
    error: (err) => console.error('Error al cargar autos:', err)
  });
}


  loadClientes(): void {
    this.clienteService.getClientes().subscribe({
      next: (data) => {
        console.log('Loaded clientes:', data);
        this.clientes = data;
        this.clientesFiltrados = data;
      },
      error: (err) => console.error('Error al cargar clientes:', err)
    });
  }

  openModal(auto?: Auto): void {
    this.modalOpen = true;
    this.clienteSearchTerm = '';
    this.clientesFiltrados = this.clientes;

    if (auto) {
      this.editMode = true;
      this.editId = auto.id!;
      this.form.patchValue({
        placa: auto.placa,
        marca: auto.marca,
        modelo: auto.modelo,
        tipo_auto: auto.tipo_auto,
        indicativo: auto.indicativo,
        cliente: auto.cliente || null
      });
      console.log('Editing auto:', auto);
    } else {
      this.editMode = false;
      this.editId = null;
      this.form.reset();
      console.log('Creating new auto');
    }
  }

  closeModal(): void {
    this.modalOpen = false;
    this.form.reset();
    this.clienteSearchTerm = '';
    this.clientesFiltrados = this.clientes;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      console.warn('Form is invalid:', this.form.errors);
      console.warn('Form values:', this.form.value);
      return;
    }

   const autoData: any = {
  placa: this.form.value.placa,
  marca: this.form.value.marca,
  modelo: this.form.value.modelo,
  tipo_auto: this.form.value.tipo_auto,
  indicativo: this.form.value.indicativo,
  clienteId: this.form.value.cliente?.id ?? null // ✅ este nombre exacto
};


    console.log('Submitting autoData:', JSON.stringify(autoData));

    if (this.editMode && this.editId) {
      this.autoService.updateAuto(this.editId, autoData).subscribe({
        next: (response) => {
          console.log('Auto updated successfully:', response);
          this.loadAutos();
          this.closeModal();
        },
        error: (err) => {
          console.error('Error al actualizar auto:', err);
          console.error('Error details:', JSON.stringify(err));
        }
      });
    } else {
      this.autoService.createAuto(autoData).subscribe({
        next: (response) => {
          console.log('Auto created successfully:', response);
          this.loadAutos();
          this.closeModal();
        },
        error: (err) => {
          console.error('Error al crear auto:', err);
          console.error('Error details:', JSON.stringify(err));
        }
      });
    }
  }

  confirmDelete(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este auto?')) {
      this.autoService.deleteAuto(id).subscribe({
        next: () => {
          console.log('Auto deleted:', id);
          this.loadAutos();
        },
        error: (err) => console.error('Error al eliminar auto:', err)
      });
    }
  }

  filterAutos(): void {
    const term = this.searchTerm.toLowerCase();
    this.autosFiltrados = this.autos.filter(a =>
      a.placa.toLowerCase().includes(term) ||
      a.marca.toLowerCase().includes(term) ||
      a.modelo.toLowerCase().includes(term)
    );
  }

  filterClientes(): void {
    const term = this.clienteSearchTerm.toLowerCase();
    this.clientesFiltrados = this.clientes.filter(c =>
      c.nombre.toLowerCase().includes(term) ||
      c.ci.toLowerCase().includes(term)
    );
  }

  getClienteNombre(cliente: Cliente | null): string {
    return cliente ? `${cliente.nombre} (${cliente.ci})` : 'Sin cliente';
  }
}