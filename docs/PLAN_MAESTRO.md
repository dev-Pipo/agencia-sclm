# Plan Maestro — Agência SCLM (Fase Inicial)

**Estado:** Borrador v1.0 para revisión entre socios  
**Ubicación:** São Paulo, SP (Capital / Centro)  
**Idioma del sitio y mercado:** Portugués (`pt-BR`) — PyMEs locales de São Paulo  

---

## 1. Resumen Ejecutivo y Visión

**Agência SCLM** nace con un foco concreto y vendible desde el día uno: ayudar a pequeñas y medianas empresas (PyMEs) de São Paulo a **tener presencia digital profesional y atraer clientes de forma medible**, combinando **sitios web rápidos orientados a conversión** y **campañas de tráfico pago** (Google Ads, Meta Ads y otras plataformas según necesidad).

En lugar de posicionarnos como una "agencia de marketing genérica", atacamos un problema directo que las PyMEs entienden de inmediato: **un sitio web que genera confianza + anuncios que traen clientes**.

### Objetivo de esta primera fase
1. Construir un sitio web propio **visualmente impactante, ultrarrápido y optimizado para SEO local en São Paulo** que sirva como carta de presentación.
2. Capturar leads de forma ordenada mediante un formulario conectado a una base de datos ligera (sin backend complejo).
3. Validar y conseguir los primeros clientes chicos apoyándonos en **demos conceptuales** y **bocetos/diagnósticos gratuitos** antes de invertir tiempo en branding definitivo.

---

## 2. Posicionamiento y Oferta Comercial (3 Pilares)

El sitio presentará una oferta clara, fácil de entender y diseñada para permitir ventas cruzadas (empezar por un servicio y escalar al otro):

| Pilar | Enfoque | Valor para la PyME |
| :--- | :--- | :--- |
| **1. Criação de Sites e Landing Pages** | Sitios institucionales y landing pages ultrarrápidas, responsivas y optimizadas para Google. | Presencia profesional que transmite confianza y convierte visitas en contactos. |
| **2. Gestão de Tráfego Pago** | Campañas en Google Ads, Meta Ads (Instagram/Facebook) y otras plataformas a pedido. | Flujo constante de clientes potenciales en São Paulo buscando sus productos/servicios. |
| **3. Pack Combinado (Site + Tráfego)** | Solución llave en mano: landing page optimizada + configuración y gestión inicial de campañas. | El cliente no coordina dos proveedores; recibe el embudo completo listo para vender. |

**Nota sobre precios:** En esta fase inicial no publicaremos precios cerrados; trabajaremos con **diagnóstico / boceto inicial sin costo** y presupuestos a medida según el tamaño y objetivo de cada PyME.

---

## 3. Estrategia de Credibilidad Inicial (Sin Portfolio Previo)

Al arrancar sin casos reales publicados bajo la agencia, construiremos confianza mediante dos palancas:

1. **Proyectos Conceptuales ("Demos" reales para rubros de São Paulo):**  
   Publicaremos **2 a 3 demos interactivas o casos conceptuales** pensados para negocios típicos de SP (por ejemplo: *Clínica odontológica/estética*, *Restaurante/Cafetería en el centro* y *Estudio jurídico/contable*). Demuestran nivel visual, velocidad y criterio de conversión desde el primer segundo.
2. **Oferta de entrada sin fricción:**  
   Llamado a la acción claro invitando a solicitar un **boceto inicial o diagnóstico gratuito**, alineado con nuestra estrategia comercial de acercamiento a clientes chicos.

---

## 4. Arquitectura del Sitio Web y Dirección Visual

### 4.1 Dirección Estética
- **Estilo:** Mezcla entre **editorial limpio de alto contraste** y **corporativo dinámico**.
- **Personalidad:** Profesional, moderno y confiable para dueños de PyMEs (evitando tanto el aspecto "ultra-tech/oscuro intimidante" como lo "corporativo genérico y aburrido").
- **Movimiento:** Transiciones y animaciones de entrada/scroll **impactantes pero ligeras** (animando propiedades aceleradas por GPU como `transform` y `opacity` para no penalizar la velocidad).
- **Branding desacoplado:** Nombre (`Agência SCLM`), colores, textos legales y datos de contacto vivirán en un archivo central (`src/config/site.ts`) para poder hacer un rebranding completo en minutos cuando corresponda.

### 4.2 Estructura de Páginas (Conversión + SEO Local)
La **Home** funciona como una vidriera completa e impactante donde el visitante ve un adelanto de todo sin sentirse obligado a navegar, pero con puertas claras hacia subpáginas dedicadas (que además potencian el SEO por servicio):

- **`/` (Home Principal):**
  1. **Hero de alto impacto:** Propuesta de valor directa en `pt-BR` + CTA principal (*Solicitar diagnóstico / orçamento*).
  2. **Resumen de los 3 Pilares:** Tarjetas interactivas con adelanto de cada servicio y enlace directo a sus subpáginas.
  3. **Preview de Demos / Proyectos:** Muestra visual de los 2-3 proyectos conceptuales con enlace a `/projetos`.
  4. **Cómo trabajamos (Proceso en 3-4 pasos):** Transparencia total (Diagnóstico → Boceto → Lanzamiento → Optimización).
  5. **Sección de Conversión / Formulario:** Formulario limpio para captar leads directamente desde la Home.
- **`/criacao-de-sites`:** Detalle del servicio web, beneficios (velocidad, mobile-first, SEO), tipos de sitios, FAQ y CTA.
- **`/trafego-pago`:** Detalle de campañas en Google Ads / Meta Ads, enfoque en ROI local en SP, FAQ y CTA.
- **`/projetos`:** Galería ampliada de las demos conceptuales (y futuros casos reales de clientes).
- **`/contato`:** Página dedicada con el formulario completo y canales futuros.

---

## 5. Flujo de Captación de Leads (Formularios + DB)

- **Fase Actual (Lanzamiento):**
  - Formulario estructurado (Nombre, Empresa/Rubro, Email, Teléfono/WhatsApp del cliente, Servicio de interés y breve mensaje).
  - Validación en cliente y servidor + protección anti-spam básica (honeypot / rate limiting ligero).
  - Almacenamiento automático en **Supabase** (tabla `leads` en PostgreSQL).
  - Notificación opcional por correo al recibir un nuevo lead (ej. **Resend** o webhook).
- **Preparado para Fase 2 (WhatsApp Business):**
  - Dejaremos un componente de botón flotante/CTA de **WhatsApp** controlado por bandera de configuración (`enableWhatsApp: false` en `site.ts`). Apenas tengan el número oficial de la empresa, se activa cambiando una línea.

---

## 6. Stack Tecnológico Recomendado

| Capa | Tecnología | Por qué la elegimos |
| :--- | :--- | :--- |
| **Framework Web** | **Astro** | Envía 0 KB de JS por defecto; máximo rendimiento (Lighthouse 95–100) y SEO nativo superior para sitios de agencia. |
| **Estilos** | **Tailwind CSS** | Desarrollo ágil, diseño consistente, responsive preciso y CSS final mínimo. |
| **Animaciones** | **GSAP** (+ transiciones nativas de Astro) | Animaciones fluidas, profesionales y con control fino de scroll sin inflar el bundle. |
| **Base de Datos (Leads)** | **Supabase (PostgreSQL)** | Capa gratuita generosa, rápida de integrar vía API route de Astro, sin mantener un servidor backend. |
| **Hosting & CDN** | **Vercel** o **Cloudflare Pages** | Despliegue automático desde Git, SSL gratis, edge global y soporte nativo para los endpoints del formulario. |

---

## 7. Fundamentos de SEO Local (São Paulo)

Para posicionar orgánicamente frente a PyMEs en São Paulo desde el lanzamiento:
- **Idioma y localización:** `lang="pt-BR"`, etiquetas `hreflang` si luego se agrega español, y copy natural en portugués brasileño.
- **Keywords objetivo por ruta:**
  - Home: *agência de sites e tráfego pago São Paulo*, *criação de sites para pequenas empresas SP*.
  - `/criacao-de-sites`: *criação de sites profissionais São Paulo*, *landing page de alta conversão*.
  - `/trafego-pago`: *gestão de tráfego pago São Paulo*, *anúncios Google Ads e Meta Ads para PMEs*.
- **SEO Técnico:**
  - Sitemap XML automático (`@astrojs/sitemap`) y `robots.txt`.
  - Datos estructurados **JSON-LD (`ProfessionalService` / `LocalBusiness`)** declarando ubicación en São Paulo, SP.
  - Imágenes optimizadas automáticamente a WebP/AVIF con `astro:assets` y dimensiones explícitas (evitando CLS).
  - Meta tags, Open Graph y canonical URLs configurados por página.

---

## 8. Hoja de Ruta por Fases (Roadmap)

### Fase 0 — Alineación con Socio *(Actual)*
- Revisar y aprobar este Plan Maestro.
- Definir pequeños detalles pendientes (ver sección 9).

### Fase 1 — Boceto Funcional y Base Técnica
- Inicializar proyecto **Astro + Tailwind + GSAP** en el repositorio.
- Crear arquitectura de configuración centralizada (`site.ts`) y sistema de diseño (tipografía, paleta, componentes).
- Construir la **Home impactante** y las subpáginas (`/criacao-de-sites`, `/trafego-pago`, `/projetos`, `/contato`).
- Conectar el formulario de contacto a **Supabase** (con fallback local/mock durante desarrollo).

### Fase 2 — Demos Conceptuales y Despliegue
- Diseñar y publicar las 2-3 demos conceptuales enfocadas en rubros de São Paulo.
- Auditoría de velocidad (Core Web Vitals), responsive y SEO técnico.
- Publicar en **Vercel / Cloudflare Pages** para revisión final y uso comercial.

### Fase 3 — Activación Comercial (Primeros Clientes)
- Configurar **WhatsApp Business** y activarlo en la web.
- Crear **Google Perfil da Empresa** (clave para SEO local en SP Centro).
- Iniciar prospección local en São Paulo con la web como respaldo + oferta de bocetos iniciales.

### Fase 4 — Branding Definitivo y Escala
- Definir identidad de marca final, logo y dominio `.com.br`.
- Reemplazar demos por casos reales de los primeros clientes.
- Evaluar pauta propia (Google Ads local) y blog SEO.

---

## 9. Puntos para Revisar y Definir con el Socio

Antes de avanzar con la versión definitiva en la rama de desarrollo (`dev`), conviene alinear estos puntos clave:

1. **Lenguaje más comercial y menos técnico:**  
   Ajustar los textos de la web para hablar en el idioma de los dueños de PyMEs (más clientes, confianza profesional, aparecer en Google, apertura rápida en celular) en lugar de usar tecnicismos como "SEO técnico" o métricas internas.
2. **Animaciones y experiencia visual más impactante:**  
   Definir qué nivel de dinamismo queremos: sumar animaciones más modernas y memorables al navegar y hacer scroll (por ejemplo, transiciones fluidas donde una tarjeta de proyecto se expande suavemente al abrirla), manteniendo la página liviana y rápida.
3. **Evaluar sumar Software / Herramientas a medida:**  
   Además de Sitios Web y Tráfico Pago como foco principal, discutir si abrimos una puerta clara para negocios que necesiten pequeñas herramientas o sistemas a medida (reservas/turnos, catálogos con pedidos, automatizaciones o paneles simples).
4. **Portfolio inicial (2 proyectos reales + 1 demo):**  
   Aprovechar los 2 sitios reales que vamos a desarrollar (uno en Argentina y otro en Brasil) junto con 1 demo conceptual, presentándolos con diseños bien diferenciados entre sí para mostrar versatilidad.
5. **Paleta de colores y cuentas de infraestructura:**  
   Validar si mantenemos la paleta actual (claro editorial + azul cobalto + detalles en terracota) o ajustamos acentos, y definir cuándo crear las cuentas de **Supabase** (base de datos de leads) y hosting definitivo.

