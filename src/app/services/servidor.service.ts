import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Servidor, ServidorRequest } from '../models/servidor.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ServidorService {
  private http = inject(HttpClient);
  private readonly API_URL = `${environment.apiUrl}servidores`;

  listar(): Observable<Servidor[]> {
    return this.http.get<Servidor[]>(this.API_URL);
  }

  buscarPorId(id: number): Observable<Servidor> {
    return this.http.get<Servidor>(`${this.API_URL}/${id}`);
  }

  criar(servidor: ServidorRequest): Observable<Servidor> {
    return this.http.post<Servidor>(this.API_URL, servidor);
  }

  atualizar(id: number, servidor: ServidorRequest): Observable<Servidor> {
    return this.http.put<Servidor>(`${this.API_URL}/${id}`, servidor);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  listarAtivos(): Observable<Servidor[]> {
    return this.http.get<Servidor[]>(`${this.API_URL}/ativos`);
  }

  listarPorSecretaria(secretariaId: number): Observable<Servidor[]> {
    return this.http.get<Servidor[]>(`${this.API_URL}/secretaria/${secretariaId}`);
  }

  buscarPorNome(nome: string): Observable<Servidor[]> {
    return this.http.get<Servidor[]>(`${this.API_URL}/buscar?nome=${encodeURIComponent(nome)}`);
  }

  buscarPorEmail(email: string): Observable<Servidor[]> {
    return this.http.get<Servidor[]>(`${this.API_URL}/buscar?email=${encodeURIComponent(email)}`);
  }

  alterarStatus(id: number, ativo: boolean): Observable<Servidor> {
    return this.http.patch<Servidor>(`${this.API_URL}/${id}/status`, { ativo });
  }
}
