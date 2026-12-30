# Plan de ejecución para Antigravity: Digital Inverter Cúcuta

Sitio: https://serviciotecnicoinvertercolombia.com
Repositorio: MadArchy/TIO-EDWAR (HTML, CSS y JavaScript sin frameworks, Firebase Hosting)
Punto de partida: commit `568a345`

## Objetivo

Que quien busque un técnico de neveras en Cúcuta confíe en la página y escriba o llame.
La base técnica ya está bien (PageSpeed móvil: 99 rendimiento, 100 SEO). No la rehagas.

## Reglas obligatorias

1. **No inventes datos.** Precios, garantía, horario, experiencia, reseñas, barrios, nombres y casos salen solo de `datos-negocio.json`. Si un valor es `null` o una lista está vacía, omite ese bloque en la página y anótalo en el informe final. Nunca publiques "por confirmar" ni valores de ejemplo.
2. **No publiques sin permiso.** Trabaja en la rama `mejoras-confianza`. No hagas push a `main` ni `firebase deploy` hasta que el dueño lo apruebe por escrito.
3. **No cambies** las URLs existentes, los canonical, el ID de Analytics (`G-E21VM7CMFG`) ni el número `+57 313 496 9614`.
4. **No agregues** frameworks, librerías ni dependencias al sitio.
5. **No crees** páginas por municipio, páginas por marca sin casos reales, reseñas ni calificaciones (`Review`, `AggregateRating`).
6. **No uses** imágenes de IA como si fueran fotos del técnico o de trabajos reales.
7. Sigue diciendo que es un servicio **independiente**, no autorizado por ninguna marca.
8. El repositorio es público: no guardes contraseñas, direcciones privadas ni datos de clientes.
9. Un commit por fase. Al final de cada fase ejecuta `node scripts/verificar.mjs`; si falla, corrige antes de seguir.
10. Si algo no se puede hacer, detente en esa tarea, explica por qué y continúa con la siguiente que no dependa de ella.

## Fase 0: aplicar lo ya corregido

- [ ] Confirmar que el repositorio está limpio y en `568a345` o posterior. Si hay commits nuevos, no sobrescribas: integra los cambios archivo por archivo.
- [ ] Crear la rama `mejoras-confianza`.
- [ ] Copiar el contenido del paquete sobre la raíz del proyecto.
- [ ] Borrar los 8 archivos `assets/videos/reel-0*.webm`. Conservar los `.mp4` y los `.webp`.
- [ ] Ejecutar `node scripts/verificar.mjs`.

El paquete ya incluye: enlace para llamar, WhatsApp en la portada, formulario que abre WhatsApp, evento `phone_click`, pie sin desborde a 1024 px, rutas absolutas, página 404 con estilos, avisos de imágenes de IA y guías corregidas. No lo repitas.

**Aceptado cuando:** el script termina sin errores y el sitio abre en local.

## Fase 1: leer los datos del negocio

- [ ] Leer `datos-negocio.json` y listar al dueño los campos vacíos, en una sola pregunta.
- [ ] Continuar con lo que sí esté completo.

## Fase 2: confianza en la portada

- [ ] Debajo del hero, agregar una franja con garantía, valor de la visita y horario. Solo los datos que existan.
- [ ] Reemplazar la imagen de `.about-picture` por la foto real del técnico y agregar su nombre y experiencia.
- [ ] Reemplazar la imagen del hero solo si hay una foto real horizontal de buena calidad.
- [ ] Optimizar cada foto a WebP, máximo 1600 px de ancho y 150 KB, con `width`, `height` y un `alt` que describa lo que se ve.
- [ ] Quitar el aviso de imágenes de IA únicamente en las páginas donde ya no quede ninguna.
- [ ] En `openingHoursSpecification` de `index.html`, agregar `opens` y `closes` con el horario real.

**Aceptado cuando:** en un móvil de 375 px se ven los datos de confianza sin pasar de la segunda pantalla.

## Fase 3: páginas nuevas

Usa la estructura, el encabezado, el pie, el formulario y los estilos de `reparacion-neveras-cucuta.html`. Rutas absolutas siempre.

- [ ] `quienes-somos-garantia.html`: quién es el técnico, cómo trabaja, qué cubre la garantía y qué no. Crearla solo si hay nombre y garantía.
- [ ] `politica-de-datos.html`: borrador según la Ley 1581 de 2012. Debe decir responsable, contacto, datos recogidos (nombre, equipo, falla y sector por WhatsApp; navegación por Google Analytics), finalidad, derechos y cómo ejercerlos. Requiere responsable y correo. Marcar en el informe que debe revisarla un abogado.
- [ ] Bajo el botón del formulario de todas las páginas: "Al enviar aceptas el tratamiento de tus datos según nuestra política de datos", con enlace a esa página. Agregarlo solo cuando la política exista.
- [ ] Enlazar ambas páginas en todos los pies, y la de garantía también junto al primer botón de cada servicio.
- [ ] Agregarlas a `sitemap.xml` y a `llms.txt`.

**Aceptado cuando:** cada página tiene un solo H1, title, descripción, canonical y JSON-LD válido, y recibe enlaces desde otras páginas.

## Fase 4: casos reales

Hazlo solo con casos que tengan `"confirmado_por_tecnico": true`.

- [ ] Una página por caso, con nombre `caso-[marca]-[falla].html`.
- [ ] Contenido: marca y modelo, síntoma, qué se midió, causa, solución y resultado. Todo tomado del JSON.
- [ ] El video va arriba y es el contenido principal, con un solo `VideoObject`. `uploadDate` es la fecha real de publicación.
- [ ] Enlazar cada caso desde su página de servicio y desde la guía de fallas.
- [ ] Revisar que ni el video ni las fotos muestren caras, direcciones o datos de clientes.
- [ ] Si el caso confirma un código de error, agregarlo a la guía con marca, código, significado y qué hacer.

Candidato para empezar: `reel-01.mp4` muestra el código "Er dH" en el panel. El técnico debe confirmar marca, modelo y causa.

## Fase 5: textos y ajustes finales

- [ ] En la página de cobertura, agregar los barrios reales de cada municipio, si están en el JSON.
- [ ] En la guía de fallas, mostrar autor y fecha de actualización visibles.
- [ ] Corregir los textos que fallen el contraste mínimo de 4.5:1 sin cambiar la identidad visual.
- [ ] Subir la versión de `style.css?v=` y `app.js?v=` en todas las páginas si cambiaron.
- [ ] Actualizar `lastmod` en el sitemap solo de las páginas que cambiaron.
- [ ] Si `nombre_definitivo` tiene valor, reemplazar el nombre en títulos, encabezados, pies, JSON-LD, manifiesto, `llms.txt` y mensajes de WhatsApp. Mantener el dominio y rehacer `og-cover.jpg`. Mostrar el cambio completo al dueño antes del commit.
- [ ] Si `redes` trae perfiles del negocio, reemplazar los personales en los enlaces y en `sameAs`.

## Fase 6: pruebas

- [ ] `node scripts/verificar.mjs` sin errores.
- [ ] Abrir todas las páginas a 375, 768, 1024 y 1366 px: sin desborde horizontal ni errores en consola.
- [ ] Probar menú, formulario, WhatsApp, llamada y un video. **No enviar mensajes reales.**
- [ ] Lighthouse móvil en la portada: 95 o más en rendimiento y accesibilidad, 100 en SEO.
- [ ] Publicar una vista previa con `firebase hosting:channel:deploy revision --expires 7d` y dar el enlace al dueño.

## Fase 7: publicación, solo con aprobación escrita

- [ ] Unir la rama a `main`, hacer push y ejecutar `firebase deploy --only hosting`.
- [ ] Comprobar en vivo que todas las URLs del sitemap respondan 200, que `www` redirija y que una ruta inexistente dé 404.
- [ ] Comprobar que `/PLAN_ANTIGRAVITY.md`, `/datos-negocio.json` y `/scripts/verificar.mjs` den 404.

## Lo que Antigravity no hace: le toca al dueño

1. Consultar en la SIC si puede usar "Digital Inverter", que Samsung usa para su compresor, y decidir el nombre.
2. Crear y verificar la ficha de Google con el nombre real, sin servicios ni ciudad en el nombre.
3. Pedir reseñas honestas a clientes reales, sin pedir 5 estrellas ni palabras específicas.
4. Verificar el dominio en Search Console, enviar el sitemap y pedir la indexación de las páginas que falten.
5. Importar el sitio en Bing Webmaster Tools.
6. Crear la página de Facebook y el TikTok del negocio, y registrarlo en Páginas Amarillas.
7. Marcar `whatsapp_click` y `phone_click` como eventos clave en Analytics.

## Informe final que debe entregar

- Tareas hechas y no hechas, con el motivo.
- Datos que siguen faltando.
- Archivos cambiados y resultado de cada prueba.
- Enlace de la vista previa.
