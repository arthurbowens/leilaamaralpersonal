import { Component } from '@angular/core';

import { galeria } from '../../dados/conteudo-inicial';

@Component({
  selector: 'app-secao-galeria',
  imports: [],
  templateUrl: './secao-galeria.html',
})
export class SecaoGaleria {
  readonly galeria = galeria;

  protected readonly slots = Array.from({ length: galeria.slots }, (_, i) => i + 1);
}
