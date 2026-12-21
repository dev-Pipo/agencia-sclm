# Agência SCLM

Sitio web oficial (prototipo v1) de **Agência SCLM** — creación de sitios web de alta performance y gestión de tráfico pago (Google Ads y Meta Ads) para pequeñas y medianas empresas en **São Paulo, SP**.

- **Preview en producción (`main`):** https://dev-pipo.github.io/agencia-sclm/
- **Plan Maestro:** [`docs/PLAN_MAESTRO.md`](./docs/PLAN_MAESTRO.md)

---

## Stack Tecnológico

- **Framework:** [Astro 5](https://astro.build/) (HTML estático ultrarrápido + View Transitions)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animaciones:** [GSAP](https://gsap.com/) + ScrollTrigger
- **Leads (Fase 2):** Preparado para [Supabase](https://supabase.com/) en [`src/lib/leads.ts`](./src/lib/leads.ts)

## Estructura del Proyecto

```text
├── .github/workflows/   # Despliegue automático a GitHub Pages desde main
├── docs/                # Plan Maestro y documentación estratégica
├── src/
│   ├── components/      # Hero, Navbar, Footer, Marquee, Services, Demos, Process, Contact
│   ├── config/site.ts   # Configuración centralizada de marca, servicios, demos y feature flags
│   ├── layouts/         # BaseLayout con SEO, JSON-LD y bootstrap de animaciones
│   ├── lib/             # Helpers de URL (base path) y envío de leads
│   ├── pages/           # /, /criacao-de-sites, /trafego-pago, /projetos, /contato
│   └── styles/          # Tokens visuales y utilidades globales
└── astro.config.mjs
```

## Flujo de Ramas

- **`main`**: Versión aprobada y publicada automáticamente en GitHub Pages.
- **`dev`**: Rama de desarrollo activo (nuevas animaciones, mejoras visuales, copy comercial y futuras integraciones).

## Comandos Locales

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:4321)
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción (recomendado para medir Lighthouse)
npm run preview
```
