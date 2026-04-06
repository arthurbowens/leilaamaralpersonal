import { Component } from '@angular/core';

import { servicos } from '../../dados/conteudo-inicial';

@Component({
  selector: 'app-secao-servicos',
  imports: [],
  templateUrl: './secao-servicos.html',
})
export class SecaoServicos {
  readonly servicos = servicos;

  icone(tipo: string): string {
    switch (tipo) {
      case 'monitor':
        return 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z';
      case 'map-pin':
        return 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z';
      case 'heart-pulse':
        return 'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z';
      default:
        return 'M13 10V3L4 14h7v7l9-11h-7z';
    }
  }
}
