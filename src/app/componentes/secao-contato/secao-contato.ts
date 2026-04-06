import { Component } from '@angular/core';

import { contato } from '../../dados/conteudo-inicial';
import { linksExternos } from '../../dados/links-externos';

@Component({
  selector: 'app-secao-contato',
  imports: [],
  templateUrl: './secao-contato.html',
})
export class SecaoContato {
  readonly contato = contato;
  readonly links = linksExternos;
}
