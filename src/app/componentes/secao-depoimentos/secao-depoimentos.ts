import { Component } from '@angular/core';

import { depoimentosPlaceholder } from '../../dados/conteudo-inicial';

@Component({
  selector: 'app-secao-depoimentos',
  imports: [],
  templateUrl: './secao-depoimentos.html',
})
export class SecaoDepoimentos {
  readonly lista = depoimentosPlaceholder;
}
