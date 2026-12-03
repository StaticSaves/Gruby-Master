# Gruby Master

Sitio estático en español para explorar comunidades de videojuegos, recorrer sus galerías de imágenes y añadir vistas previas de aportes en el navegador.

## Estructura

- `index.html`: portada y tarjetas de comunidades.
- `pages/`: galería, ayuda, información del proyecto, privacidad y guía para compartir.
- `assets/css/` y `assets/js/`: estilos y comportamiento del sitio.
- `assets/images/site/`: imágenes generales de marca.
- `assets/images/fandoms/`: imágenes ordenadas en una carpeta por videojuego.

## Comunidades

Blasphemous, Celeste, Hyper Light Drifter, Katana ZERO, Moonlighter, Pizza Tower, Rain World, Shovel Knight y Stardew Valley.

La información de cada galería y su lista de imágenes se mantiene en `assets/js/app.js`. Al añadir imágenes a una carpeta de juego, agrega también sus nombres exactos en la lista correspondiente para que aparezcan en la galería.

## Uso local

Abre `index.html` en un navegador o sirve la carpeta con cualquier servidor estático. El formulario de aportes solo crea una vista previa temporal en la página abierta; este proyecto no incluye backend, publicación remota ni almacenamiento persistente.