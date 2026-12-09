import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { GastoService } from '../gasto.service';
import { GastoCard } from '../gasto-card/gasto-card';
import { CATEGORIAS } from '../gasto';

// 2
@Component({
  selector: 'app-lista',
  imports: [GastoCard, CurrencyPipe],
  templateUrl: './lista.html',
})
export class Lista implements OnInit {
  protected readonly service = inject(GastoService);
  protected readonly categorias = CATEGORIAS;
  // 1
  protected readonly filtro = signal('');

  protected readonly filtrados = computed(() =>
    this.service.gastos().filter((g) => !this.filtro() || g.categoria === this.filtro()),
  );

  protected readonly total = computed(() =>
    this.filtrados().reduce((soma, g) => soma + g.valor, 0),
  );

  ngOnInit() {
    this.service.carregar();
  }
}
