export interface NavLink {
  label: string;
  href: string;
}

export interface ServicePillar {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  tags: string[];
  metric: string;
  metricLabel: string;
  href: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface ConceptualDemo {
  id: string;
  number: string;
  title: string;
  niche: string;
  neighborhood: string;
  category: 'sites' | 'trafego';
  categoryLabel: string;
  summary: string;
  metric: string;
  metricLabel: string;
  accent: string;
  accentSoft: string;
  domain: string;
  mockHeadline: string;
  mockSub: string;
  mockCta: string;
  mockNav: string[];
  mockStats: { label: string; value: string }[];
  tags: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export const siteConfig = {
  name: 'Agência SCLM',
  shortName: 'SCLM',
  legalName: 'Agência SCLM Digital',
  locale: 'pt-BR',
  city: 'São Paulo, SP · Atendimento em todo o Brasil e exterior',
  regionLabel: 'ATENDIMENTO PARA TODO O BRASIL E EXTERIOR',
  siteUrl: 'https://agenciasclm.com.br',
  email: 'contato@agenciasclm.com.br',
  description:
    'Criação de sites modernos e rápidos no celular e gestão de anúncios no Google e Instagram para pequenas e médias empresas atraírem mais clientes.',
  features: {
    enableWhatsApp: true,
    whatsAppNumber: '+55 11 96623-6367',
    whatsAppMessage: 'Olá! Gostaria de solicitar um diagnóstico gratuito para minha empresa.',
  },
  navLinks: [
    { label: 'Início', href: '/' },
    { label: 'Criação de Sites', href: '/criacao-de-sites' },
    { label: 'Anúncios Pagos', href: '/trafego-pago' },
    { label: 'Projetos', href: '/projetos' },
    { label: 'Contato', href: '/contato' },
  ] satisfies NavLink[],
  services: [
    {
      number: '01',
      slug: 'criacao-de-sites',
      title: 'Criação de Sites & Páginas de Venda',
      shortTitle: 'Sites & Páginas de Venda',
      tagline: 'Presença digital sob medida',
      description:
        'Sites modernos que abrem rápido em qualquer celular, passam confiança imediata e são preparados para sua empresa aparecer melhor quando o cliente busca no Google.',
      tags: ['Rápido no Celular', 'Aparece no Google', 'Design Sob Medida'],
      metric: '100%',
      metricLabel: 'Feito sob medida para sua marca',
      href: '/criacao-de-sites',
      ctaLabel: 'Ver como funciona',
    },
    {
      number: '02',
      slug: 'trafego-pago',
      title: 'Anúncios no Google & Redes Sociais',
      shortTitle: 'Anúncios Pagos',
      tagline: 'Clientes todos os dias',
      description:
        'Campanhas diretas no Google, Instagram e Facebook para colocar o seu negócio na frente de quem já está procurando o que você oferece, na sua região, em todo o Brasil ou no exterior.',
      tags: ['Google Ads', 'Instagram & Facebook', 'Foco em Contatos'],
      metric: '+Leads',
      metricLabel: 'Foco real em pedidos de orçamento',
      href: '/trafego-pago',
      ctaLabel: 'Ver como funciona',
    },
    {
      number: '03',
      slug: 'pack-combinado',
      title: 'Pacote Completo: Site + Anúncios',
      shortTitle: 'Pacote Site + Anúncios',
      tagline: 'Estrutura pronta para vender',
      description:
        'A opção mais prática para quem quer resultado rápido: criamos sua página focada em conversão e já conectamos diretamente às campanhas de anúncios. Tudo em um só lugar.',
      tags: ['Site + Anúncios Integrados', 'Tudo em um Só Lugar', 'Acompanhamento Próximo'],
      metric: '15d',
      metricLabel: 'Prazo médio para ir ao ar',
      href: '/contato?servico=pack-combinado',
      ctaLabel: 'Pedir proposta',
      featured: true,
    },
  ] satisfies ServicePillar[],
  demos: [
    {
      id: 'clinica-vila-mariana',
      number: '01',
      title: 'Clínica Odonto Vila Mariana',
      niche: 'Saúde & Estética',
      neighborhood: 'Exemplo · Saúde',
      category: 'sites',
      categoryLabel: 'Site + Agendamento',
      summary:
        'Estudo visual pensado para clínicas e consultórios que precisam transmitir calma, credibilidade e facilitar o agendamento pelo celular.',
      metric: 'Agilidade',
      metricLabel: 'Abre rápido em qualquer celular',
      accent: '#0E7C66',
      accentSoft: '#E3F3EE',
      domain: 'odontovilamariana.demo.br',
      mockHeadline: 'Sorrisos planejados com precisão e calma.',
      mockSub: 'Atendimento humanizado e agendamento simples pelo celular.',
      mockCta: 'Agendar avaliação',
      mockNav: ['Tratamentos', 'Equipe', 'Estrutura'],
      mockStats: [
        { label: 'Pacientes/mês', value: '+140' },
        { label: 'Avaliação Google', value: '4.9 ★' },
      ],
      tags: ['Página de Conversão', 'Celular Primeiro', 'Agendamento'],
    },
    {
      id: 'bistro-jardins',
      number: '02',
      title: 'Bistrô & Café Jardins',
      niche: 'Gastronomia',
      neighborhood: 'Exemplo · Gastronomia',
      category: 'trafego',
      categoryLabel: 'Site + Anúncios Locais',
      summary:
        'Conceito visual para restaurantes e cafés autorais com cardápio leve no celular e anúncios para atrair reservas nos horários certos.',
      metric: '+Reservas',
      metricLabel: 'Anúncios para público da região',
      accent: '#D95D39',
      accentSoft: '#FBECE7',
      domain: 'bistrojardins.demo.br',
      mockHeadline: 'Torra fresca e cozinha afetiva todos os dias.',
      mockSub: 'Brunch diário e jantar autoral com reserva rápida online.',
      mockCta: 'Reservar mesa',
      mockNav: ['Cardápio', 'Brunch', 'Reservas'],
      mockStats: [
        { label: 'Reservas/sem', value: '86' },
        { label: 'Destaque local', value: 'Top 3' },
      ],
      tags: ['Instagram Ads', 'Cardápio Digital', 'Reservas'],
    },
    {
      id: 'consultoria-paulista',
      number: '03',
      title: 'Consultoria Contábil Paulista',
      niche: 'Serviços & Empresas',
      neighborhood: 'Exemplo · Serviços',
      category: 'sites',
      categoryLabel: 'Site + Google Ads',
      summary:
        'Estrutura institucional moderna para escritórios e prestadores de serviço, fugindo do visual engessado e unindo confiança com captação no Google.',
      metric: 'Confiança',
      metricLabel: 'Visual moderno que valoriza a marca',
      accent: '#55682D',
      accentSoft: '#ECF0DF',
      domain: 'paulistacontabil.demo.br',
      mockHeadline: 'Contabilidade estratégica para empresas em expansão.',
      mockSub: 'Atendimento consultivo para empresas de serviços em todo o Brasil.',
      mockCta: 'Falar com especialista',
      mockNav: ['Soluções', 'Migração', 'Contato'],
      mockStats: [
        { label: 'Clientes ativos', value: '210+' },
        { label: 'Atendimento', value: 'Online' },
      ],
      tags: ['Google Ads', 'Institucional', 'Serviços'],
    },
  ] satisfies ConceptualDemo[],
  processSteps: [
    {
      number: '01',
      title: 'Diagnóstico',
      duration: 'Dias 1 e 2',
      description:
        'Entendemos o seu negócio, o seu público e o que está travando suas vendas hoje. Conversa direta, sem termos complicados.',
    },
    {
      number: '02',
      title: 'Protótipo Visual',
      duration: 'Dias 3 a 6',
      description:
        'Criamos um rascunho navegável sob medida para você ver como vai ficar, aprovar o visual e ajustar detalhes antes do lançamento.',
    },
    {
      number: '03',
      title: 'Lançamento & Anúncios',
      duration: 'Dias 7 a 14',
      description:
        'Colocamos seu site no ar rápido e pronto para o Google e, no pacote completo, ativamos os anúncios para começar a gerar contatos.',
    },
    {
      number: '04',
      title: 'Evolução Contínua',
      duration: 'Pós-lançamento',
      description:
        'Acompanhamos os contatos recebidos e ajustamos páginas e campanhas para trazer cada vez mais retorno com o mesmo investimento.',
    },
  ] satisfies ProcessStep[],
  marqueeItems: [
    'CRIAÇÃO DE SITES',
    'GOOGLE ADS',
    'INSTAGRAM & FACEBOOK ADS',
    'RÁPIDO NO CELULAR',
    'DESIGN SOB MEDIDA',
    'MAIS CLIENTES',
    'ATENDIMENTO NO BRASIL E EXTERIOR',
  ],
} as const;
