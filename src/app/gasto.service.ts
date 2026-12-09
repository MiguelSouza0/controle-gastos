import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../environments/environment';
import { Gasto } from './gasto';

// 4
@Injectable({ providedIn: 'root' })
export class GastoService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/gastos`;

  // 1
  readonly gastos = signal<Gasto[]>([]);

  // 7
  carregar() {
    this.http.get<Gasto[]>(this.url).subscribe((gastos) => this.gastos.set(gastos));
  }

  buscar(id: string) {
    return this.http.get<Gasto>(`${this.url}/${id}`);
  }

  adicionar(gasto: Omit<Gasto, 'id'>) {
    return this.http.post<Gasto>(this.url, gasto);
  }

  atualizar(id: string, gasto: Omit<Gasto, 'id'>) {
    return this.http.put<Gasto>(`${this.url}/${id}`, gasto);
  }

  remover(id: number) {
    this.http
      .delete(`${this.url}/${id}`)
      .subscribe(() => this.gastos.update((lista) => lista.filter((g) => g.id !== id)));
  }
}
