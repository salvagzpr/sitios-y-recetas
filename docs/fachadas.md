# Fachadas

Pedido por Salvador el 28/12/2026: que la calle parezca de bares andaluces, no de dibujo genérico. Código en `js/fachadas.js`.

## Referencias

- Tres fotos suyas: un bar con el nombre rotulado en un toldo burdeos, postes blancos y sillas de terraza; otro con toldo claro bajo un balcón corrido y puertas de madera; y una barra de tableros de madera, acero y pasamanos de latón.
- Calles de La Puebla del Río vistas en Google Street View (imágenes de septiembre de 2026): Gañanes, Aperadores, Huerta, Miguel Hernández y Gustavo Adolfo Bécquer.
- Las fotos no se guardan en el repositorio: son solo modelo.

## Rasgos tomados

- Cal blanca o crema; algún paño de ladrillo claro.
- Molduras albero, almagra o piedra. Guardapolvo curvo sobre las ventanas.
- Rejas de forja con nudos; balcones con gitanillas; persianas de esparto.
- Zócalos de piedra, ladrillo, azulejo o almagra.
- Azotea con pretil, pilares, baranda y antena.
- Naranjos en alcorque de ladrillo y farolas fernandinas. Al fondo, casas bajas, torre y palmeras.

## Los cuatro modelos

- `casa`: balcón corrido y toldo claro con el nombre en mayúsculas.
- `retablo`: una planta y el nombre en un panel de azulejos.
- `toldo`: toldo de color rotulado, postes y veladores. Los bares con terraza son siempre de este modelo.
- `cal`: dos plantas y chapa pintada.

El modelo se alterna según el orden de alta (`fachada(s, orden)`), para que no se repitan seguidos. El resto sale del identificador y no cambia entre visitas.

## Descartado

- Rótulos de neón y toldos de rayas: parecían de bar americano o italiano.
- Dibujar cada bar como es en realidad: exigiría una foto y un dibujo por sitio.

## Fachadas reales: por qué se rehicieron (29/12/2026)

Salvador no apreciaba el cambio en la calle. Dos causas: el botón no rehace una fachada que ya existe, y las reales compartían plantilla (tres ventanas iguales por planta, los mismos huecos abajo, la misma letra), de modo que solo variaba el color. Ahora cada hueco se describe por separado (`pis`, `baj`). En las fachadas con detalle no se añaden adornos inventados (farolillo, barril, pizarra, gitanillas) ni el tipo de cocina bajo el nombre.
