import { Component } from '@angular/core';

import { midia, sobre } from '../../dados/conteudo-inicial';

@Component({
  selector: 'app-secao-sobre',
  imports: [],
  templateUrl: './secao-sobre.html',
})
export class SecaoSobre {
  readonly sobre = sobre;
  readonly midia = midia;
}
