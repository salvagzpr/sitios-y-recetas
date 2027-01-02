# Lugares por descubrir

Pedido por Salvador el 02/01/2027 (notas 34 y 35): que el restaurante deje de ser el centro. Un mapa con todo lo que le recomiendan o quiere ver, por categorías, con logos, y desde cada uno a Google Maps, a su web o a más información. Eligió «mapa arriba y paisaje dibujado abajo».

## Ámbitos

- `GRUPOS` en `js/lugares.js`: comer, verde, campo, playa, hotel, pueblo, mercado, monum, museo, mirador, tienda, ocio y otro. Cada uno con nombre, logo, colores y palabras que lo delatan.
- Se guarda en la columna «Ámbito» (`gr`). **Vacía significa comer**: así siguen valiendo los sitios anteriores sin tocar la hoja. No cambiar esas claves.
- La categoría («Tipo») sigue siendo texto libre: «Cascada», «Casa rural».
- Al dar de alta, el ámbito se adivina por la clase de OpenStreetMap (`OSM`) y, si no, por el nombre. Sin pista, hay que elegirlo.

## Pantallas

- **Mapa** (`vista='sitios'`): todo. Filtros por ámbito, con cuántos hay, y por descubierto o no.
- **Comer** (`bares` y `recetas`): la calle y la mesa de siempre. El rótulo de arriba pasa de una a otra y la aplicación recuerda en cuál estaba.
- Tocar un logo abre una etiqueta con Google Maps, web (o Wikipedia) y «Más». Un segundo toque abre la ficha.
- Los logos que se pisan se juntan en un montón con su número; al tocarlo, el mapa se acerca.
- «Solo mapa» recoge el paisaje. Se recuerda en el dispositivo (`syr-plano`).
- Al abrir se encuadra la zona con más lugares; al tocar «Todo» o un ámbito, todos, aunque estén en otro país.

## Dibujos

`DIB` tiene uno por ámbito, con variantes por palabras: cascada o cueva, casa rural, iglesia. Pisan la acera en y = 310 y llevan el nombre en un rótulo propio. Un lugar descubierto lleva un banderín.

## Foto y datos

- **Wikipedia** (`datosWiki`): foto, dos frases y enlace. El título ha de llevar las palabras del nombre y el artículo, coordenadas cercanas; si los dos dicen qué son, ha de ser lo mismo (`otraCosa` y, entre idiomas, `otroAmbito`). Si no está en la española, se busca en la francesa, la portuguesa y la inglesa, de las que no se toma el texto. Columnas «Foto» y «Wikipedia». Solo se cargan fotos de `upload` y `thumb.wikimedia.org` (la API pasó a dar las segundas).
- **OpenStreetMap**: web y horario, según el ámbito (`CLASES`).
- **Script** (`datos`): solo hoteles, museos, tiendas y ocio, para el teléfono y la web. No mira fotos de fachada.
- No se busca lo que no tiene sentido: una playa no tiene teléfono (`datosDe`).

## Descartado

- Fotos de Google: exigen tarjeta. Ver `datos-de-sitios.md`.
- Deducir el ámbito de la categoría, sin columna propia: una categoría inventada habría pasado a ser un bar.

## Comprobado con los servicios reales (02/01/2027)

Nueve lugares buscados desde la aplicación publicada, sin guardar: parque, castillo, dos pueblos (uno francés), playa, mirador y hotel, entre ellos. Ámbito, foto y artículo correctos salvo el mirador de San Nicolás, al que daba el artículo de la iglesia; corregido. Falta verlo en el móvil de Salvador.

## Primera carga real (02/01/2027)

Salvador pidió añadir los seis lugares de una nota suya y ver qué tal. Lo que salió:

- OpenStreetMap no tiene muchos hostales pequeños: con enlace de Google Maps entran bien, con ciudad y posición.
- Los nombres traducidos («Isla», «Cubierta de la base submarina») no siempre se encuentran: buscar en el idioma del lugar.
- Corregido: lugar sin colocar que no salía hasta recargar; ninguna foto se mostraba, porque Wikipedia las da ahora desde `thumb.wikimedia.org`; «Alcalá» se tomaba por una cala; etiqueta cortada en pantallas bajas; mapa en una rendija en ventanas bajas; resultados ajenos sin aviso.
- Los alojamientos pequeños se quedan sin teléfono ni web: ni OpenStreetMap ni el script los encuentran.
- Los tres alojamientos son los de Alcalá de Guadaíra: confirmado por Salvador.
