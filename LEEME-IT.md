# MASCOCO — sitio web · instrucciones de publicación

Contacto por el contenido: **Sebas Martinez** — sebastian.martinez@mascoco.com

---

## 1. Qué es esto

Sitio institucional de una sola página. **HTML, CSS y JavaScript puro: no hay
build, no hay framework, no hay dependencias.** Los archivos de esta carpeta son
literalmente los que se sirven.

Esta carpeta **es la raíz del sitio**. Su contenido va tal cual a
`public_html/` (o `www/`, o donde el hosting sirva el dominio).

```
index.html          la página
favicon.ico         ícono
robots.txt          indexación
sitemap.xml         mapa del sitio
css/styles.css      estilos
js/main.js          interacciones
assets/img/         imágenes
```

**No subir** `LEEME-IT.md` (este archivo) — o subirlo, da igual, pero no aporta.

Requisitos del servidor: **ninguno.** No usa PHP, ni base de datos, ni Node.
Cualquier hosting estático sirve: Apache, Nginx, IIS, Netlify, Vercel, S3.

---

## 2. Publicar

1. Hacer backup del sitio provisorio actual.
2. Vaciar la raíz.
3. Copiar todo el contenido de esta carpeta.
4. Verificar que `https://www.mascoco.com/` cargue `index.html`.

Después de publicar, comprobar:

- [ ] El sitio carga y se ve el logo arriba a la izquierda
- [ ] El menú del celular abre y cierra
- [ ] El acordeón de "Proceso" abre y cierra
- [ ] Los logos de clientes se ven (14 en total)
- [ ] Pasar el link por WhatsApp: debe mostrar la imagen negra con el logo

Si la previsualización del link sale mal, es caché de la red social. Se fuerza
con el [depurador de Facebook](https://developers.facebook.com/tools/debug/) y el
[inspector de LinkedIn](https://www.linkedin.com/post-inspector/).

---

## 3. Formulario de contacto — FormSubmit

El formulario hace POST a `https://formsubmit.co/sergiotorchia@hotmail.com`.
Los mensajes del formulario están dirigidos a `sergiotorchia@hotmail.com`.
El enlace público de contacto de Sebastián se conserva como contacto independiente.
No se necesitan claves SMTP ni un backend propio. FormSubmit procesa los datos.

### Activación y comprobación

El destinatario confirmó la activación y la verificación del formulario el 5 de diciembre de 2026. Para volver a comprobarlo o configurar otro destinatario:

1. Abrir el sitio desde HTTP/HTTPS (el servidor local sirve para probarlo).
2. Completar y enviar el formulario con un mensaje de prueba.
3. Completar la verificación anti-spam que presente FormSubmit.
4. Buscar el email de activación en `sergiotorchia@hotmail.com`, también en correo no deseado, y confirmar la dirección.
5. Enviar otra prueba y comprobar su recepción. Repetir la comprobación desde el dominio definitivo al publicar.

Al publicar, comprobar nuevamente la recepción desde el dominio definitivo.

### Comportamiento

- Se envían nombre, empresa, email y mensaje.
- El campo `email` permite responder al remitente.
- Asunto: `Nuevo contacto desde mascoco.com`; presentación en tabla.
- Se mantiene reCAPTCHA de FormSubmit y se agrega el campo anti-spam `_honey`.
- FormSubmit muestra la verificación y el resultado del envío en su propia página.
- Con JavaScript deshabilitado se mantiene el POST y la validación nativa.

Documentación: https://formsubmit.co/documentation

---

## 4. Qué falta cargar (contenido, no técnico)

Estas tres cosas están con contenido de muestra y las define Sebas:

**Trabajos** — 6 tarjetas placeholder. Para activar cada una, buscar en
`index.html` el comentario `<!-- TODO: reemplazar cada data-video`. En cada
tarjeta poner el ID del video de YouTube en `data-video` (de
`youtube.com/watch?v=**dQw4w9WgXcQ**`, el ID es la parte en negrita) y cambiar
título y bajada. Al hacer clic, la tarjeta carga el reproductor. Las tarjetas sin
`data-video` no hacen nada: se pueden dejar o borrar.

**Equipo** — hay una lista con cuatro nombres sin rol asignado. Buscar
`<!-- TODO: reemplazar por fotos y roles reales`.

**Clientes** — hay 14 logos y faltan más. Para sumar uno: poner el archivo en
`assets/img/clientes/` y agregar un `<li>` copiando el formato de los que están.
La grilla se reacomoda sola. **Preferentemente en PNG con fondo transparente o
SVG**: varios de los actuales son JPG con fondo blanco y se nota en la grilla.

---

## 5. Analítica

No hay ningún tag instalado. Agregar el de Google Analytics / GTM / Meta Pixel
justo antes de `</head>` en `index.html`.

---

## 6. Hacer cambios de diseño o redacción

**Textos:** están todos en `index.html`, en texto plano. Se editan directamente,
no hay CMS ni archivo de traducciones.

**Colores:** están como variables CSS al principio de `css/styles.css`.
Cambiar ahí actualiza todo el sitio:

```css
--cyan:  #00CCFF;   /* cyan de marca */
--negro: #000000;
```

**Estructura del CSS:** está dividido en bloques comentados en el mismo orden que
las secciones de la página. Buscar el comentario de la sección y editar ahí.

**Tipografía:** Montserrat, cargada desde Google Fonts. Es un sustituto libre de
Gotham, que es la tipografía del logo. **Gotham no se puede usar como webfont sin
comprar una licencia web específica** (la licencia de escritorio no alcanza). Si
en algún momento se compra, se reemplaza con un `@font-face` apuntando a los
`.woff2` y cambiando el `font-family` del `body`.

Si se prefiere no depender de Google Fonts (por privacidad o velocidad), se puede
autoalojar: bajar el `.woff2` de Montserrat, ponerlo en `assets/fonts/`, declarar
el `@font-face` en `styles.css` y borrar los `<link>` de `fonts.googleapis.com`
del `<head>`.

---

## 7. Recursos de marca disponibles

En `assets/img/logo/`:

| Archivo | Uso |
|---|---|
| `mascoco-logo.png` | logo completo con bajada, a color |
| `mascoco-logo-blanco.png` | versión invertida, para fondos oscuros |
| `mascoco-isotipo.png` | solo el signo, sin bajada |
| `mascoco-isotipo-blanco.png` | solo el signo, invertido |

Las versiones invertidas siguen el manual de marca: el interior de la burbuja
derecha queda **calado** para que se vea el fondo, no relleno de blanco.

Hay además dos recursos gráficos que se aplican como clases sobre cualquier
`<section>` para dar presencia de marca:

| Clase | Qué hace |
|---|---|
| `section--marca` | sello de agua del isotipo, saliéndose del borde inferior derecho |
| `section--marca-clara` | variante del sello para fondos claros |
| `section--marca-izq` | mueve el sello arriba a la izquierda |
| `section--patron` | textura de "+" repetidos |

Están usados con cuentagotas a propósito: aplicados a todas las secciones dejan
de leerse como marca y pasan a ser ruido.

---

## 8. Accesibilidad y compatibilidad

Ya resuelto, conviene no romperlo al editar:

- Navegación por teclado completa, con foco visible y link "saltar al contenido".
- Respeta `prefers-reduced-motion`: si el visitante pidió menos animaciones en su
  sistema operativo, se desactivan todas.
- Imágenes de clientes con carga diferida (`loading="lazy"`).
- Sin scroll horizontal en ningún ancho.

Probado en Chrome. Usa CSS moderno estándar (`grid`, `clamp()`, `aspect-ratio`,
`backdrop-filter`), soportado por todas las versiones actuales de Chrome, Edge,
Firefox y Safari. **No funciona en Internet Explorer**, que está discontinuado.

---

## 9. Errores fáciles de cometer

- **Editar el HTML con Word.** Rompe las comillas y los acentos. Usar VS Code,
  Notepad++ o Sublime.
- **Guardar en otra codificación.** Los archivos son **UTF-8 sin BOM**. Si se
  guardan en ANSI, todos los acentos se rompen.
- **Cambiar `og:image` a una ruta relativa.** Tiene que ser la URL absoluta
  completa (`https://www.mascoco.com/...`) o la previsualización al compartir
  deja de funcionar.
- **Renombrar `index.html`.** Es el archivo que el servidor busca por defecto.
