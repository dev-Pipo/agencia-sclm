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
  city: 'São Paulo, SP',
  regionLabel: 'SÃO PAULO · CAPITAL & CENTRO',
  siteUrl: 'https://agenciasclm.com.br',
  email: 'contato@agenciasclm.com.br',
  description:
    'Criação de sites rápidos, landing pages de alta conversão e gestão de tráfego pago (Google Ads e Meta Ads) para pequenas e médias empresas em São Paulo.',
  features: {
    enableWhatsApp: false,
    whatsAppNumber: '',
    whatsAppMessage: 'Olá! Gostaria de solicitar um diagnóstico gratuito para minha empresa.',
  },
  navLinks: [
    { label: 'Início', href: '/' },
    { label: 'Criação de Sites', href: '/criacao-de-sites' },
    { label: 'Tráfego Pago', href: '/trafego-pago' },
    { label: 'Projetos', href: '/projetos' },
    { label: 'Contato', href: '/contato' },
  ] satisfies NavLink[],
  services: [
    {
      number: '01',
      slug: 'criacao-de-sites',
      title: 'Criação de Sites & Landing Pages',
      shortTitle: 'Sites & Landing Pages',
      tagline: 'Presença digital sob medida',
      description:
        'Páginas autorais, ultrarrápidas e preparadas para o Google. Feitas para transmitir confiança imediata no primeiro segundo e transformar visitas em pedidos de orçamento.',
      tags: ['Astro + SEO Local', 'Mobile-First', 'Design Autoral'],
      metric: '99',
      metricLabel: 'Score médio de performance',
      href: '/criacao-de-sites',
      ctaLabel: 'Explorar serviço',
    },
    {
      number: '02',
      slug: 'trafego-pago',
      title: 'Gestão de Tráfego Pago',
      shortTitle: 'Tráfego Pago',
      tagline: 'Aquisição previsível em SP',
      description:
        'Campanhas estruturadas no Google Ads e Meta Ads com foco geográfico em São Paulo. Cada real investido é acompanhado para gerar conversas e clientes reais.',
      tags: ['Google Ads', 'Meta Ads', 'Segmentação SP'],
      metric: '3.4×',
      metricLabel: 'Meta média de retorno',
      href: '/trafego-pago',
      ctaLabel: 'Explorar serviço',
    },
    {
      number: '03',
      slug: 'pack-combinado',
      title: 'Pack Combinado: Site + Tráfego',
      shortTitle: 'Pack Site + Tráfego',
      tagline: 'Estrutura completa para vender',
      description:
        'A solução ponta a ponta para PMEs: landing page otimizada para conversão integrada diretamente às campanhas iniciais. Sem ruído entre dois fornecedores.',
      tags: ['Site + Ads Integrados', 'Tracking Completo', 'Acompanhamento'],
      metric: '15d',
      metricLabel: 'Prazo médio de lançamento',
      href: '/contato?servico=pack-combinado',
      ctaLabel: 'Solicitar diagnóstico',
      featured: true,
    },
  ] satisfies ServicePillar[],
  demos: [
    {
      id: 'clinica-vila-mariana',
      number: '01',
      title: 'Clínica Odonto Vila Mariana',
      niche: 'Saúde & Estética',
      neighborhood: 'Vila Mariana · SP',
      category: 'sites',
      categoryLabel: 'Site + Agendamento',
      summary:
        'Landing page conceitual pensada para gerar segurança imediata em pacientes particulares, com foco em tratamentos estéticos e agendamento simplificado.',
      metric: '0.6s',
      metricLabel: 'Carregamento estimado',
      accent: '#0E7C66',
      accentSoft: '#E3F3EE',
      domain: 'odontovilamariana.demo.br',
      mockHeadline: 'Sorrisos planejados com precisão e calma.',
      mockSub: 'Atendimento humanizado próximo ao metrô Ana Rosa.',
      mockCta: 'Agendar avaliação',
      mockNav: ['Tratamentos', 'Equipe', 'Estrutura'],
      mockStats: [
        { label: 'Pacientes/mês', value: '+140' },
        { label: 'Avaliação Google', value: '4.9 ★' },
      ],
      tags: ['Landing Page', 'SEO Local', 'Conversão'],
    },
    {
      id: 'bistro-jardins',
      number: '02',
      title: 'Bistrô & Café Jardins',
      niche: 'Gastronomia',
      neighborhood: 'Jardins · SP',
      category: 'trafego',
      categoryLabel: 'Cardápio + Meta Ads',
      summary:
        'Conceito visual para restaurante e café autoral com cardápio digital rápido e campanha geolocalizada para atrair reservas em horários estratégicos.',
      metric: '+2.8×',
      metricLabel: 'Alcance local qualificado',
      accent: '#D95D39',
      accentSoft: '#FBECE7',
      domain: 'bistrojardins.demo.br',
      mockHeadline: 'Torra fresca, cozinha afetiva no coração de SP.',
      mockSub: 'Brunch todos os dias e jantar autoral de quarta a sábado.',
      mockCta: 'Reservar mesa',
      mockNav: ['Cardápio', 'Brunch', 'Reservas'],
      mockStats: [
        { label: 'Reservas/sem', value: '86' },
        { label: 'Raio campanha', value: '4 km' },
      ],
      tags: ['Meta Ads', 'Site Editorial', 'Local'],
    },
    {
      id: 'consultoria-paulista',
      number: '03',
      title: 'Consultoria Contábil Paulista',
      niche: 'Serviços B2B',
      neighborhood: 'Av. Paulista · SP',
      category: 'sites',
      categoryLabel: 'Site + Google Ads',
      summary:
        'Estrutura institucional moderna para escritório contábil B2B, fugindo do visual datado e unindo credibilidade executiva com captação via Google Ads.',
      metric: '99/100',
      metricLabel: 'Performance técnica',
      accent: '#1B3BFF',
      accentSoft: '#EAEFFF',
      domain: 'paulistacontabil.demo.br',
      mockHeadline: 'Contabilidade estratégica para empresas em expansão.',
      mockSub: 'Atendimento consultivo para PMEs de serviços e tecnologia.',
      mockCta: 'Falar com especialista',
      mockNav: ['Soluções', 'Migração', 'Contato'],
      mockStats: [
        { label: 'Clientes ativos', value: '210+' },
        { label: 'Tempo resposta', value: '< 2h' },
      ],
      tags: ['Google Ads', 'Institucional', 'B2B'],
    },
  ] satisfies ConceptualDemo[],
  processSteps: [
    {
      number: '01',
      title: 'Diagnóstico',
      duration: 'Dia 1–2',
      description:
        'Entendemos seu negócio, seu público em São Paulo e o principal gargalo atual — sem jargões complicados ou reuniões intermináveis.',
    },
    {
      number: '02',
      title: 'Protótipo Visual',
      duration: 'Dia 3–6',
      description:
        'Criamos um rascunho navegável e personalizado para você aprovar a estética, a hierarquia e a proposta de valor antes do código final.',
    },
    {
      number: '03',
      title: 'Desenvolvimento & Ads',
      duration: 'Dia 7–14',
      description:
        'Publicamos o site com velocidade máxima, SEO técnico configurado e, no pacote combinado, colocamos as campanhas no ar com mensuração real.',
    },
    {
      number: '04',
      title: 'Otimização Contínua',
      duration: 'Pós-lançamento',
      description:
        'Acompanhamos métricas de acesso, cliques e leads recebidos para refinar páginas e anúncios com base em dados concretos.',
    },
  ] satisfies ProcessStep[],
  marqueeItems: [
    'CRIAÇÃO DE SITES',
    'GOOGLE ADS',
    'META ADS',
    'SEO LOCAL SP',
    'LANDING PAGES',
    'DESIGN SOB MEDIDA',
    'ALTA PERFORMANCE',
  ],
} as const;
