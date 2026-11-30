# Formulario de contacto en lugar de Calendly: diseño

Aprobado por Carlos el 2026-11-30, sobre el preview en Claude Design (página "Diseño final" del canvas
https://claude.ai/artifact/UomnDJkJz68FsaUMiFecjR). El HTML del diseño aprobado está en
`docs/design/home-final.html`.

## Intención

Sacar Calendly del sitio. El prospecto escribe por un formulario, el mensaje llega a
info@internaldevs.com, y el equipo responde por email con la invitación a una llamada de 30 minutos.
La llamada sigue existiendo, así que el paso 1 del proceso ("Llamada de 30 min, sin costo") no cambia.

## Alcance

- La sección de cierre `#contacto` pasa a ser de dos columnas: a la izquierda el título, el subtítulo
  nuevo, tres frases de confianza y el link a info@; a la derecha, una tarjeta con el formulario. En
  pantallas de menos de 900 px queda en una columna.
- Campos: Nombre (obligatorio), Email (obligatorio, tipo email), Empresa (opcional), Tipo de proyecto
  (select: Proyecto puntual / Producto o MVP / Equipo dedicado / Todavía no lo sé; por defecto
  "Producto o MVP") y "¿Qué necesitas?" (obligatorio).
- Estados: formulario, enviando (botón deshabilitado, "Enviando…"), enviado (mensaje de confirmación
  y botón "Enviar otro mensaje") y error (aviso con el link a info@; el formulario conserva lo escrito).
- Los CTA "Cuéntanos tu proyecto" del encabezado (escritorio y menú móvil) y del hero llevan a
  `#contacto` en la misma pestaña. Los links "Cotizar…" de las tres tarjetas de servicios llevan a
  `#contacto` y dejan elegido el tipo que corresponde (puntual, mvp, equipo).
- Textos nuevos en ES y EN, copiados del diseño aprobado (`renderVals > T` en `docs/design/home-final.html`).
  Se eliminan `finalCta` y `CALENDLY_URL`.

## Enfoques considerados

- **A. Formulario en la sección de cierre (elegido).** Sin pantallas nuevas y con el menor código posible.
- B. Formulario en una ventana emergente: más manejo de foco y accesibilidad para el mismo resultado.
- C. Página `/contacto`: saca al visitante de la home y suma una ruta.

## Decisiones de implementación

- El sitio es estático (`output: export`), así que el envío lo hace el navegador contra **Formspree**, el
  servicio de formularios más usado en sitios estáticos (elegido por Carlos el 2026-11-30, en lugar de
  Web3Forms). Se usa la librería oficial `@formspree/react` (`useForm`), que maneja el envío y los estados.
  Formspree usa el campo `email` como dirección de respuesta, así que se puede contestar directo desde el mail.
- El ID del formulario de Formspree es público por diseño y vive en `lib/site.ts` como `FORMSPREE_FORM_ID`.
- Antispam: campo trampa `_gotcha` oculto (Formspree descarta el envío si llega con valor). Asunto fijo con
  el campo oculto `_subject`.
- `useForm` tira un error si el ID está vacío. Sin el ID cargado, la página se renderiza igual, y al
  enviar se muestra el estado de error sin llamar a la red. Cargar el ID es un bloqueante antes de mergear.
- `@formspree/react` trae `@stripe/*` como dependencia, pero solo importa la variante `pure`, que no
  carga scripts de Stripe. Se verifica en el build que no haya pedidos a js.stripe.com.
- El tipo elegido desde las tarjetas viaja por un contexto chico (`ContactProvider`) montado en `app/page.tsx`.

## No objetivos

- No se guarda nada en el sitio, no hay captcha, no hay analytics del formulario.
- No se cambian los textos del proceso ni el FAQ.

## Pendiente de Carlos

- Crear la cuenta de Formspree con info@internaldevs.com, crear el formulario y pasar su ID (los 8
  caracteres del final de `https://formspree.io/f/XXXXXXXX`).
