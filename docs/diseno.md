# Diseño

Idea elegida por Salvador el 27/12/2026: tres escenas de una misma salida a comer. Desde el 02/01/2027 las precede el paisaje.

## El paisaje (mapa)

- El mismo plano de papel, con una banderola por lugar y el logo de su categoría. Abajo, un paseo con un dibujo por lugar; al fondo, sierra, lomas con olivos y un pueblo.
- La información del lugar tocado va en una etiqueta de viaje. Detalle en `docs/lugares.md`.

## La calle (sitios)

- Arriba, un plano de papel con pliegues y una banderola por sitio. Abajo, una calle de pueblo sevillano. El detalle, en `docs/fachadas.md`.
- La luz es la de la hora real. De noche se encienden los faroles; no hay neones.
- Un sitio visitado tiene la puerta abierta y luz dentro. El estado también se dice con texto.
- Al entrar en un sitio se ve la barra: botellero, jamones, grifos y mostrador.

## La mesa (recetas)

- Mantel de cuadros. Cada receta es un plato dibujado según su tipo, con una vajilla distinta. El nombre va en un papel roto.
- Lo aprendido va en notas adhesivas escritas a mano.

## La cocina de noche (cocinar)

- Fondo oscuro, letra luminosa grande, un paso por pantalla. Las llamas crecen con el avance.

## Piezas comunes

- Navegación: barra de tableros de madera, acero y pasamanos de latón, con campanilla de mostrador para añadir.
- Tipografías: Yeseva One (títulos), Alegreya Sans (texto), Kalam (notas a mano); Cinzel y Young Serif solo en toldos.
- Iconos dibujados para la aplicación (`ICO`).
- El movimiento explica: la calle avanza con el plano, el plato crece hasta su receta, la puerta se abre al visitar.

## Límites

- Respetar «reducir movimiento»: sin transiciones ni animaciones.
- Nada se anima de forma continua con la aplicación en segundo plano.
- Los botones miden al menos 44 px y el texto mantiene contraste sobre cualquier hora del cielo.

## Revisión de los tres rasgos que hay que evitar

Hecha el 27/12/2026 con capturas en tamaño móvil a las 14:00, 18:05 y 22:30, en 320 px y en ordenador.

- Fichas de bordes redondeados: ninguna. Los sitios son casas con fachada; las recetas, platos.
- Color fijo de fondo: no. Cielo por hora, mantel y papel con textura.
- Poco dinamismo: no. Paseo unido al plano, sorteo, cocina y transiciones entre vistas.
- Se mantienen con forma sencilla los formularios: ahí manda la legibilidad.
