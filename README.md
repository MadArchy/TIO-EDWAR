# DIGITAL INVERTER — paquete local

## Abrir en Windows
1. Extrae todo el ZIP en una carpeta.
2. Abre index.html con Chrome, Edge, Brave o Firefox. No abras el HTML dentro del visor del ZIP.
3. Mantén style.css, app.js y la carpeta assets al lado de index.html.
4. La portada y las tarjetas utilizan los PNG locales. No necesitan conexión ni CDN.

También existe DIGITAL_INVERTER.html, una versión autónoma que incluye sus imágenes, CSS y JavaScript en un solo documento. Ábrela directamente, incluso sin Internet.

## Configuración
- En app.js, cambia WA_NUMBER por el número oficial con código de país y solo dígitos, por ejemplo formato 57 seguido del número real colombiano (no uses un número inventado).
- La versión autónoma tiene el mismo parámetro dentro del script incorporado; edítalo allí si prefieres usar solo ese HTML.
- Sin número confirmado, el formulario prepara un texto que puedes copiar. No transmite información ni simula un envío.
- Añade ciudad, dirección, horarios y condiciones de garantía únicamente después de confirmarlos.

## Publicación
Para alojamiento estático, sube index.html, style.css, app.js y toda la carpeta assets conservando exactamente los nombres y rutas, o usa el HTML autónomo como index.html.
Las imágenes son recreaciones de IA del rostro proporcionado; no documentan intervenciones reales. Confirma el permiso de uso comercial de la imagen antes de publicar para terceros.

## Archivos
- index.html — estructura de la página.
- style.css — identidad corporativa, diseño adaptable, imágenes y animaciones.
- app.js — menú, movimiento, diálogo y preparación de solicitudes.
- assets/hero.png — técnico junto a nevera, imagen de portada.
- assets/services.png — técnico en cuatro situaciones, rejilla 2 × 2 usada como cuatro encuadres.
- PROMPT_MAESTRO_DIGITAL_INVERTER.md — especificaciones reproducibles para otro agente de desarrollo.
- DIGITAL_INVERTER.html — versión autocontenida.
