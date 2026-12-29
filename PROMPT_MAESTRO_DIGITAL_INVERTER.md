# PROMPT MAESTRO — DIGITAL INVERTER
## Landing comercial de servicio técnico de refrigeración

Actúa como diseñador web senior, director de arte, desarrollador frontend y especialista en conversión comercial. Construye una página original, moderna y profesional para DIGITAL INVERTER: servicio técnico especializado en neveras y nevecones domésticos convencionales e inverter. Prioriza sencillez, confianza, claridad y captación de solicitudes. No conviertas el sitio en un portafolio creativo ni en un sistema administrativo.

Trabaja sobre los archivos entregados si existen. Preserva la identidad y los assets. No reemplaces el rostro del protagonista por modelos genéricos ni uses imágenes de stock con otras personas. No copies la identidad visual o los recursos gráficos de una plantilla comercial externa.

## 1. Stack y entrega
- HTML5 semántico, CSS3 y JavaScript vanilla (sin frameworks, CDN ni APIs de pago).
- Entrega index.html, style.css, app.js, assets/, README.md y una versión DIGITAL_INVERTER.html autocontenida, con CSS, JS e imágenes PNG codificadas en base64.
- El ZIP debe incluir todas las dependencias locales. Debe poder abrirse sin Internet desde una carpeta extraída.
- En la versión modular, usa rutas relativas exactas: assets/hero.png y assets/services.png. Respeta las mayúsculas/minúsculas. No utilices URLs de sesión, localhost, rutas absolutas del equipo ni enlaces externos de imágenes.
- Evita dependencias de vídeo; los efectos de movimiento deben realizarse mediante CSS/JS de forma ligera.

## 2. Identidad visual
- Marca: DIGITAL INVERTER. Icono original: copo de nieve y elemento eléctrico estilizado.
- Paleta: azul profundo #071B2B, azul noche #04131F, cian tecnológico #32D7FB, blanco #FFFFFF y gris frío #F3F7FA.
- Tipografía: Inter si está disponible localmente, con Segoe UI / Arial como alternativas.
- Estética premium, industrial limpia, iluminación fría, contraste alto, jerarquía tipográfica clara, botones cian y contenedores blancos con bordes discretos.
- Eslogan: Tecnología. Precisión. Confianza.
- No inventes acreditaciones, años de experiencia, precios, reseñas, garantías, teléfonos, dirección ni marcas autorizadas.

## 3. Contenido y estructura
1. Encabezado fijo o sticky, con logotipo, navegación Inicio / Servicios / Nosotros / Contacto y CTA Solicitar servicio. Menú móvil accesible.
2. Hero cinematográfico. Texto: “Expertos en refrigeración.” Subtítulo: “Reparación y mantenimiento de neveras y nevecones.” CTA: Solicitar servicio; secundario: Ver servicios. Imagen de portada realista del técnico protagonista junto a un nevecón de acero inoxidable.
3. Franja animada de servicios, sin distraer. Diagnóstico técnico, reparación especializada, mantenimiento preventivo y servicio a domicilio.
4. Portafolio visual: cuatro tarjetas de servicios, título, descripción corta, imagen y botón que preselecciona el servicio.
   - Reparación de neveras: evaluación de fallas, temperatura y funcionamiento.
   - Reparación de nevecones: revisión de doble puerta y refrigeración.
   - Electrónica inverter: evaluación de tarjetas, sensores y control electrónico.
   - Mantenimiento preventivo: revisión y limpieza del equipo.
5. Nosotros: imagen del mismo técnico, texto breve de atención profesional, diagnóstico y cotización previa. No afirmar hechos no confirmados.
6. Proceso: cuéntanos la falla → evaluamos el equipo → confirmas la reparación.
7. Contacto: llamada a acción y formulario de solicitud.
8. Pie de página minimalista y nota breve indicando que las imágenes son ilustraciones generadas con IA.

## 4. Dirección de arte y continuidad facial
Usa como referencia al hombre de la fotografía proporcionada y, preferiblemente, las imágenes finales aprobadas entregadas en assets. Preserva las proporciones visibles del rostro, gafas rectangulares oscuras, cabello corto peinado hacia arriba con canas en las sienes, sonrisa natural, edad aparente y tono de piel. No lo rejuvenezcas, cambies su identidad ni alteres drásticamente su apariencia. Usa un polo azul marino con un pequeño emblema cian de copo de nieve. No reproduzcas los globos ni el entorno de fiesta. Las escenas deben ser recreaciones publicitarias, no pruebas de trabajos reales.

### Prompt de imagen HERO
Fotografía comercial fotorrealista premium horizontal 16:9. Usar la fotografía facial aportada como referencia de identidad del mismo hombre. Técnico con gafas rectangulares, cabello corto peinado hacia arriba, canas en las sienes y sonrisa natural, polo azul marino con pequeño emblema cian de copo de nieve. Posicionarlo en el tercio derecho con un multímetro, junto a nevera nevecón moderna de acero inoxidable en un taller limpio. Iluminación industrial sutil azul y cian, rostro nítido. Dejar mitad izquierda oscura y libre para texto HTML. Sin letras, sin marca de agua, sin globos, sin alterar rasgos.

Ruta: assets/hero.png. Mantener la cara visible al adaptar a móvil, alineando el encuadre hacia la derecha.

### Prompt de imagen SERVICIOS
Hoja de contacto fotorrealista 2 columnas × 2 filas, cuatro paneles iguales, sin márgenes, divisiones decorativas ni texto, proporción global 4:3. Usar exactamente al mismo técnico del hero y de la referencia facial, con los mismos rasgos, gafas, peinado, uniforme y edad aparente.
- Arriba izquierda: revisa una nevera abierta con multímetro.
- Arriba derecha: inspecciona el panel de un nevecón de acero inoxidable.
- Abajo izquierda: diagnostica una tarjeta electrónica inverter en mesa técnica.
- Abajo derecha: realiza mantenimiento de un condensador de refrigerador.
Mostrar el rostro reconocible en cada escena; iluminación profesional y paleta azul, gris y blanco. No crear marcas de agua, señales de peligro o escenas caricaturescas.

Ruta: assets/services.png. Utilizar cada cuadrante mediante CSS background-size: 200% 200% y background-position: 0% 0%, 100% 0%, 0% 100%, 100% 100%. Alternativamente, si produces cuatro archivos independientes, usa sus rutas verificadas y object-fit: cover. No dependas de recursos remotos.

## 5. Interacción y animación
- Animación inicial suave (fade y desplazamiento).
- Hero con efecto magnético/parallax discreto en equipos con puntero fino; desactivado si prefers-reduced-motion.
- Franja de texto fluida con movimiento horizontal.
- Aparición progresiva de contenido al desplazarse; implementación fail-open: nunca ocultar imágenes o textos permanentemente cuando JavaScript no se ejecute o el observador falle.
- Tarjetas con hover leve; botones accesibles por teclado; foco visible; menú móvil operativo; enlaces ancla correctos.
- Respeta preferencias de reducción de movimiento.

## 6. Formulario y WhatsApp
- Diálogo accesible con nombre, servicio, marca/modelo opcional y descripción de falla.
- Validar campos obligatorios. Preparar el mensaje de solicitud con los datos; permitir edición y copia.
- Si el número oficial WA_NUMBER está configurado como dígitos con código internacional y es válido, habilita un enlace https://wa.me/NUMBER?text= con encodeURIComponent. El cliente decide enviar el mensaje.
- Si el número no está confirmado, no crear enlace ficticio: mostrar claramente que el contacto está pendiente y permitir copiar el texto.
- No usar servidor ni guardar datos personales de manera innecesaria.

## 7. Validación obligatoria
- Verifica que index.html, style.css, app.js y ambos PNG existen en el ZIP.
- Verifica las rutas CSS e imágenes y que la versión autónoma incluye ambos PNG como data URI válidos.
- Prueba extracción del ZIP, apertura sin conexión, navegación, formulario, preselección y copia.
- Verifica visualmente en móvil (~390 px), tablet (~768 px) y escritorio (~1440 px): rostro visible, ausencia de scroll horizontal, legibilidad y ninguna imagen rota.
- Verifica que el modo de reducción de movimiento funciona y que no hay errores JavaScript.
- Si no puedes efectuar alguna prueba visual real, informa cuáles quedan pendientes: no afirmes que se ejecutaron.
- Entrega resumen de archivos y explica cómo configurar WA_NUMBER. No publiques a terceros sin permiso del titular de la imagen y sin datos comerciales confirmados.

Objetivo final: página autónoma, sencilla, profesional y orientada a captar solicitudes reales de servicio técnico, con el rostro del mismo técnico como protagonista.
