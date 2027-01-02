# Widget

> Sigue siendo el de comer, con el nombre «Comida». Los lugares de otro tipo no le llegan (`doGet`).

«Comida» (antes, «Sitios y recetas»), de Android, en la aplicación Claude. Propone un sitio por visitar y una receta; «Otra idea» cambia la propuesta y cada día cambia sola.

- **Dibujo:** un bar encalado con azotea, reja y zócalo de azulejos. El nombre va en un retablo o en un toldo rotulado, según el número de letras; el tipo y la ciudad, en el faldón. Una placa dice cuántos quedan y hay un farolillo de feria por cada uno, hasta donde caben. Delante, la barra de madera con el plato de la receta.
- **Luz:** amanecer, día, atardecer o noche, según la salida y la puesta del sol calculadas para Sevilla. De noche se encienden faroles y farolillos. Android puede retrasar el cambio.
- **Tamaños:** en el pequeño y en la franja solo cabe una propuesta: se alternan sitio y receta. Desde el mediano se ven las dos.
- **Toques:** la fachada abre el sitio y el plato abre la receta en la aplicación (`?id=`). El widget no escribe nada.
- **Datos:** lectura sin clave del script (GET) cada dos horas: nombres, categorías, direcciones, rasgos de la fachada y el número de visitados. Si un sitio tiene fachada real, el widget usa sus colores y su tipo de rótulo.

## Cambiarlo

- El código publicado está en los artefactos de Claude. `widget/widget.js` es una copia con `DIRECCION_DEL_SCRIPT` en lugar de la dirección real: no publicar esa copia tal cual.
- Leer primero lo publicado y compararlo con la copia; si difieren, manda lo publicado. Publicar siempre una versión del mismo widget, nunca otro.
- Conservar las claves del estado: `places`, `dishes`, `seen`, `skip`.
- Las palabras que asignan toldo y plato (`CLASES`, `dePlato`) repiten las de `js/dibujos.js`: cambiar ambas.

## Decisiones (27/12/2026)

- Rediseño pintado, con el mismo mundo que la aplicación.
- Retirada la lista de los demás sitios del tamaño grande: competía con el dibujo y la calle de la aplicación la sustituye.
- Retirado el botón de actualizar: los datos se cargan solos.
- 28/12/2026. Mismo cambio que en la aplicación: fuera neón, toldo de rayas y mantel de cuadros.
