# Formulario de contacto: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar Calendly por un formulario en `#contacto` que envía a info@internaldevs.com vía Formspree (`@formspree/react`).

**Architecture:** `components/home/contact-form.tsx` usa `useForm` de `@formspree/react` para el envío y los estados; si falta el ID, usa un envío local que siempre da error. `lib/contact-context.tsx` comparte el tipo de proyecto elegido entre Servicios y el formulario. `closing.tsx` pasa a dos columnas.

**Tech Stack:** Next.js 16 (export estático), React 19, Tailwind v4, Vitest + Testing Library, pnpm.

**Spec:** `docs/superpowers/specs/2026-11-30-contacto-formulario-design.md` (diseño: `docs/design/home-final.html`)

## Global Constraints

- Textos ES/EN exactos de `docs/design/home-final.html` (`renderVals > T`, claves `finalSub`, `fB1`…`fAgain`, `tipos`), en `lib/copy.ts` con los mismos nombres.
- Valores de tipo: `puntual`, `mvp`, `equipo`, `nose`; por defecto `mvp`.
- `@formspree/react@3.0.0` (la librería oficial; usa `useForm(FORMSPREE_FORM_ID)`).
- `FORMSPREE_FORM_ID = ""` en `lib/site.ts` hasta que Carlos pase el ID. Con el ID vacío nunca se llama a `useForm`, porque tira un error.
- Campos que viajan: `nombre`, `email`, `empresa`, `tipo`, `mensaje`, más los ocultos `_subject` ("Nuevo contacto desde internaldevs.com") y `_gotcha` (trampa).
- Estilos del formulario tal como en el diseño (clases `.fld`, `.send`, `.ghost`, `.ccols`, `.two` van a `app/globals.css`, dentro de `@layer components`).
- Commits Conventional Commits, prefijo en inglés y descripción en español. Nada de push a main.

## Review Focus

- Doble clic en Enviar: un solo `fetch` (el botón queda `disabled` mientras envía).
- Red caída (`fetch` lanza) o respuesta `success: false` o no-2xx: estado de error, y lo escrito no se pierde.
- Cambiar de idioma con el formulario a medio llenar: los valores se mantienen y los textos cambian.
- Campo trampa: existe, oculto, fuera del orden de tabulación y sin autocompletar.
- Sin ID cargado: la página renderiza, y enviar da error sin llamar a la red.
- Ningún pedido a js.stripe.com al cargar la home.

---

### Task 1: Copy, contexto de tipo y CTA sin Calendly

**Files:**
- Modify: `lib/copy.ts`, `lib/site.ts`, `components/home/header.tsx`, `components/home/hero.tsx`, `components/home/services.tsx`, `app/page.tsx`
- Create: `lib/contact-context.tsx`
- Test: `tests/header.test.tsx`, `tests/sections.test.tsx`

**Interfaces:**
- Produces: `type ProjectType = "puntual" | "mvp" | "equipo" | "nose"`; `ContactProvider({ children })`; `useContactType(): { tipo: ProjectType; setTipo(t: ProjectType): void }`; copy keys `finalSub, fB1, fB2, fB3, fDirect, fName, fNamePh, fEmailPh, fCompany, fOptional, fCompanyPh, fType, tipos: { v: ProjectType; label: string }[], fMsg, fMsgPh, fReq, fSend, fSending, fErr, fOkH, fOkP, fAgain`; `FORMSPREE_FORM_ID: string` en `lib/site.ts`.

- [ ] **Step 1: Cambiar los tests de CTA.** En `header.test.tsx`, "el CTA apunta a Calendly…" pasa a: los CTA del encabezado y del hero tienen `href="#contacto"` y no tienen `target`. En `sections.test.tsx`, el test del cierre pasa a: no hay ningún link a `calendly.com` en la página; el link `info@internaldevs.com` sigue con `mailto:`. Test nuevo: clic en el link `s1cta` / `s3cta` deja `useContactType().tipo` en `puntual` / `equipo` (render con un consumidor de prueba dentro de `ContactProvider`).
- [ ] **Step 2: Correr** `pnpm test`. Esperado: FAIL en esos tests.
- [ ] **Step 3: Implementar.** Copy ES/EN del diseño; quitar `finalCta` y `CALENDLY_URL`; `ContactProvider` en `app/page.tsx` envolviendo el contenido; los CTA a `#contacto`; las tarjetas llaman a `setTipo` en `onClick` (orden de las tarjetas: puntual, mvp, equipo).
- [ ] **Step 4: Correr** `pnpm test` y `pnpm exec tsc --noEmit`. Esperado: todo en verde.
- [ ] **Step 5: Commit** `feat(home): CTA a #contacto y textos del formulario, sin Calendly`

### Task 2: Formulario y sección de cierre

**Files:**
- Create: `components/home/contact-form.tsx`
- Modify: `components/home/closing.tsx`, `app/globals.css`
- Test: `tests/contact-form.test.tsx`, `tests/sections.test.tsx`

**Interfaces:**
- Consumes: `useForm` de `@formspree/react`, `FORMSPREE_FORM_ID`, `useContactType`, copy keys de la Task 1.
- Produces: `ContactForm({ formId?: string })` (por defecto `FORMSPREE_FORM_ID`; el parámetro es para tests). Internamente: `ContactFormView({ state: { submitting, succeeded, failed }, onSubmit, onReset })`, más `FormspreeContactForm` (con `useForm`) y `UnconfiguredContactForm` (siempre error).

- [ ] **Step 1: Tests** (ES y EN con `describe.each`). Labels accesibles: `fName`, `Email`, `fCompany`, `fType`, `fMsg`. Nombre, email y mensaje son `required`, empresa no. El select muestra los 4 `tipos` y arranca en el `tipo` del contexto. Con `@formspree/react` simulado con `vi.mock`: enviar llama al `handleSubmit` de `useForm(formId)` una sola vez aunque se haga doble clic, y con `submitting: true` el botón muestra `fSending` y queda `disabled`. Con `succeeded: true` se ven `fOkH` (con `role="status"`) y el botón `fAgain`, que llama a `reset`. Con `errors` no nulo se ve el `role="alert"` con `fErr` y el link a info@, y los campos conservan lo escrito. Cambiar el idioma con datos escritos los conserva. El campo `_gotcha` existe, está oculto, con `tabIndex={-1}` y `autoComplete="off"`; el `_subject` oculto tiene el asunto fijo. Con `formId=""` no se llama a `useForm` y enviar muestra el error. En `sections.test.tsx`, `#contacto` contiene `fB1`, `fB2`, `fB3` y un `form`.
- [ ] **Step 2: Correr** `pnpm test`. Esperado: FAIL.
- [ ] **Step 3: Implementar** según el diseño (markup y clases de la sección `#contacto` de `docs/design/home-final.html`), con `onSubmit` y `preventDefault`. Validación nativa del navegador.
- [ ] **Step 4: Correr** `pnpm test`, `pnpm exec tsc --noEmit` y `pnpm build`. Esperado: todo en verde.
- [ ] **Step 5: Commit** `feat(home): formulario de contacto en la sección de cierre`

### Task 3: Verificación y PR

- [ ] Revisión visual con `pnpm build` y `out/` servido: escritorio y 375 px, claro y oscuro, ES y EN. Sin scroll horizontal; el estado de error con el ID vacío, y ningún pedido a js.stripe.com.
- [ ] Abrir el PR contra `main`, con el ID de Formspree como bloqueante antes de mergear, y PARAR.
