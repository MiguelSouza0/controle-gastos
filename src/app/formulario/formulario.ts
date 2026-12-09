import { formatDate } from '@angular/common';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GastoService } from '../gasto.service';
import { CATEGORIAS } from '../gasto';

// 2
@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './formulario.html',
})
export class Formulario implements OnInit {
  private readonly service = inject(GastoService);
  private readonly router = inject(Router);

  readonly id = input<string>();

  protected readonly categorias = CATEGORIAS;
  protected readonly salvando = signal(false);
  protected readonly erro = signal('');

  // 6
  protected readonly form = inject(FormBuilder).nonNullable.group({
    descricao: ['', Validators.required],
    valor: [0, [Validators.required, Validators.min(0.01)]],
    categoria: ['', Validators.required],
    // data de hoje no fuso local (toISOString usa UTC e depois das 21h já dá o dia seguinte)
    data: [formatDate(new Date(), 'yyyy-MM-dd', 'en-US'), Validators.required],
  });

  ngOnInit() {
    const id = this.id();
    if (id) {
      this.service.buscar(id).subscribe({
        next: (gasto) => this.form.patchValue(gasto),
        error: () => this.erro.set('Não foi possível carregar o gasto.'),
      });
    }
  }

  salvar() {
    const id = this.id();
    const gasto = this.form.getRawValue();
    const requisicao = id ? this.service.atualizar(id, gasto) : this.service.adicionar(gasto);
    this.salvando.set(true); // desativa o botão: dois cliques não criam dois gastos
    requisicao.subscribe({
      next: () => this.router.navigate(['/']),
      error: () => {
        this.salvando.set(false);
        this.erro.set('Não foi possível salvar. Tente de novo.');
      },
    });
  }
}
