import { Component, inject, input, OnInit } from '@angular/core';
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

  // 6
  protected readonly form = inject(FormBuilder).nonNullable.group({
    descricao: ['', Validators.required],
    valor: [0, [Validators.required, Validators.min(0.01)]],
    categoria: ['', Validators.required],
    data: [new Date().toISOString().slice(0, 10), Validators.required],
  });

  ngOnInit() {
    const id = this.id();
    if (id) {
      this.service.buscar(id).subscribe((gasto) => this.form.patchValue(gasto));
    }
  }

  salvar() {
    const id = this.id();
    const gasto = this.form.getRawValue();
    const requisicao = id ? this.service.atualizar(id, gasto) : this.service.adicionar(gasto);
    requisicao.subscribe(() => this.router.navigate(['/']));
  }
}
