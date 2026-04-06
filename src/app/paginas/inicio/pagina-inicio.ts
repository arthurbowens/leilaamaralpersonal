import { Component } from '@angular/core';

import { CabecalhoSite } from '../../componentes/cabecalho-site/cabecalho-site';
import { RodapeSite } from '../../componentes/rodape-site/rodape-site';
import { SecaoContato } from '../../componentes/secao-contato/secao-contato';
import { SecaoDepoimentos } from '../../componentes/secao-depoimentos/secao-depoimentos';
import { SecaoDiferenciais } from '../../componentes/secao-diferenciais/secao-diferenciais';
import { SecaoGaleria } from '../../componentes/secao-galeria/secao-galeria';
import { SecaoHero } from '../../componentes/secao-hero/secao-hero';
import { SecaoServicos } from '../../componentes/secao-servicos/secao-servicos';
import { SecaoSobre } from '../../componentes/secao-sobre/secao-sobre';

@Component({
  selector: 'app-pagina-inicio',
  imports: [
    CabecalhoSite,
    RodapeSite,
    SecaoHero,
    SecaoSobre,
    SecaoServicos,
    SecaoDiferenciais,
    SecaoDepoimentos,
    SecaoGaleria,
    SecaoContato,
  ],
  templateUrl: './pagina-inicio.html',
})
export class PaginaInicio {}
