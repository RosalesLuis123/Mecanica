import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CategoriaServicio {
  id?: number;
  nombre: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class CategoriaServicioService {
  private apiUrl = 'http://localhost:8080/api/categoria-servicio'; // Adjust to your backend endpoint

  constructor(private http: HttpClient) { }

  getCategorias(): Observable<CategoriaServicio[]> {
    return this.http.get<CategoriaServicio[]>(this.apiUrl);
  }
  getCategoria(id: number): Observable<CategoriaServicio> {
      return this.http.get<CategoriaServicio>(`${this.apiUrl}/${id}`);
    }
  
    createCategoria(categoriaServicio: CategoriaServicio): Observable<CategoriaServicio> {
      return this.http.post<CategoriaServicio>(this.apiUrl, categoriaServicio);
    }
  
    updateCategoria(id: number, categoriaServicio: CategoriaServicio): Observable<CategoriaServicio> {
      return this.http.put<CategoriaServicio>(`${this.apiUrl}/${id}`, categoriaServicio);
    }
  
    deleteCategoria(id: number): Observable<void> {
      return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
  }