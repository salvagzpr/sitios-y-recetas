# Funcionamiento

- `index.html`: estructura y estilos. `datos.js`: conexión con la hoja. `app.js`: todo lo demás. `sw.js` y `manifest.json`: instalación, uso sin cobertura y recepción de enlaces compartidos.
- **Guardado:** primero en el dispositivo y después en la hoja. Sin cobertura queda en cola. Si dos dispositivos cambian la misma ficha, gana el último en enviar.
- **Hoja:** pestañas «Sitios» y «Recetas», una fila por ficha. Las columnas se localizan por su cabecera: se pueden mover, no renombrar.

## Sitios

- Búsqueda por nombre en Photon (datos de OpenStreetMap), con preferencia por la zona que muestra el mapa.
- Lo que no esté en OpenStreetMap se trae compartiéndolo desde Google Maps o pegando el enlace. El script sigue el enlace corto y saca nombre, dirección y, si vienen, coordenadas. Con coordenadas pero sin dirección, la calle sale de Nominatim. Si no vienen, se busca el sitio en Photon y, si falla, la dirección en Nominatim: en ese caso la posición puede ser la de la calle.
- Si no hay posición, se toca en el mapa.
- El icono sale de las palabras de la categoría (`IC`).

## Recetas

- `buscar_`: consulta el buscador de las webs de `WEBS` (API de WordPress) y ordena por coincidencia del título.
- `leer_`: lee los datos estructurados `schema.org/Recipe`; si faltan o están incompletos, las listas con clase propia o las que siguen a los títulos «Ingredientes», «Preparación» o «Cómo hacer…». Sirve también para cualquier enlace pegado o compartido.
- Se guarda la versión original aparte, para compararla o recuperarla.
- **Raciones:** multiplica solo la cantidad con la que empieza cada ingrediente.
- **Compartir:** texto completo y un enlace que lleva la receta comprimida tras `#receta=`. Quien lo abre no necesita cuenta y no ve nada más. No incluye «Mis notas».

## Seguridad

- El script solo alcanza su hoja (`spreadsheets.currentonly`) y puede consultar webs externas (`script.external_request`).
- Con la clave (POST) se lee y se escribe todo. Quien tenga el enlace personal puede leer y cambiar los datos. Para anularlo, borrar la propiedad CLAVE, ejecutar `preparar` y después `verEnlace`.
- Sin clave (GET) se obtienen nombres, categorías y direcciones de lo pendiente, y nombres de recetas. Es lo que lee el widget. No permite escribir.

## Widget

«Sitios y recetas», de Android, en la aplicación Claude. Propone un sitio pendiente y una receta; «Otra idea» cambia la propuesta. Un toque abre la ficha en esta aplicación (`?id=`).
Su código no se guarda aquí porque contiene la dirección del script: está en el propio widget, en los artefactos de Claude.
