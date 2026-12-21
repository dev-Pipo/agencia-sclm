# Passo a Passo — Cloudflare (Domínio .com + Hospedagem Grátis)

Este guia reúne, em ordem prática, tudo o que precisamos fazer para colocar o site da **Agência SCLM** no ar com domínio próprio `.com` e hospedagem gratuita no **Cloudflare Pages**.

---

## Etapa 1 — Criar a conta no Cloudflare

1. Acesse **https://dash.cloudflare.com/sign-up**.
2. Crie a conta usando o e-mail principal da agência (ou o e-mail que você e seu sócio forem compartilhar).
3. Confirme o e-mail de verificação enviado pela Cloudflare.
4. No painel inicial, não precisa escolher nenhum plano pago — permaneça no **plano Free (R$ 0/mês)**.

---

## Etapa 2 — Comprar o domínio `.com` no Cloudflare Registrar (~US$ 11/ano)

1. No menu lateral esquerdo do painel da Cloudflare, clique em **Domain Registration** → **Register Domains**.
2. Pesquise o nome escolhido **sem hífen** (ex.: `agenciasclm.com` ou outra variação combinada).
3. Confira se está disponível e clique em **Purchase** (o valor anual de um `.com` fica em torno de **US$ 11,17/ano**, preço de custo sem taxa extra na renovação).
4. Preencha os dados de contato do titular e finalize o pagamento com cartão internacional.
5. Assim que o pagamento confirmar, o domínio já aparece automaticamente configurado dentro da própria Cloudflare — não precisa mexer em DNS externo.

---

## Etapa 3 — Publicar o site no Cloudflare Pages (conectado ao GitHub)

1. No menu lateral esquerdo, clique em **Workers & Pages**.
2. Clique em **Create** → aba **Pages** → **Connect to Git**.
3. Autorize o acesso à conta do GitHub e selecione o repositório **`agencia-sclm`**.
4. Na tela de configuração de build, preencha exatamente assim:

| Campo | Valor |
| :--- | :--- |
| **Project name** | `agencia-sclm` |
| **Production branch** | `main` |
| **Framework preset** | `Astro` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |

5. Em **Environment variables (Variáveis de ambiente)**, adicione:
   - `NODE_VERSION` = `22` *(garante compatibilidade estável no build)*.
   - **Atenção:** **não** adicione `GITHUB_PAGES=true` aqui (essa variável é usada apenas no GitHub Pages).
6. Clique em **Save and Deploy**.
7. Aguarde cerca de 1 a 2 minutos. Ao finalizar, o site já estará no ar em um endereço temporário `agencia-sclm.pages.dev`.

---

## Etapa 4 — Conectar o domínio `.com` ao site

1. Dentro do projeto `agencia-sclm` no **Workers & Pages**, abra a aba **Custom domains**.
2. Clique em **Set up a custom domain**.
3. Digite o domínio comprado (ex.: `agenciasclm.com`) e clique em **Continue**.
4. Como o domínio já foi comprado na própria Cloudflare, clique em **Activate domain** — ela cria os registros DNS e o certificado **HTTPS (cadeado de segurança)** automaticamente.
5. Repita o processo adicionando `www.agenciasclm.com` (opcional, recomendado para quem digitar com `www`).
6. Em poucos minutos, o site já abrirá normalmente no seu domínio `.com` com HTTPS ativo.

---

## Etapa 5 — Ativar e-mail profissional grátis (`contato@seudominio.com`)

Para receber e-mails no endereço da agência sem pagar mensalidade de Google Workspace no início:

1. No painel da Cloudflare, selecione o seu domínio `.com`.
2. No menu lateral, clique em **Email** → **Email Routing**.
3. Clique em **Get started** e habilite os registros DNS sugeridos automaticamente pela Cloudflare.
4. Em **Routing rules**, crie um endereço personalizado:
   - **Custom address:** `contato@seudominio.com`
   - **Destination:** seu e-mail do Gmail (confirme o link de verificação que chegará lá).
5. Pronto: tudo que enviarem para `contato@seudominio.com` cai direto na sua caixa de entrada.

---

## Etapa 6 — Conferência final pós-publicação

- [ ] Abrir `https://seudominio.com` no celular e no computador e conferir o cadeado de segurança (HTTPS).
- [ ] Testar a navegação entre todas as páginas (`Início`, `Criação de Sites`, `Anúncios Pagos`, `Projetos`, `Contato`).
- [ ] Atualizar `siteUrl` e `email` em `src/config/site.ts` com o domínio oficial `.com` e subir para `main`.
- [ ] Verificar no **Google Tag Assistant** se o container `GTM-PZNCXQK7` está disparando normalmente no domínio final.
