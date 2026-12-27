# Widget

«Sitios y recetas», de Android, en la aplicación Claude. Propone un sitio por visitar y una receta; «Otra idea» cambia la propuesta y cada día cambia sola.

- **Dibujo:** la fachada del sitio, con el rótulo, el tipo y la ciudad en el toldo y una placa con los que quedan. Delante, la mesa con el plato de la receta. Hay un banderín por cada sitio pendiente, hasta donde caben.
- **Luz:** amanecer, día, atardecer o noche, según la salida y la puesta del sol calculadas para Sevilla. De noche el rótulo es de neón. Android puede retrasar el cambio.
- **Tamaños:** en el pequeño y en la franja solo cabe una propuesta: se alternan sitio y receta. Desde el mediano se ven las dos.
- **Toques:** la fachada abre el sitio y el plato abre la receta en la aplicación (`?id=`). El widget no escribe nada.
- **Datos:** lectura sin clave del script (GET) cada dos horas: nombres, categorías, direcciones y el número de visitados.

## Cambiarlo

- El código publicado está en los artefactos de Claude. `widget/widget.js` es una copia con `DIRECCION_DEL_SCRIPT` en lugar de la dirección real: no publicar esa copia tal cual.
- Leer primero lo publicado y compararlo con la copia; si difieren, manda lo publicado. Publicar siempre una versión del mismo widget, nunca otro.
- Conservar las claves del estado: `places`, `dishes`, `seen`, `skip`.
- Las palabras que asignan toldo y plato (`CLASES`, `dePlato`) repiten las de `js/dibujos.js`: cambiar ambas.

## Decisiones (27/12/2026)

- Rediseño pintado, con el mismo mundo que la aplicación.
- Retirada la lista de los demás sitios del tamaño grande: competía con el dibujo y la calle de la aplicación la sustituye.
- Retirado el botón de actualizar: los datos se cargan solos.
