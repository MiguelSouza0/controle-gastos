import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Gasto } from '../gasto';

// 2
@Component({
  selector: 'app-gasto-card',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './gasto-card.html',
})
export class GastoCard {
  readonly gasto = input.required<Gasto>();
  readonly remover = output<number>();

  excluir() {
    if (confirm(`Excluir "${this.gasto().descricao}"?`)) {
      this.remover.emit(this.gasto().id);
    }
  }
}
