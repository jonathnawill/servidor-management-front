import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Secretaria, SecretariaRequest } from '../models/secretaria.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SecretariaService {
  private http = inject(HttpClient);
  private readonly API_URL = `${environment.apiUrl}secretarias`;

  listar(): Observable<Secretaria[]> {
    return this.http.get<Secretaria[]>(this.API_URL);
  }

  buscarPorId(id: number): Observable<Secretaria> {
    return this.http.get<Secretaria>(`${this.API_URL}/${id}`);
  }

  criar(secretaria: SecretariaRequest): Observable<Secretaria> {
    return this.http.post<Secretaria>(this.API_URL, secretaria);
  }

  atualizar(id: number, secretaria: SecretariaRequest): Observable<Secretaria> {
    return this.http.put<Secretaria>(`${this.API_URL}/${id}`, secretaria);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  listarAtivas(): Observable<Secretaria[]> {
    return this.http.get<Secretaria[]>(`${this.API_URL}/ativas`);
  }

  buscarPorNome(nome: string): Observable<Secretaria[]> {
    return this.http.get<Secretaria[]>(`${this.API_URL}/buscar?nome=${encodeURIComponent(nome)}`);
  }
}
