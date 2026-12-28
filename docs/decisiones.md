# Decisiones

- 26/12/2026. Origen: dos notas de Google Keep, una de recetas y otra de sitios para comer.
- 26/12/2026. Mismo sistema que «Cuaderno de campo»: página en GitHub, datos en hoja privada, nada en la nube de la empresa. Excepción aceptada: el widget está en la cuenta de Claude de la empresa y recibe solo nombres, categorías y direcciones.
- 26/12/2026. Descartada la API de Google Maps: exige tarjeta y sus condiciones no permiten mostrar sus resultados en otro mapa. En su lugar, OpenStreetMap y «Compartir» desde Google Maps.
- 26/12/2026. Descartada Cocina Casera: su `robots.txt` no permite consultar el buscador. TheMealDB, por ser en inglés.
- 26/12/2026. Descartado el menú propio en la hoja, para no pedir un tercer permiso de Google.
- 26/12/2026. Fotos de recetas con Gemini, el mismo sistema de «Inspiración». Descartado el reconocimiento de texto en el navegador (Tesseract): no sirve para manuscritos.
- 26/12/2026. Registro de veces en pestaña propia, para no mezclar lo aprendido con el texto de la receta.
- 26/12/2026. Petición de Salvador: con el dispositivo ya vinculado, el enlace personal no debe estar a la vista. Queda plegado al final, porque solo se usa para otro dispositivo.
- 27/12/2026. Rediseño completo, pedido por Salvador porque la primera versión incumplía la norma común de diseño. De tres propuestas eligió combinar las tres: calle, mantel y cocina de noche.
- 27/12/2026. `app.js` se reparte en `js/`, sin herramientas de compilación: cada mundo en su archivo.
- 27/12/2026. Platos y fachadas se dibujan por código. Descartadas las fotos de las webs de recetas como imagen principal: son ajenas, pesan y no existen en las recetas propias.
- 27/12/2026. El código del widget sí se guarda en `widget/`, con la dirección del script sustituida por un marcador.
- 28/12/2026. Icono rehecho según el diseño de la calle y la mesa: el rediseño del 27 había conservado el antiguo. Lleva `?v=` para que el móvil lo renueve.
- 28/12/2026. Fachadas rehechas como bares de pueblo sevillano, con fotos de Salvador y calles de La Puebla del Río como modelo. Ver `docs/fachadas.md`.
- 28/12/2026. Borrados, con el visto bueno de Salvador, el `app.js` antiguo de la raíz y las tipografías Bungee, Limelight y Shrikhand: ya no se usaban. Siguen en el historial de Git.
- 28/12/2026. La aplicación pasa a llamarse «Comida». El repositorio, la dirección y la hoja conservan el nombre, para no romper enlaces ni instalaciones.
- 28/12/2026. Datos y fachada real por sitio, sin servicios de pago. Ver `docs/datos-de-sitios.md`.
- 28/12/2026. Enlace personal con la página ya abierta: solo cambia lo que va tras #, no hay carga y no se recogía. `datos.js` recarga al recibirlo (`hashchange`) y cuando otra ventana se conecta por primera vez (`storage`). Mismo patrón que Wishlist.
