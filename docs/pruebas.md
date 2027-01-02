# Pruebas

- Script: `node pruebas/prueba_script.js` (hoja y red simuladas).
- Página: `python3 pruebas/prueba.py copia.json carpeta_leaflet carpeta_capturas`. Necesita Playwright, Pillow y Chrome. `copia.json` se guarda desde la aplicación y no se sube. `carpeta_leaflet` es la carpeta `dist` del paquete `leaflet` 1.9.4.
- Lugares: `python3 pruebas/prueba_lugares.py carpeta_leaflet carpeta_capturas`. Lleva sus propios datos inventados.
- Rutas: `python3 pruebas/prueba_rutas.py carpeta_leaflet carpeta_capturas`.
- La página se prueba entera: altas, visitas, cierre con cambios, deshacer, raciones, cocina, foto, enlace caducado, sin conexión y pantallas de 320 a 1200 px.
- Tras un cambio de aspecto, mirar las capturas y repetir la revisión de `docs/diseno.md`.
- No comprueban que las webs de recetas, Photon, Nominatim o Google Maps sigan respondiendo igual: probarlo a mano tras cada cambio en el script.
