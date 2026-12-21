# Planejamento Inicial — Agência SCLM

**Status:** Versão 1.1 para alinhamento entre sócios  
**Base operacional:** São Paulo, SP — com atendimento para todo o Brasil (e projetos internacionais)  
**Foco inicial:** Pequenas e médias empresas (PMEs)  

---

## 1. Visão Geral

A **Agência SCLM** nasce com uma proposta direta e fácil de entender pelo empresário: ajudar pequenas e médias empresas a **ter uma presença digital profissional e atrair clientes de forma consistente**, unindo **criação de sites rápidos feitos sob medida** e **campanhas de anúncios pagos** (Google Ads, Meta Ads e outras plataformas conforme a demanda).

Em vez de se apresentar como uma "agência de marketing genérica", resolvemos dois problemas concretos: **passar confiança imediata quando o cliente encontra a empresa** e **gerar novos contatos comerciais todos os dias**.

### Objetivo desta primeira etapa
1. Ter um site próprio **visualmente marcante, rápido no celular e fácil de encontrar no Google** como cartão de visitas da agência.
2. Receber contatos de forma organizada através de um formulário conectado a um banco de dados simples.
3. Conquistar os primeiros clientes mostrando qualidade prática (projetos reais + protótipos iniciais antes de fechar).

---

## 2. Oferta Inicial (3 Pilares)

Apresentamos os serviços de maneira clara, permitindo que o cliente comece por uma frente e depois escale para a outra:

| Frente | O que entregamos | Benefício direto para o cliente |
| :--- | :--- | :--- |
| **1. Criação de Sites e Landing Pages** | Páginas modernas, rápidas no celular e estruturadas para aparecer no Google. | Transmite credibilidade imediata e transforma visitantes em pedidos de orçamento. |
| **2. Gestão de Anúncios Pagos** | Campanhas no Google Ads, Instagram/Facebook (Meta Ads) e outras plataformas sob demanda. | Fluxo constante de pessoas realmente interessadas entrando em contato. |
| **3. Pacote Completo (Site + Anúncios)** | Estrutura pronta para vender: página focada em conversão integrada às campanhas iniciais. | O cliente resolve tudo em um só lugar, sem precisar coordenar dois fornecedores. |

**Sobre preços:** Nesta fase inicial não publicaremos tabelas fechadas no site; trabalharemos com **diagnóstico / proposta sob medida** conforme o tamanho e o objetivo de cada negócio.

---

## 3. Portfólio e Credibilidade Inicial

Para transmitir segurança desde o primeiro contato, combinaremos:

1. **Projetos reais + estudo visual:**  
   Utilizaremos **2 projetos reais** que serão desenvolvidos (um no Brasil e outro na Argentina) somados a **1 projeto demonstrativo**, cada um com identidade visual própria para mostrar versatilidade.
2. **Entrada sem atrito:**  
   Chamada direta para solicitar um **protótipo inicial ou diagnóstico gratuito**, reduzindo a barreira para fechar os primeiros clientes menores.

---

## 4. Direção Visual e Estrutura do Site

### Estética
- **Estilo:** Limpo, moderno e editorial, transmitindo confiança profissional sem parecer um site corporativo engessado nem algo "tech demais" que assuste o pequeno empresário.
- **Movimento e impacto:** Animações bem pensadas ao rolar a página e transições fluidas entre telas, deixando a navegação marcante sem comprometer a velocidade.
- **Marca flexível:** Nome (`Agência SCLM`), cores e dados de contato ficam centralizados em um único arquivo para facilitar qualquer ajuste futuro de identidade visual.

### Páginas do Site
A **página inicial** entrega um resumo visual completo da agência (serviços, projetos, processo de trabalho e formulário), enquanto cada bloco permite aprofundar em páginas dedicadas:
- **Início (`/`):** Vitrine completa com proposta de valor, resumo dos serviços, projetos em destaque, etapas de trabalho e formulário.
- **Criação de Sites (`/criacao-de-sites`):** Detalhes do serviço, diferenciais e dúvidas frequentes.
- **Tráfego Pago (`/trafego-pago`):** Como funcionam as campanhas no Google e Meta Ads e dúvidas frequentes.
- **Projetos (`/projetos`):** Galeria interativa com páginas individuais de cada projeto.
- **Contato (`/contato`):** Formulário completo para pedidos de orçamento.

---

## 5. Captação de Contatos (Leads)

- **Agora:** Formulário direto no site conectado a um banco de dados leve (**Supabase**) para armazenar todos os pedidos com segurança, com aviso opcional por e-mail.
- **Próximo passo (WhatsApp Comercial):** O botão de WhatsApp já está previsto na estrutura e poderá ser ativado em segundos assim que tivermos o número oficial da empresa.

---

## 6. Base Tecnológica (Resumo Simples)

Escolhemos ferramentas modernas pensadas para o site **abrir rápido em qualquer celular** e **aparecer bem no Google** sem custos pesados de servidor:
- **Site:** Astro + Tailwind CSS + animações fluidas (GSAP e transições nativas).
- **Banco de dados dos formulários:** Supabase (plano gratuito robusto para o início).
- **Publicação:** GitHub Pages para protótipo interno (`main`) e Vercel / Cloudflare para produção definitiva com domínio próprio.

---

## 7. Etapas de Evolução

1. **Etapa 1 — Alinhamento entre sócios *(atual)*:** Revisar este documento e o protótipo navegável.
2. **Etapa 2 — Refino visual e de textos (`dev`):** Tornar a comunicação mais comercial, aprimorar animações e otimizar a velocidade final.
3. **Etapa 3 — Casos reais e banco de dados:** Substituir as demos pelos 2 projetos reais + 1 demo autoral e conectar o formulário ao Supabase.
4. **Etapa 4 — Lançamento comercial:** Ativar WhatsApp comercial, domínio definitivo e iniciar captação ativa de clientes.

---

## 8. Pontos para Alinharmos Juntos

Para decidirmos antes de fechar a versão final do site:

1. **Comunicação mais simples e comercial:**  
   Evitar termos técnicos demais no site (como siglas de programação ou métricas internas) e falar direto sobre o que importa para o cliente: *abrir rápido no celular, passar confiança e trazer mais contatos*.
2. **Animações e impacto visual na página inicial:**  
   Definir o nível de destaque nas animações (cartões entrando em movimento ao rolar, destaque progressivo nas etapas de trabalho e transições suaves ao abrir cada projeto) para o site fugir do comum.
3. **Avaliar abrir espaço para Software e Ferramentas sob medida:**  
   Além de sites e anúncios como foco principal, decidir se vale deixar uma porta aberta para empresas que precisem de pequenas ferramentas ou sistemas próprios (agendamentos, catálogos com pedido, painéis internos ou automações).
4. **Alcance geográfico:**  
   Manter São Paulo como nossa base, mas deixando claro que atendemos empresas de qualquer estado do Brasil (e fora) de forma online.
5. **Paleta de cores e próximos passos:**  
   Validar se mantemos a paleta atual (fundo claro + azul cobalto + detalhes em terracota) e alinhar a criação das contas de domínio e banco de dados.
