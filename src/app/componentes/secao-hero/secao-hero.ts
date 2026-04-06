import { Component } from '@angular/core';

import { hero, marca, midia } from '../../dados/conteudo-inicial';
import { linksExternos } from '../../dados/links-externos';

@Component({
  selector: 'app-secao-hero',
  imports: [],
  templateUrl: './secao-hero.html',
})
export class SecaoHero {
  readonly marca = marca;
  readonly hero = hero;
  readonly midia = midia;
  readonly whatsapp = linksExternos.whatsapp;
}
