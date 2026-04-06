import { Component } from '@angular/core';

import { diferenciais } from '../../dados/conteudo-inicial';

@Component({
  selector: 'app-secao-diferenciais',
  imports: [],
  templateUrl: './secao-diferenciais.html',
})
export class SecaoDiferenciais {
  readonly diferenciais = diferenciais;
}
