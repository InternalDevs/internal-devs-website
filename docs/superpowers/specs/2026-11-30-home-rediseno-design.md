# Rediseño de la home de internaldevs.com — diseño

**Estado:** aprobado por Carlos el 2026-11-30 ("Aprobado, al PR").
**Diseño de referencia:** `docs/design/home-final.html` (exportado de Claude Design, página "Diseño final").
Es la fuente de verdad visual y de copy: estructura, colores, tipografías, textos ES/EN y animaciones.

## Por qué

InternalDevs depende de un solo cliente. El sitio actual se vende como "AI Consulting & Engineering"
para enterprise y no ofrece proyectos chicos ni medianos. La home nueva vende **velocidad, precio
cerrado y seguridad de los datos**, con la IA como el "cómo" y mencionada poco (los clientes temen
por sus datos).

## Objetivos

- Reemplazar la home por el diseño aprobado, una sola página con anclas.
- Bilingüe ES/EN con selector (se elimina el chino).
- Modo claro/oscuro con toggle (respeta el sistema la primera vez).
- Mobile first: 390 px sin scroll horizontal; menú hamburguesa por debajo de 900 px.
- Animaciones suaves en CSS, apagadas con `prefers-reduced-motion`.

## No objetivos

- Otras páginas (privacidad, blog, casos) ni formulario de contacto propio: el CTA va al Calendly.
- Cambiar hosting, dominio o analytics.
- Librerías de animación.

## Anti-objetivos

- Que se vea como plantilla o "computarizado": nada de fechas concretas, plazos ni precios en el copy.
- Voseo o expresiones argentinas: español neutro con "tú".
- Datos de Club Envíos sin su permiso en producción (ver "Antes de mergear").

## Decisiones

- **Stack existente:** Next.js 16 con `output: "export"`, Tailwind v4, Inter con `next/font`.
  Se suma Manrope (`next/font/google`) para títulos.
- **Enfoque:** componentes por sección en `components/home/`, copy tipado en `lib/copy.ts`
  (objeto `es` y `en` con la misma forma, TypeScript garantiza la paridad). `lib/i18n.tsx` pasa a
  `Language = "es" | "en"` y expone `copy` en vez de `t(key)`.
- **Tema:** `next-themes` (ya instalado) con `attribute="class"`, `defaultTheme="system"`.
- **Tokens:** los del diseño (`--bg`, `--alt`, `--card`, `--soft`, `--ink`, `--muted`, `--subtle`,
  `--line`, `--accent`, `--chip`, `--ok-bg`, `--ok-ink`, `--shadow`) en `:root` y `.dark`, expuestos
  a Tailwind con `@theme inline`. Portada y cierre son siempre `#0A0B1A`.
- **Aparición al hacer scroll:** el `ScrollReveal` existente (IntersectionObserver), no
  `animation-timeline`, para que funcione también en Firefox.
- **Enlaces:** CTA "Agenda una llamada" → `https://calendly.com/carlosid/30min` (nueva pestaña);
  mail `info@internaldevs.com`.
- **Assets:** `public/icon.svg`, `public/images/club-envios-logo.png`,
  `public/images/caso-plataforma.jpg` (captura ya difuminada en el archivo, no por CSS).
- **Tests:** Vitest + Testing Library + jsdom (el repo no tenía tests).

## Antes de mergear (lo decide Carlos)

Mergear publica en producción (Vercel). Pendientes:
- Permiso de Club Envíos para nombre, logo y captura.
- Textos entre corchetes del diseño: `[24 h]`, `[Ciudad, Estado]`, las dos respuestas de FAQ
  marcadas `[Confirmar …]`, URL de LinkedIn.

## Queda al criterio del implementador

Nombres internos de componentes, división fina de Tailwind vs CSS, y cualquier ajuste menor que el
diseño no contemple (reportarlo en el PR).
