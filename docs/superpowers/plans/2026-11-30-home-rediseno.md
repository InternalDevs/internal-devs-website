# Home rediseñada de internaldevs.com — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar la home actual por el diseño aprobado (ES/EN, claro/oscuro, mobile first, animaciones suaves).

**Architecture:** Una página (`app/page.tsx`) compuesta por componentes de sección en `components/home/`. El copy vive tipado en `lib/copy.ts` (`es` y `en` con la misma forma); `lib/i18n.tsx` expone `{ language, setLanguage, copy }`. Tema con `next-themes`. Animaciones en CSS + el `ScrollReveal` existente.

**Tech Stack:** Next.js 16 (static export), React 19, Tailwind v4, next-themes, Vitest + Testing Library + jsdom, pnpm.

**Spec:** `docs/superpowers/specs/2026-11-30-home-rediseno-design.md`. **Diseño (fuente de verdad visual y de copy):** `docs/design/home-final.html` — el HTML usa `{{t.clave}}`; los textos están en `T.es` / `T.en` dentro de `renderVals()` al final del archivo. Copiar los textos tal cual.

## Global Constraints

- Idiomas: solo `es` y `en`. Se borra todo rastro de `zh`.
- Español neutro con "tú"; los textos se copian literalmente del diseño, no se reescriben.
- Sin fechas, plazos ni precios en el copy.
- Colores, tipografías (Manrope 700/800 títulos, Inter cuerpo), radios y espaciados: los del diseño.
- Portada (`#inicio`) y cierre (`#contacto` + footer) siempre `#0A0B1A`, en ambos temas.
- Cero librerías nuevas en runtime. Solo devDependencies para tests.
- Calendly: `https://calendly.com/carlosid/30min`, `target="_blank" rel="noopener noreferrer"`. Mail: `info@internaldevs.com`.
- Todo movimiento se apaga con `@media (prefers-reduced-motion: reduce)`.
- Ancho 390 px: sin scroll horizontal. Breakpoint del menú: 900 px.
- Commits: Conventional Commits, prefijo en inglés y descripción en español, con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Nunca push a `main`; todo en la rama `feat/home-rediseno`.

## Review Focus

1. **Hidratación:** idioma y tema se leen en el cliente; el primer render no debe tirar hydration mismatch ni dejar el toggle mal (el ícono del tema se renderiza después de montar).
2. **Idioma inicial:** sin preferencia guardada, si `navigator.language` empieza con `es` → `es`; si no → `en`. Se guarda en `localStorage` y se refleja en `<html lang>`.
3. **Menú móvil:** al tocar un enlace del menú, el menú se cierra; `aria-expanded` refleja el estado.
4. **390 px:** el panel de la portada y sus etiquetas flotantes no generan scroll horizontal.
5. **Movimiento reducido:** ninguna animación ni transform al hover con `prefers-reduced-motion: reduce`.

---

### Task 1: Base: tests, tokens, fuentes, idioma y tema

**Files:**
- Modify: `package.json` (devDeps `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`; script `"test": "vitest run"`), `pnpm-lock.yaml`. Borrar `package-lock.json` (el proyecto usa pnpm; dejar dos lockfiles confunde a Vercel).
- Create: `vitest.config.ts` (jsdom, alias `@` → raíz, setup con jest-dom), `vitest.setup.ts`
- Create: `lib/copy.ts`
- Modify: `lib/i18n.tsx`, `app/layout.tsx`, `app/globals.css`
- Delete: `styles/globals.css` (no se importa en ningún lado; verificar con grep antes)
- Test: `tests/i18n.test.tsx`

**Interfaces:**
- Produces: `export type Language = "es" | "en"`; `export const copy: Record<Language, Copy>`; `export type Copy` (inferido de `copy.es`, con `copy.en` tipado `satisfies Copy`). `useLanguage(): { language: Language; setLanguage(l: Language): void; copy: Copy }`. `LanguageProvider`. Clases Tailwind de tokens: `bg-bg`, `bg-alt`, `bg-card`, `bg-soft`, `text-ink`, `text-muted`, `text-subtle`, `border-line`, `text-accent`, `bg-chip`, `bg-ok-bg`, `text-ok-ink`. Variable de fuente `--font-manrope` y utilidad `font-display`.

- [ ] **Step 1: Instalar devDeps y config de Vitest**; `pnpm test` corre (sin tests aún, "No test files found" está bien).
- [ ] **Step 2: Escribir los tests que fallan** en `tests/i18n.test.tsx`:
  - `copy es y en tienen exactamente las mismas claves` (recorrido profundo, arrays con el mismo largo).
  - `ningún texto queda vacío ni contiene "{{"`.
  - `no existe zh`: `Object.keys(copy)` es `["es","en"]`.
  - `idioma inicial es "es" si navigator.language es "es-AR"` y `"en"` si es `"fr-FR"` (sin localStorage).
  - `setLanguage("en") guarda en localStorage y cambia document.documentElement.lang a "en"`.
  - `respeta el idioma guardado en localStorage` aunque navigator diga otra cosa.
- [ ] **Step 3: Correr** `pnpm test` → FAIL.
- [ ] **Step 4: Implementar** `lib/copy.ts` con TODO el diccionario `T.es`/`T.en` del diseño (claves con los mismos nombres del diseño, arrays como arrays de objetos) y reescribir `lib/i18n.tsx` con la interfaz de arriba.
- [ ] **Step 5: Tokens y fuentes.** En `app/globals.css`: variables del diseño en `:root` (claro) y `.dark` (oscuro), copiadas de las reglas `.idv` / `.idv.dark` del diseño, mapeadas en `@theme inline` como `--color-bg`, etc.; utilidades `.grad`, `.btn-grad`, `.eyebrow`, `.wrap`; las `@keyframes` y clases de animación del diseño (`hv-card`, `hv-bar`, `hv-step`, `hv-pulse`, `hv-float`, `hv-float2`, `lift`) y el bloque `prefers-reduced-motion`. NO copiar el bloque `@supports (animation-timeline:view())`: la aparición al hacer scroll se hace con `ScrollReveal` (Task 4). Quitar los tokens viejos que ya nadie use al final (Task 4). En `app/layout.tsx`: Manrope + Inter con `next/font/google`, `<html lang="es" suppressHydrationWarning>`, `ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange` envolviendo `LanguageProvider`.
- [ ] **Step 6: Correr** `pnpm test` → PASS.
- [ ] **Step 7: Commit** `feat(i18n): copy tipado ES/EN, tokens del diseño y tema`.

### Task 2: Encabezado, portada y franja de confianza

**Files:**
- Create: `components/home/header.tsx`, `components/home/hero.tsx`, `components/home/hero-panel.tsx`, `components/home/trust-strip.tsx`, `components/home/theme-toggle.tsx`
- Modify: `app/page.tsx` (por ahora: Header + Hero + TrustStrip)
- Test: `tests/header.test.tsx`, `tests/hero.test.tsx`

**Interfaces:**
- Consumes: `useLanguage()` (Task 1), `useTheme()` de next-themes.
- Produces: `Header`, `Hero`, `TrustStrip` (sin props). `ThemeToggle` (sin props).

- [ ] **Step 1: Tests que fallan:**
  - `header: EN/ES cambian el idioma y aria-pressed` (click en "EN" → `aria-pressed="true"` en EN y el h1 de la portada pasa al texto `copy.en.heroH1a`).
  - `header: el botón de menú alterna aria-expanded y un click en un enlace del menú lo cierra`.
  - `header: el CTA apunta a Calendly con target _blank`.
  - `theme-toggle: click alterna entre light y dark` (mock de `useTheme`).
  - `hero: muestra heroTag, h1, subtítulo, dos CTA y el panel con las 4 etapas en es`.
  - `trust-strip: muestra +10 años, Desde 2022 y el logo de Club Envíos con alt "Club Envíos"`.
- [ ] **Step 2: Correr** → FAIL.
- [ ] **Step 3: Implementar** siguiendo el diseño (header oscuro con logo `/icon.svg` + "internal devs", nav con anclas `#servicios #proceso #casos #faq`, segmento EN/ES, toggle sol/luna, hamburguesa < 900 px con menú desplegable; portada con el panel `role="img"` y `aria-label={copy.hvAlt}`, barra al 60 %, 4 etapas, etiquetas flotantes con `aria-hidden`; franja de confianza superpuesta con `-mt-12`). El ícono del `ThemeToggle` se renderiza solo después de montar.
- [ ] **Step 4: Correr** → PASS.
- [ ] **Step 5: Commit** `feat(home): encabezado, portada con panel animado y franja de confianza`.

### Task 3: Secciones de contenido

**Files:**
- Create: `components/home/problem.tsx`, `services.tsx`, `why.tsx`, `data-promise.tsx`, `process.tsx`, `case-study.tsx`, `faq.tsx`, `closing.tsx` (cierre + footer)
- Modify: `app/page.tsx` (orden final: Header, Hero, TrustStrip, Problem, Services, Why, DataPromise, Process, CaseStudy, Faq, Closing)
- Test: `tests/sections.test.tsx`

**Interfaces:**
- Consumes: `useLanguage()`.
- Produces: un componente por sección, sin props; ids de ancla `servicios`, `proceso`, `casos`, `faq`, `contacto`.

- [ ] **Step 1: Tests que fallan** (renderizan `app/page.tsx` completo en es y en en):
  - `la página tiene las anclas servicios, proceso, casos, faq y contacto`.
  - `servicios muestra 3 tarjetas con s1h/s2h/s3h y sus frases s1meta/s2meta/s3meta`.
  - `tus datos muestra las 5 promesas como lista`.
  - `caso muestra la captura con alt caseImg, la lista caseDo1..3 y las cifras 5 y caseStat2Val`.
  - `faq: cada pregunta es un <details> y su respuesta está en el DOM`.
  - `cierre: CTA a Calendly y mailto:info@internaldevs.com`.
  - `ningún texto visible contiene "{{"` y `en inglés no aparece ningún texto de copy.es` (muestreo: heroH1a, s1h, faqH2).
- [ ] **Step 2: Correr** → FAIL.
- [ ] **Step 3: Implementar** cada sección como en el diseño. Servicios y Cómo trabajamos sobre `bg-alt`. Tarjetas de servicios con clase `lift`. Tarjeta "Acuerdo de datos" y tarjeta de propuesta como en el diseño (visuales, sin estilo código). Captura del caso dentro del marco de ventana. Footer: `© 2026 InternalDevs · [Ciudad, Estado]` y enlace LinkedIn tomado de una constante `LINKEDIN_URL` en `lib/site.ts` (valor por ahora `"#"`, marcado como pendiente); sin enlace de privacidad hasta que exista la página.
- [ ] **Step 4: Correr** → PASS.
- [ ] **Step 5: Commit** `feat(home): secciones de servicios, datos, proceso, caso, FAQ y cierre`.

### Task 4: Aparición al hacer scroll, limpieza y metadatos

**Files:**
- Modify: componentes de `components/home/*` (envolver el contenido de cada sección salvo la portada en `ScrollReveal`), `app/globals.css` (quitar estilos y tokens que ya no use nadie), `app/layout.tsx` (metadata), `README.md`
- Delete: `components/hero-section.tsx`, `problem-section.tsx`, `services-section.tsx`, `industries-section.tsx`, `process-section.tsx`, `solutions-section.tsx`, `why-section.tsx`, `cta-section.tsx`, `footer.tsx`, `header.tsx`, `language-selector.tsx`, `logo.tsx` si quedan sin uso; `public/videos/hero-bg.mp4` y los `placeholder*` si nadie los referencia (verificar con grep).
- Test: `tests/reveal.test.tsx`

- [ ] **Step 1: Test que falla:** `ScrollReveal agrega "revealed" cuando el IntersectionObserver reporta intersección` (mock de IntersectionObserver) y `con prefers-reduced-motion el contenido es visible sin esperar` (mock de `matchMedia` → el componente arranca con `revealed`).
- [ ] **Step 2: Correr** → FAIL (el segundo caso).
- [ ] **Step 3: Implementar** el atajo de movimiento reducido en `hooks/use-scroll-reveal.ts`, envolver las secciones, borrar lo viejo, metadata nueva (title `InternalDevs | Software a medida, rápido y a precio cerrado`; description en español desde `copy.es.heroSub`), README sin chino y con `pnpm test`.
- [ ] **Step 4: Verificación completa:** `pnpm test` PASS; `pnpm exec tsc --noEmit` sin errores (el build ignora errores de tipos, por eso se corre aparte); `pnpm build` genera `out/` sin warnings de hidratación; `pnpm lint` si el script funciona en el repo (si ya fallaba en `main`, decirlo y no arreglar lo ajeno).
- [ ] **Step 5: Verificación visual** con `pnpm dev`: 1440 px y 390 px, claro y oscuro, ES y EN; sin scroll horizontal a 390 px; menú móvil; FAQ abre y cierra. Guardar capturas en el scratchpad para el PR.
- [ ] **Step 6: Commit** `feat(home): aparición al hacer scroll y limpieza del sitio anterior`.
