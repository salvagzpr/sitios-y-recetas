# Datos y fachada real de cada sitio

Pedido por Salvador el 28/12/2026: que la fachada sea la del establecimiento y que la ficha dé el teléfono para reservar, el año de apertura y datos curiosos. Condición: automático, gratis, sin tarjeta y sin que él haga fotos.

## Columnas de la hoja «Sitios»

Teléfono, Web, Horario, Abierto desde, Curiosidad, Fuente de los datos y Fachada (no editar). `preparar` las añade si faltan.

## Búsqueda automática (`datos` en el script)

Al añadir un sitio, o con el botón de la ficha, que nombra lo que falta. Solo rellena lo vacío; la fachada, además, si la que hay es aproximada (`ia`) y llega una vista en foto (`mejorFachada`). Una fachada `foto` no se rehace sola: suele estar mirada a mano y la web del sitio daría una peor. Por este orden:

1. **OpenStreetMap** (Overpass), desde la página (`datosOSM`): teléfono, web, horario y año, del local con el mismo nombre a menos de 90 m.
2. **Encontrar su web**, si no consta y hay clave (`pista_`): Gemini propone hasta tres direcciones y solo vale la que, al abrirla, cita el nombre y la calle del sitio.
3. **Leer su web** (`suweb_`): portada y hasta dos páginas de contacto o historia. Con clave, Gemini extrae teléfono, horario, año, una curiosidad y la fachada si se ve en alguna de sus fotos (seis como máximo). El teléfono y el año se descartan si no están escritos en la web.

Sin clave de Gemini funcionan el paso 1 y, si hay web, el teléfono y el «desde 1965» del 3. Lo que no consta se deja vacío.

## Fachada

Es un JSON de rasgos: color del muro, ladrillo, plantas, balcones, zócalo, rótulo, toldo, puerta, hueco y terraza. `rasgos` (`js/reales.js`) y `rasgos_` (script) solo admiten colores y valores conocidos: nunca se pinta texto libre dentro del SVG, salvo el nombre corto, escapado.

Rasgos de detalle, opcionales (29/12/2026). Sin ellos, la fachada se dibuja como antes:

| Clave | Qué es |
|---|---|
| `pis` | Plantas altas, de arriba abajo, tres como máximo. Una letra por hueco: `v` ventana, `b` con balcón, `a` en arco, `r` con reja, `c` cierre acristalado, `.` nada. En mayúscula, persiana echada. |
| `baj` | Planta baja, de izquierda a derecha: `p` puerta, `e` escaparate, `g` persiana metálica, `v` ventana, `r` con reja, `t` portal, `a` arco, `m` muro. |
| `mar`, `per`, `fran` | Color de marcos, de persianas y de la franja entre plantas. |
| `pil`, `pb` | Pilares de toda la altura o solo de la planta baja. |
| `ala` | Color del edificio contiguo, si el bar ocupa dos. |
| `det` | Bloque de pisos detrás de un local de una planta. |
| `aire`, `sil`, `an` | Aparatos de aire, color de las sillas y ancho (180 a 300). |
| `rot.e`, `rot.a`, `rot.s`, `rot.p`, `rot.cen` | Letra (`palo`, `mano`), posición (`izq`, `der`, `centro`), segunda línea, disco de color y nombre en el faldón del toldo. |

El JSON no debe pasar de 500 caracteres: el widget lo recorta ahí. El script no pide a Gemini `ala`, `det`, `sil`, `an` ni los nuevos de `rot`: se ponen a mano.

- `o: "foto"`: vista en imágenes. La ficha lo dice.
- `o: "ia"`: aproximada, según descripciones. La ficha lo dice.
- Sin fachada: se usa una imaginada (`docs/fachadas.md`).

Para una fachada fiel de un sitio nuevo, pedir a Claude que la mire en Street View y rellene la columna.

## Primeros ocho sitios (28/12/2026)

- Fachada real en seis, vistas en Street View y en panorámicas de Google Maps. Faltan dos: uno sin dirección conocida y otro que ya no aparece en Google Maps.
- El año de apertura solo consta en uno. En los demás no se ha encontrado una fuente fiable. La fecha de alta de una empresa no vale como año de apertura.

## Segunda pasada (29/12/2026)

- Las seis fachadas, rehechas con Street View (imágenes de 2021 a 2026) y una panorámica de usuario de 2019. En el Baratillo y La Fábula, los coches y las sombrillas tapan parte de la planta baja: el orden de puerta y escaparates es aproximado. El rótulo del quiosco se conserva de la primera pasada: no se ha vuelto a ver.
- El sitio de la calle Macasta sigue sin fachada: su posición es aproximada y no se ha identificado el local.

## Comprobado con datos reales (28/12/2026)

- OpenStreetMap tiene pocos datos de estos bares: teléfono y horario solo de uno de los siete.
- La consulta a Overpass desde el script no da resultado; desde la página, sí. `osm_` sigue en el script como respaldo.
- Con la clave real, un bar conocido con web propia: teléfono, web, año y fachada en 15 s. Otro sin web localizable: nada. Es el límite de esta vía.
- Sin clave de Gemini, los sitios que no estén en OpenStreetMap se quedan casi siempre sin datos.

## Descartado

- **Gemini con búsqueda de Google:** no disponible con su clave gratuita (28/12/2026): los modelos 3.x devuelven 429 y los 2.5 ya no se ofrecen a usuarios nuevos (404). Con facturación, 5.000 al mes gratis y después se cobra.
- **Fotos de Google Places:** exigen cuenta de facturación con tarjeta (1.000 al mes gratis; después se cobran).
- **Panoramax:** cero fotos junto a los siete sitios con posición (consultado el 28/12/2026).
- **Mapillary:** sin fotos frente a los bares consultados en Triana, el Arenal y La Puebla del Río. Revisar si crece.
- **KartaView:** su servidor da un error de certificado.
- **Leer Google Maps o Street View desde el script:** sus condiciones no lo permiten.
