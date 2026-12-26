# Pruebas

- Script: `node pruebas/prueba_script.js` (hoja y red simuladas).
- Página: `python3 pruebas/prueba.py copia.json carpeta_leaflet carpeta_capturas`. Necesita Playwright, Pillow y Chrome. `copia.json` se guarda desde la aplicación y no se sube. `carpeta_leaflet` es la carpeta `dist` del paquete `leaflet` 1.9.4.
- No comprueban que las webs de recetas, Photon, Nominatim o Google Maps sigan respondiendo igual: probarlo a mano tras cada cambio en el script.
