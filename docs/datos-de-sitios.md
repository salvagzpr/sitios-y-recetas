# Datos y fachada real de cada sitio

Pedido por Salvador el 28/12/2026: que la fachada sea la del establecimiento y que la ficha dé el teléfono para reservar, el año de apertura y datos curiosos. Condición: automático, gratis, sin tarjeta y sin que él haga fotos.

## Columnas de la hoja «Sitios»

Teléfono, Web, Horario, Abierto desde, Curiosidad, Fuente de los datos y Fachada (no editar). `preparar` las añade si faltan.

## Búsqueda automática (`datos` en el script)

Al añadir un sitio, o con «Buscar datos y fachada». Solo rellena lo vacío. Por este orden:

1. **OpenStreetMap** (Overpass), desde la página (`datosOSM`): teléfono, web, horario y año, del local con el mismo nombre a menos de 90 m.
2. **Gemini con búsqueda de Google**, si está la clave: lo mismo, una curiosidad y la fachada si alguna fuente la describe. Si no ha consultado fuentes, se descarta la respuesta.
3. **La web del propio sitio:** teléfono, «desde 1965» y, si su foto principal es la fachada, sus rasgos leídos con Gemini.

Sin clave de Gemini funcionan el paso 1 y la parte de texto del 3. Lo que no consta se deja vacío.

## Fachada

Es un JSON de rasgos: color del muro, ladrillo, plantas, balcones, zócalo, rótulo, toldo, puerta, hueco y terraza. `rasgos` (`js/reales.js`) y `rasgos_` (script) solo admiten colores y valores conocidos: nunca se pinta texto libre dentro del SVG, salvo el nombre corto, escapado.

- `o: "foto"`: vista en imágenes. La ficha lo dice.
- `o: "ia"`: aproximada, según descripciones. La ficha lo dice.
- Sin fachada: se usa una imaginada (`docs/fachadas.md`).

Para una fachada fiel de un sitio nuevo, pedir a Claude que la mire en Street View y rellene la columna.

## Primeros ocho sitios (28/12/2026)

- Fachada real en seis, vistas en Street View y en panorámicas de Google Maps. Faltan dos: uno sin dirección conocida y otro que ya no aparece en Google Maps.
- El año de apertura solo consta en uno. En los demás no se ha encontrado una fuente fiable. La fecha de alta de una empresa no vale como año de apertura.

## Comprobado con datos reales (28/12/2026)

- OpenStreetMap tiene pocos datos de estos bares: teléfono y horario solo de uno de los siete.
- La consulta a Overpass desde el script no da resultado; desde la página, sí. `osm_` sigue en el script como respaldo.
- Sin clave de Gemini, los sitios que no estén en OpenStreetMap se quedan casi siempre sin datos.

## Descartado

- **Fotos de Google Places:** exigen cuenta de facturación con tarjeta (1.000 al mes gratis; después se cobran).
- **Panoramax:** cero fotos junto a los siete sitios con posición (consultado el 28/12/2026).
- **Mapillary:** sin fotos frente a los bares consultados en Triana, el Arenal y La Puebla del Río. Revisar si crece.
- **KartaView:** su servidor da un error de certificado.
- **Leer Google Maps o Street View desde el script:** sus condiciones no lo permiten.
