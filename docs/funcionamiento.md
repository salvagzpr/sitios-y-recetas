# Funcionamiento

- `index.html`: estructura. `estilo.css`: aspecto. `datos.js`: conexión con la hoja y cola de envíos.
- `js/dibujos.js`: iconos y platos (SVG generados). `js/fachadas.js`: casas, barra, mobiliario y horizonte. `js/reales.js`: fachadas que imitan la real. `js/lugares.js`: ámbitos, logos y dibujos del paisaje. `js/cielo.js`: hora y luz. `js/base.js`: ventanas, avisos y utilidades. `js/calle.js`: mapa y sitios. `js/mesa.js`: recetas. `js/cocina.js`: cocinar paso a paso. `js/app.js`: cambio de vista, opciones y arranque. Se cargan en ese orden y comparten variables globales.
- `sw.js` y `manifest.json`: instalación, uso sin cobertura y recepción de enlaces compartidos. `fuentes/`: tipografías propias, sin pedir nada a Google Fonts.
- **Guardado:** primero en el dispositivo y después en la hoja. Sin cobertura queda en cola. Si dos dispositivos cambian la misma ficha, gana el último en enviar.
- **Hoja:** pestañas «Sitios», «Recetas» y «Veces», una fila por ficha. Las columnas se localizan por su cabecera: se pueden mover, no renombrar.

## Sitios

- Búsqueda por nombre en Photon (datos de OpenStreetMap), con preferencia por la zona que muestra el mapa.
- Lo que no esté en OpenStreetMap se trae compartiéndolo desde Google Maps o pegando el enlace. El script sigue el enlace corto y saca nombre, dirección y, si vienen, coordenadas. Con coordenadas pero sin dirección, la calle sale de Nominatim. Si no vienen, se busca el sitio en Photon y, si falla, la dirección en Nominatim: en ese caso la posición puede ser la de la calle.
- Si no hay posición, se toca en el mapa.
- El icono, el color y la fachada salen de las palabras de la categoría (`TIPOS` en `js/dibujos.js`).
- La calle y el plano van unidos: al pasear por la calle se mueve el plano, y al tocar una banderola la calle va a ese bar. Un segundo toque abre la ficha.
- El dado propone un sitio pendiente. La lupa abre el callejero, con todos los sitios.
- Al dar de alta un sitio parecido a otro, avisa y ofrece verlo.

## Recetas

- `buscar_`: consulta el buscador de las webs de `WEBS` (API de WordPress) y ordena por coincidencia del título.
- `leer_`: lee los datos estructurados `schema.org/Recipe`; si faltan o están incompletos, las listas con clase propia o las que siguen a los títulos «Ingredientes», «Preparación» o «Cómo hacer…». Sirve también para cualquier enlace pegado o compartido.
- Los ingredientes repartidos en varias listas seguidas se suman. Si aun así faltan ingredientes o pasos, la aplicación lo avisa antes de guardar.
- Se guarda la versión original aparte, para compararla o recuperarla.
- **Raciones:** multiplica solo la cantidad con la que empieza cada ingrediente. Entiende fracciones, intervalos y el punto de los millares.
- **Cocinar paso a paso:** un paso por pantalla, pantalla encendida y temporizadores sacados de los tiempos que cita el paso. Los temporizadores suenan solo con la aplicación abierta.
- **Lista de la compra:** «Compartir lo que falta comprar» envía los ingredientes sin marcar.
- **Compartir:** texto completo y un enlace que lleva la receta comprimida tras `#receta=`. Quien lo abre no necesita cuenta y no ve nada más. No incluye «Mis notas».

## Recetas desde una foto

- Hasta cuatro páginas. Se reducen en el dispositivo a 2000 px y se envían al script (`foto_`), que las pasa a Gemini y recibe la receta en JSON.
- `ORDEN` pide copiar sin completar ni convertir, y marcar con [?] o [ilegible] lo que no se lea bien. Las lecturas dudosas se muestran aparte, junto a la foto, antes de guardar.
- `MODELOS`, en orden de uso: 3.6-flash (10 s), 3.5-flash-lite (0,4 s) y 3.8-flash (más de un minuto el 28/12/2026; por eso va el último). `RAPIDOS`, para los datos de sitios. Para volver a medir: operación `mide`. Si uno llega a su límite gratuito o se retira, se prueba el siguiente.
- La clave la escribe el usuario en la aplicación una vez y el script la comprueba pidiendo la lista de modelos, que responde al momento, y solo la rechaza si Google dice que no vale. La página no puede volver a leerla.
- En el uso gratuito, Google puede emplear lo enviado para mejorar sus productos: la aplicación lo avisa.

## Veces que se ha hecho

- Cada vez guarda fecha, valoración, resultado y qué cambiar.
- Los cambios sin incorporar salen arriba de la receta, en «Para la próxima vez». «Pasarlo a la receta» abre la edición con el cambio a la vista y, al guardar, lo da por incorporado.
- Al borrar una receta se borran sus veces. No se incluyen al compartir ni llegan al widget.

## Seguridad

- El script solo alcanza su hoja (`spreadsheets.currentonly`) y puede consultar webs externas (`script.external_request`).
- Con la clave (POST) se lee y se escribe todo. Quien tenga el enlace personal puede leer y cambiar los datos. Para anularlo, borrar la propiedad CLAVE, ejecutar `preparar` y después `verEnlace`.
- Sin clave (GET) se obtienen nombres, categorías y direcciones de lo pendiente, y nombres de recetas. Es lo que lee el widget. No permite escribir.

## Guardar sin perder nada

- El botón Atrás del móvil cierra la ventana abierta. Si hay cambios sin guardar, avisa y no la cierra.
- Al borrar un sitio, una receta o una vez, aparece «Deshacer».
- Cada petición tiene un tiempo límite. Si la clave deja de valer, se detienen los envíos y se pide el enlace nuevo; lo pendiente se conserva.
