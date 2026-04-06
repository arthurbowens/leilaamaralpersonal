import { Component } from '@angular/core';

import { marca } from '../../dados/conteudo-inicial';

@Component({
  selector: 'app-cabecalho-site',
  imports: [],
  templateUrl: './cabecalho-site.html',
})
export class CabecalhoSite {
  readonly marca = marca;

  protected menuAberto = false;

  alternarMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  fecharMenu(): void {
    this.menuAberto = false;
  }
}
