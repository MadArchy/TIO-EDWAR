# Plan SEO, Google y Redes Sociales — Digital Inverter

**Dominio oficial:** `https://serviciotecnicoinvertercolombia.com`  
**Ubicación:** Cúcuta, Norte de Santander, Colombia  
**WhatsApp oficial:** `+57 313 496 9614`

---

## 1. Publicación en Firebase Hosting + Dominio Propio

El repositorio ya incluye [`firebase.json`](./firebase.json) optimizado con:
- URLs limpias (`cleanUrls: true`), caché de largo plazo para imágenes/videos (`max-age=31536000`) y encabezados de seguridad que mejoran Core Web Vitals y SEO.
- Exclusión automática de archivos de desarrollo (`README.md`, `DIGITAL_INVERTER.html`, etc.) para evitar contenido duplicado en Google.

### Pasos para subir la web a Firebase
1. Instala Node.js (si no lo tienes) y luego Firebase CLI:
   ```powershell
   npm install -g firebase-tools
   ```
2. Inicia sesión en tu cuenta de Google/Firebase:
   ```powershell
   firebase login
   ```
3. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/) (por ejemplo `digital-inverter-co`) y vincúlalo desde la carpeta `TIO-EDWAR`:
   ```powershell
   firebase use --add
   ```
4. Sube la página a producción:
   ```powershell
   firebase deploy --only hosting
   ```
5. Conecta tu dominio **`serviciotecnicoinvertercolombia.com`**:
   - En **Firebase Console → Hosting → Agregar dominio personalizado**, escribe `serviciotecnicoinvertercolombia.com`.
   - Firebase te dará un registro **TXT** (verificación) y uno o dos registros **A** (IPs).
   - Agrégalos en el panel DNS donde compraste el dominio.
   - Agrega también `www.serviciotecnicoinvertercolombia.com` con **redirección 301** hacia `https://serviciotecnicoinvertercolombia.com` (evita URLs duplicadas en Google).
   - Firebase emitirá automáticamente el certificado SSL (`https://`).

---

## 2. Posicionamiento en Google (Search Console + Google Maps)

### A. Google Search Console (obligatorio apenas el dominio esté activo)
1. Entra a [Google Search Console](https://search.google.com/search-console/) y añade la propiedad de tipo **Dominio**: `serviciotecnicoinvertercolombia.com`.
2. Verifica con el registro DNS TXT que te entrega Google.
3. En el menú **Sitemaps**, envía:
   ```text
   https://serviciotecnicoinvertercolombia.com/sitemap.xml
   ```
4. Usa **Inspección de URL** con `https://serviciotecnicoinvertercolombia.com/` y haz clic en **Solicitar indexación**.

### B. Google Perfil de Negocio (Google Maps — el canal #1 para servicio a domicilio en Cúcuta)
Para aparecer cuando alguien busca *"técnico de neveras en Cúcuta"*, *"reparación de neveras inverter Cúcuta"* o *"arreglo de neveras cerca de mí"*:
1. Crea tu ficha gratuita en [Google Perfil de Negocio](https://www.google.com/intl/es-419/business/).
2. **Nombre del negocio:** `Digital Inverter - Servicio Técnico de Neveras en Cúcuta`
3. **Categoría principal:** `Servicio de reparación de electrodomésticos`
4. **Categoría secundaria:** `Servicio de reparación de refrigeradores`
5. **Tipo de negocio:** Marca **Área de servicio** y agrega **Cúcuta, Norte de Santander** (y si atiendes municipios cercanos como Los Patios, Villa del Rosario o El Zulia, agrégalos también). Así proteges tu dirección personal mientras apareces en Google Maps en toda tu zona.
6. **Sitio web:** `https://serviciotecnicoinvertercolombia.com/`
7. **Teléfono:** `+57 313 496 9614`
8. **Horario:** Abierto todos los días (incluye domingos y festivos).
9. **Reseñas (oro puro para SEO local):** Al terminar cada reparación exitosa, envía al cliente tu enlace directo de reseñas de Google por WhatsApp pidiéndole que mencione el servicio y la ciudad (*"excelente técnico de neveras inverter en Cúcuta"*).

---

## 3. Optimización para que te Encuentren en Redes Sociales

### Diagnóstico actual de tus perfiles
Hoy tus enlaces usan nombres personales o IDs numéricos (`@israeldiaz2891`, `@israeldiaz922`, `profile.php?id=61550992986756`). En TikTok, Instagram y Facebook el buscador interno prioriza el **nombre visible** y el **@usuario** con palabras clave del servicio.

### Acción recomendada (alto impacto)
1. **Unifica el nombre visible en todas las redes** (aunque mantengas tu nombre personal si prefieres):
   - **Nombre en perfil:** `Digital Inverter | Técnico de Neveras Cúcuta`
   - **@usuario ideal (si está disponible):** `@digitalinvertercucuta` o `@invertercucuta`
   - **En Facebook:** Convierte/crea una **Página de Negocio** (Fanpage) con URL limpia tipo `facebook.com/digitalinvertercucuta` y vincula tu WhatsApp Business + sitio web.
   *(Si cambias algún `@usuario`, actualiza las URLs en `index.html` y en el bloque `sameAs` del JSON-LD.)*

### Biografías listas para copiar y pegar

**Instagram (`@israeldiaz922` / Digital Inverter):**
```text
❄️⚡ Técnico de Neveras y Nevecones en Cúcuta | Inverter
🔧 Reparación, tarjetas inverter y mantenimiento a domicilio
📍 Cúcuta, Norte de Santander · Todas las marcas · Todos los días
📲 Cotiza directo por WhatsApp 👇
https://serviciotecnicoinvertercolombia.com
```

**TikTok (`@israeldiaz2891` / Digital Inverter):**
```text
❄️ Reparación de neveras y nevecones Inverter en Cúcuta ⚡
📍 Norte de Santander · Todas las marcas · Todos los días
📲 WhatsApp: +57 313 496 9614
👇 Solicita tu diagnóstico a domicilio
```
*(Agrega `https://serviciotecnicoinvertercolombia.com` en el campo de Sitio Web al activar Cuenta de Empresa en TikTok.)*

**Facebook (Descripción corta / Presentación):**
```text
Digital Inverter — Servicio técnico a domicilio en Cúcuta, Norte de Santander. Reparación de neveras, nevecones y electrónica inverter de todas las marcas, atención todos los días incluyendo domingos y festivos. Solicita diagnóstico: https://serviciotecnicoinvertercolombia.com | WhatsApp: +57 313 496 9614
```

**WhatsApp Business:**
- Usa **WhatsApp Business** con el número `+57 313 496 9614`.
- Configura el **Catálogo** con los 4 servicios (Reparación de neveras, Reparación de nevecones, Electrónica inverter, Mantenimiento preventivo) usando las fotos de `assets/`.
- Añade `https://serviciotecnicoinvertercolombia.com` en el perfil de empresa y configura un mensaje de bienvenida rápido pidiendo: *marca de la nevera, falla y ciudad/barrio*.

---

## 4. SEO para Reels y TikTok (Cómo lograr que tus videos traigan clientes)

Tus 8 videos reales (`assets/videos/reel-01` a `reel-08`) son tu mejor activo para atraer clientes orgánicos. Al subirlos a TikTok, Instagram Reels y Facebook Reels:

1. **Texto en pantalla en los primeros 2 segundos** (TikTok e Instagram leen el texto del video para posicionarlo):
   - *"¿Tu nevera marca error en el panel? Mira esto ❄️"*
   - *"Así hacemos vacío y carga de gas R600a con manómetro digital"*
   - *"¿Tu nevera congela arriba y no enfría abajo?"*
2. **Descripción con palabras clave naturales (ejemplo listo):**
   > Diagnóstico de código de error en nevera inverter en Cúcuta ❄️⚡ Revisamos tarjetas electrónicas, sensores, compresor y carga de gas R600a a domicilio en Cúcuta, Norte de Santander. Todas las marcas, atendemos todos los días. Escríbenos al WhatsApp +57 313 496 9614 o entra a serviciotecnicoinvertercolombia.com
3. **Hashtags recomendados (usa 5 a 8 por publicación, mezclando servicio + Cúcuta):**
   - `#cucuta` `#nortedesantander` `#cucutacolombia` `#reparaciondeneveras` `#neverasinverter` `#serviciotecnico` `#refrigeracion` `#nevecones` `#tecnicodeneveras`
   *(Etiqueta siempre la ubicación **Cúcuta, Norte de Santander** al publicar en TikTok, Instagram y Facebook.)*

---

## 5. Verificación de Tarjetas Sociales (Open Graph) después de publicar

Una vez publicado en `https://serviciotecnicoinvertercolombia.com`, valida cómo se ve la vista previa al compartir el enlace:
- **Facebook / WhatsApp:** [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/) → pega tu URL y haz clic en *Extraer de nuevo* (Scrape Again).
- **Google Datos Estructurados:** [Rich Results Test](https://search.google.com/test/rich-results) → valida que `HomeAndConstructionBusiness`, `FAQPage` y `VideoObject` no tengan errores.
- **Velocidad / Core Web Vitals:** [PageSpeed Insights](https://pagespeed.web.dev/) → verifica rendimiento en móvil y escritorio.
