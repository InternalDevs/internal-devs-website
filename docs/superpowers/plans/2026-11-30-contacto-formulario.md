# Formulario de contacto: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar Calendly por un formulario en `#contacto` que envía a info@internaldevs.com vía Web3Forms.

**Architecture:** `lib/contact.ts` arma y envía el payload (función pura más `fetch`). `components/home/contact-form.tsx` maneja los estados. `lib/contact-context.tsx` comparte el tipo de proyecto elegido entre Servicios y el formulario. `closing.tsx` pasa a dos columnas.

**Tech Stack:** Next.js 16 (export estático), React 19, Tailwind v4, Vitest + Testing Library, pnpm.

**Spec:** `docs/superpowers/specs/2026-11-30-contacto-formulario-design.md` (diseño: `docs/design/home-final.html`)

## Global Constraints

- Textos ES/EN exactos de `docs/design/home-final.html` (`renderVals > T`, claves `finalSub`, `fB1`…`fAgain`, `tipos`), en `lib/copy.ts` con los mismos nombres.
- Valores de tipo: `puntual`, `mvp`, `equipo`, `nose`; por defecto `mvp`.
- Endpoint `https://api.web3forms.com/submit`, método POST, `Content-Type: application/json`, `Accept: application/json`.
- `WEB3FORMS_ACCESS_KEY = ""` en `lib/site.ts` hasta que Carlos pase la clave.
- Estilos del formulario tal como en el diseño (clases `.fld`, `.send`, `.ghost`, `.ccols`, `.two` van a `app/globals.css`, dentro de `@layer components`).
- Commits Conventional Commits, prefijo en inglés y descripción en español. Nada de push a main.

## Review Focus

- Doble clic en Enviar: un solo `fetch` (el botón queda `disabled` mientras envía).
- Red caída (`fetch` lanza) o respuesta `success: false` o no-2xx: estado de error, y lo escrito no se pierde.
- Cambiar de idioma con el formulario a medio llenar: los valores se mantienen y los textos cambian.
- Campo trampa con valor: no hay `fetch` y se ve "enviado".
- Sin clave cargada: error, sin `fetch`.

---

### Task 1: Copy, contexto de tipo y CTA sin Calendly

**Files:**
- Modify: `lib/copy.ts`, `lib/site.ts`, `components/home/header.tsx`, `components/home/hero.tsx`, `components/home/services.tsx`, `app/page.tsx`
- Create: `lib/contact-context.tsx`
- Test: `tests/header.test.tsx`, `tests/sections.test.tsx`

**Interfaces:**
- Produces: `type ProjectType = "puntual" | "mvp" | "equipo" | "nose"`; `ContactProvider({ children })`; `useContactType(): { tipo: ProjectType; setTipo(t: ProjectType): void }`; copy keys `finalSub, fB1, fB2, fB3, fDirect, fName, fNamePh, fEmailPh, fCompany, fOptional, fCompanyPh, fType, tipos: { v: ProjectType; label: string }[], fMsg, fMsgPh, fReq, fSend, fSending, fErr, fOkH, fOkP, fAgain`; `WEB3FORMS_ACCESS_KEY: string` en `lib/site.ts`.

- [ ] **Step 1: Cambiar los tests de CTA.** En `header.test.tsx`, "el CTA apunta a Calendly…" pasa a: los CTA del encabezado y del hero tienen `href="#contacto"` y no tienen `target`. En `sections.test.tsx`, el test del cierre pasa a: no hay ningún link a `calendly.com` en la página; el link `info@internaldevs.com` sigue con `mailto:`. Test nuevo: clic en el link `s1cta` / `s3cta` deja `useContactType().tipo` en `puntual` / `equipo` (render con un consumidor de prueba dentro de `ContactProvider`).
- [ ] **Step 2: Correr** `pnpm test`. Esperado: FAIL en esos tests.
- [ ] **Step 3: Implementar.** Copy ES/EN del diseño; quitar `finalCta` y `CALENDLY_URL`; `ContactProvider` en `app/page.tsx` envolviendo el contenido; los CTA a `#contacto`; las tarjetas llaman a `setTipo` en `onClick` (orden de las tarjetas: puntual, mvp, equipo).
- [ ] **Step 4: Correr** `pnpm test` y `pnpm exec tsc --noEmit`. Esperado: todo en verde.
- [ ] **Step 5: Commit** `feat(home): CTA a #contacto y textos del formulario, sin Calendly`

### Task 2: Envío a Web3Forms

**Files:**
- Create: `lib/contact.ts`
- Test: `tests/contact.test.ts`

**Interfaces:**
- Consumes: `ProjectType`, `WEB3FORMS_ACCESS_KEY`.
- Produces: `type ContactData = { nombre: string; email: string; empresa: string; tipo: ProjectType; mensaje: string; botcheck: boolean }`; `buildPayload(d: ContactData, accessKey: string): Record<string, unknown>`; `sendContact(d: ContactData, opts?: { accessKey?: string; fetchImpl?: typeof fetch }): Promise<"ok" | "error">`.

- [ ] **Step 1: Tests.** `buildPayload` devuelve `{ access_key, subject: "Nuevo contacto desde internaldevs.com: <nombre>", from_name: "internaldevs.com", name, email, empresa, tipo, message, botcheck: false }`. `sendContact` hace un POST al endpoint con ese JSON y devuelve `"ok"` si la respuesta es ok con `success: true`. Devuelve `"error"` si: la clave está vacía (sin llamar a fetch), fetch lanza, la respuesta es no-2xx o `success: false`. Con `botcheck: true` devuelve `"ok"` sin llamar a fetch.
- [ ] **Step 2: Correr** `pnpm test tests/contact.test.ts`. Esperado: FAIL, el módulo no existe.
- [ ] **Step 3: Implementar** las dos funciones; `accessKey` por defecto es `WEB3FORMS_ACCESS_KEY` y `fetchImpl` por defecto es `fetch`.
- [ ] **Step 4: Correr** el test. Esperado: PASS.
- [ ] **Step 5: Commit** `feat(contacto): envío del formulario a Web3Forms`

### Task 3: Formulario y sección de cierre

**Files:**
- Create: `components/home/contact-form.tsx`
- Modify: `components/home/closing.tsx`, `app/globals.css`
- Test: `tests/contact-form.test.tsx`, `tests/sections.test.tsx`

**Interfaces:**
- Consumes: `sendContact`, `useContactType`, copy keys de la Task 1.
- Produces: `ContactForm({ send?: typeof sendContact })` (el `send` inyectable es para tests).

- [ ] **Step 1: Tests** (ES y EN con `describe.each`). Labels accesibles: `fName`, `Email`, `fCompany`, `fType`, `fMsg`. Nombre, email y mensaje son `required`, empresa no. El select muestra los 4 `tipos` y arranca en el `tipo` del contexto. Enviar llama a `send` una sola vez aunque se haga doble clic, y el botón muestra `fSending` y queda `disabled` mientras la promesa está pendiente. Con `"ok"` se ven `fOkH` (con `role="status"`) y el botón `fAgain`, que vuelve al formulario vacío. Con `"error"` se ve el `role="alert"` con `fErr` y el link a info@, y los campos conservan lo escrito. Cambiar el idioma con datos escritos los conserva. El campo `botcheck` existe, está oculto (`aria-hidden`, `tabIndex={-1}`) y viaja en `send`. En `sections.test.tsx`, `#contacto` contiene `fB1`, `fB2`, `fB3` y un `form`.
- [ ] **Step 2: Correr** `pnpm test`. Esperado: FAIL.
- [ ] **Step 3: Implementar** según el diseño (markup y clases de la sección `#contacto` de `docs/design/home-final.html`), con `onSubmit` y `preventDefault`. Validación nativa del navegador.
- [ ] **Step 4: Correr** `pnpm test`, `pnpm exec tsc --noEmit` y `pnpm build`. Esperado: todo en verde.
- [ ] **Step 5: Commit** `feat(home): formulario de contacto en la sección de cierre`

### Task 4: Verificación y PR

- [ ] Revisión visual con `pnpm build` y `out/` servido: escritorio y 375 px, claro y oscuro, ES y EN. Sin scroll horizontal; los estados de envío forzados con la clave vacía (error) y con un `fetch` simulado (enviado).
- [ ] Abrir el PR contra `main`, con la clave de Web3Forms como bloqueante antes de mergear, y PARAR.
