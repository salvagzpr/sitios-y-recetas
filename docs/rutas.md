# Rutas

Pedido por Salvador el 02/01/2027: guardar un recorrido que tenía escrito en una nota, descifrado y dibujado en el mapa, para repetirlo.

## Cómo funciona

- Una ruta es un lugar más, con ámbito `ruta`. Su posición es la salida.
- El recorrido va en la columna «Trazado (no editar)» (`ruta`), como línea codificada de Google y OSRM, con 5 decimales. `linea()`, en `js/calle.js`, la lee. Si está mal escrita, no se dibuja y el lugar sigue saliendo.
- Se pinta en el plano, con borde claro. Tocarla abre la etiqueta. «Ver ruta» (`verRuta`) la encuadra entera.
- «Google Maps» abre el enlace de la ficha, con puntos de paso, para seguirla.
- Las rutas no piden foto, teléfono ni horario.

## Añadir otra

Aún no se puede trazar desde la aplicación. Pasos:

1. Calcular el recorrido con OSRM (`router.project-osrm.org`, `geometries=polyline`), con puntos de paso sobre la propia carretera. Un punto fuera de ella crea desvíos falsos.
2. Simplificarlo (Douglas-Peucker, 12 m) y guardarlo en la columna.
3. Crear el enlace con `https://www.google.com/maps/dir/?api=1&origin=…&destination=…&waypoints=…`.

## Aprendido

- OSRM no evita solo los rodeos: sin puntos de paso lleva por la autovía.
- Para descifrar unas indicaciones escritas, lo más útil fueron las distancias de los carteles: se comparan con lo que queda de trazado desde cada cruce.
- Se usa OSRM público solo al preparar una ruta, nunca desde la aplicación.

## Prueba

`python3 pruebas/prueba_rutas.py carpeta_leaflet carpeta_capturas`
