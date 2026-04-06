/** Textos e dados editáveis do site — substitua quando tiver fotos e depoimentos reais. */

export const marca = {
  nome: 'Leila Amaral',
  slogan: 'Consultoria online e presencial para o seu objetivo.',
  descricaoSeo:
    'Leila Amaral — consultoria em treino e acompanhamento, online ou presencial. Planos personalizados e acompanhamento próximo.',
} as const;

/** Arquivos em `public/` — URL absoluta a partir da raiz do site. */
export const midia = {
  fotoHero: '/imagens/foto1.jpeg',
  altFotoHero: 'Leila Amaral — consultoria em treino online e presencial',
  fotoSobre: '/imagens/foto2.jpeg',
  altFotoSobre: 'Leila Amaral — estilo de vida e bem-estar',
} as const;

export const hero = {
  titulo: 'Treino com propósito. Resultados com método.',
  subtitulo:
    'Consultoria personalizada online ou presencial, com planos feitos para a sua rotina, nível e objetivos.',
  ctaPrimario: 'Falar no WhatsApp',
  ctaSecundario: 'Conhecer o trabalho',
} as const;

export const sobre = {
  titulo: 'Sobre a Leila',
  paragrafos: [
    'Sou personal trainer focada em acompanhar de perto cada etapa da sua evolução — com clareza, consistência e segurança nos treinos.',
    'Atuo com consultoria online e presencial, para que você possa treinar onde fizer mais sentido para a sua vida, sem abrir mão do acompanhamento profissional.',
    'Aqui você pode acrescentar trajetória, formação e o que mais quiser destacar para quem visita o site.',
  ],
} as const;

export const servicos = {
  titulo: 'Como posso te ajudar',
  itens: [
    {
      titulo: 'Consultoria online',
      descricao:
        'Planejamento de treinos, orientação técnica e acompanhamento à distância, com ajustes conforme a sua evolução.',
      icone: 'monitor',
    },
    {
      titulo: 'Consultoria presencial',
      descricao:
        'Sessões presenciais com correção postural, progressão de cargas e foco total na execução segura dos movimentos.',
      icone: 'map-pin',
    },
    {
      titulo: 'Acompanhamento contínuo',
      descricao:
        'Suporte para manter constância, tirar dúvidas e adaptar o plano quando a rotina ou o objetivo mudarem.',
      icone: 'heart-pulse',
    },
  ],
} as const;

export const diferenciais = {
  titulo: 'Por que escolher este acompanhamento',
  itens: [
    {
      titulo: 'Plano individualizado',
      texto: 'Treinos desenhados para o seu perfil, disponibilidade e meta — sem receita genérica.',
    },
    {
      titulo: 'Online ou presencial',
      texto: 'Flexibilidade para treinar em casa, na academia ou com sessões ao vivo comigo.',
    },
    {
      titulo: 'Evolução acompanhada',
      texto: 'Ajustes periódicos para você seguir progredindo com segurança e motivação.',
    },
  ],
} as const;

export interface Depoimento {
  id: string;
  nome: string;
  texto: string;
  destaque?: string;
}

/** Substituir por depoimentos reais quando disponíveis. */
export const depoimentosPlaceholder: Depoimento[] = [
  {
    id: '1',
    nome: 'Cliente — nome em breve',
    destaque: 'Resultado com consistência',
    texto:
      'Espaço reservado para o primeiro depoimento. Quando você enviar o texto, substituímos este bloco.',
  },
  {
    id: '2',
    nome: 'Cliente — nome em breve',
    destaque: 'Acompanhamento próximo',
    texto:
      'Segundo depoimento em construção. A estrutura de cards já está pronta para receber histórias reais.',
  },
  {
    id: '3',
    nome: 'Cliente — nome em breve',
    destaque: 'Treino na medida',
    texto:
      'Terceiro depoimento placeholder. Pode incluir tempo de acompanhamento e objetivo alcançado.',
  },
];

export const galeria = {
  titulo: 'Galeria',
  subtitulo: 'Em breve, fotos do trabalho e dos resultados. Envie as imagens para atualizarmos esta área.',
  /** Número de slots na grade (fotos a adicionar). */
  slots: 6,
} as const;

export const contato = {
  titulo: 'Vamos conversar?',
  subtitulo:
    'Envie uma mensagem com o seu objetivo e a cidade (se for presencial). Resposta em horário comercial.',
  botaoWhatsapp: 'Chamar no WhatsApp',
  rotuloEmail: 'E-mail',
  rotuloInstagram: 'Instagram',
  avisoPrivacidade:
    'Ao continuar, você será direcionado ao WhatsApp ou ao app do Instagram. Nenhum dado é armazenado neste site.',
} as const;
