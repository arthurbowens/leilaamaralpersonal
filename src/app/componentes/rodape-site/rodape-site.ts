import { Component } from '@angular/core';

import { marca } from '../../dados/conteudo-inicial';
import { linksExternos } from '../../dados/links-externos';

@Component({
  selector: 'app-rodape-site',
  imports: [],
  templateUrl: './rodape-site.html',
})
export class RodapeSite {
  readonly marca = marca;
  readonly links = linksExternos;

  readonly ano = new Date().getFullYear();
}
