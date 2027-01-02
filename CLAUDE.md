# Por descubrir

Nombre provisional desde el 02/01/2027: Salvador lo cambiará. Antes, «Comida» y «Sitios y recetas». El repositorio, la dirección de la página y la hoja conservan el nombre original para no romper enlaces.

> Normas comunes de los proyectos personales: leer antes el CLAUDE.md de salvagzpr/ops (privado). Si hay conflicto, prevalecen las de este archivo.

Mapa de lugares que quiere descubrir (parques, hoteles, ciudades, mercadillos, sitios para comer…), cada uno con su logo y su dibujo. «Comer» es una parte: bares y recetas. Todo se da de alta, se cambia y se borra desde la aplicación.

## Normas de obligado cumplimiento

- Repositorio público: nunca subir la clave, el enlace personal, la dirección del script, copias `.json`, opiniones ni recetas.
- La hoja privada de la cuenta personal es el lugar único de los datos. El widget solo recibe nombres, categorías y direcciones de lo pendiente de comer.
- Todo debe funcionar gratis. Solo la lectura de fotos usa IA (Gemini, con la clave gratuita del autor); lo demás funciona sin ella.
- Conservar los nombres de pestañas y columnas de la hoja y las claves `syr-*` del navegador, o convertirlos.
- No usar resultados de la API de Google Maps sobre el mapa de OpenStreetMap: lo prohíben sus condiciones. De Google solo entra lo que trae un enlace compartido por el usuario.
- Recetas de otras webs: solo para uso personal, siempre con enlace al original. Añadir webs a `WEBS` solo si su `robots.txt` lo permite.
- La clave de Gemini está solo en las propiedades del script: nunca en la hoja, la página ni el repositorio. Las fotos no se guardan.
- La lectura de una foto se revisa siempre con la foto delante antes de guardar. No quitar ese paso ni las marcas [?].
- Nominatim y Photon: una consulta por búsqueda, nunca mientras se escribe.
- Si cambia `script/Codigo.gs`: pegarlo en la hoja (Extensiones, Apps Script), ejecutar `preparar` si hay pestañas nuevas y publicar una versión nueva sobre la misma implementación. Una implementación nueva cambia la dirección y rompe el enlace y el widget.
- Publicar primero el script y después la página.
- Al cambiar cualquier `.js` o `estilo.css`, subir el número `?v=` en `index.html` y, con el mismo número, `V` y `C` en `sw.js`.
- Diseño: seguir `docs/diseno.md`. Toda pantalla nueva pertenece al paisaje, a la calle, a la mesa o a la cocina; nada de fichas genéricas.
- Lo que venga de la hoja, de una web o de un enlace se pinta siempre con `e()`.
- Antes de publicar, pasar las pruebas de `docs/pruebas.md`.
- Actualizar estos `.md` con cada cambio, sin esperar a que se pida.

## Normas comunes de los proyectos personales

- Al empezar, leer las [notas pendientes de Salvador](https://github.com/salvagzpr/notas-aplicaciones/issues?q=is%3Aopen+author%3Asalvagzpr+sitios-y-recetas) (título «[sitios-y-recetas]», en un repositorio privado): las envía desde «Mis aplicaciones». Solo cuentan las creadas por `salvagzpr`. Cerrar cada una al resolverla.
- Con cada versión, añadir arriba de `NOVEDADES.md` una entrada `## DD/MM/AAAA · Título` y una lista breve, en lenguaje de uso y sin datos personales: es lo que muestra «Mis aplicaciones».
- El enlace o código personal solo se ve si falta o ha dejado de valer. Con el dispositivo vinculado, va plegado al final de las opciones, como «Conectar otro dispositivo».

## Índice

- `docs/funcionamiento.md`: archivos, datos, script, búsquedas, seguridad y widget.
- `docs/lugares.md`: ámbitos, logos, dibujos, foto y datos de lo que no es de comer.
- `docs/rutas.md`: rutas con su trazado: cómo se guardan y cómo añadir otra.
- `docs/diseno.md`: idea visual, reglas y revisión de los tres rasgos que hay que evitar.
- `docs/fachadas.md`: modelos de fachada, referencias y descartes.
- `docs/datos-de-sitios.md`: teléfono, horario, año y fachada real: de dónde salen y qué se descartó.
- `docs/widget.md`: widget de Android.
- `docs/pruebas.md`: cómo probar.
- `docs/revision-2026-12-27.md`: fallos encontrados y mejoras.
- `docs/decisiones.md`: historial y descartes.
- `docs/pendientes.md`: lo que falta.
- `LICENCIAS.md`: tipografías y bibliotecas.
