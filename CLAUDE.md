# Sitios y recetas

Dos partes: sitios para comer (mapa, por visitar, visitados con opinión) y recetas (buscar, modificar, compartir). Todo se da de alta, se cambia y se borra desde la aplicación.

## Normas de obligado cumplimiento

- Repositorio público: nunca subir la clave, el enlace personal, la dirección del script, copias `.json`, opiniones ni recetas.
- La hoja privada de la cuenta personal es el lugar único de los datos. El widget solo recibe nombres, categorías y direcciones de lo pendiente.
- Todo debe funcionar gratis. Solo la lectura de fotos usa IA (Gemini, con la clave gratuita del autor); lo demás funciona sin ella.
- Conservar los nombres de pestañas y columnas de la hoja y las claves `syr-*` del navegador, o convertirlos.
- No usar resultados de la API de Google Maps sobre el mapa de OpenStreetMap: lo prohíben sus condiciones. De Google solo entra lo que trae un enlace compartido por el usuario.
- Recetas de otras webs: solo para uso personal, siempre con enlace al original. Añadir webs a `WEBS` solo si su `robots.txt` lo permite.
- La clave de Gemini está solo en las propiedades del script: nunca en la hoja, la página ni el repositorio. Las fotos no se guardan.
- La lectura de una foto se revisa siempre con la foto delante antes de guardar. No quitar ese paso ni las marcas [?].
- Nominatim y Photon: una consulta por búsqueda, nunca mientras se escribe.
- Si cambia `script/Codigo.gs`: pegarlo en la hoja (Extensiones, Apps Script), ejecutar `preparar` si hay pestañas nuevas y publicar una versión nueva sobre la misma implementación. Una implementación nueva cambia la dirección y rompe el enlace y el widget.
- Publicar primero el script y después la página.
- Al cambiar `app.js` o `datos.js`, subir el número `?v=` en `index.html`; si cambian los archivos fijos, también `C` en `sw.js`.
- Antes de publicar, pasar las pruebas de `docs/pruebas.md`.
- Actualizar estos `.md` con cada cambio, sin esperar a que se pida.

## Índice

- `docs/funcionamiento.md`: archivos, datos, script, búsquedas, seguridad y widget.
- `docs/pruebas.md`: cómo probar.
- `docs/decisiones.md`: historial, descartes y pendientes.
