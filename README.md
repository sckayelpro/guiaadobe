# Mis guías de After Effects

Sitio estático (HTML + CSS + JS, sin dependencias ni build).

## Probar en local
Abre `index.html` con doble clic, o ejecuta `npx serve`.

## Publicar en Vercel
- **Sin cuenta de GitHub:** arrastra esta carpeta a https://vercel.com/new (o `npx vercel`).
- **Con GitHub:** sube la carpeta y impórtala en Vercel. Framework: *Other*. Sin comando de build.

## Cómo añadir contenido
1. Abre el sitio y pulsa **✏️ Editar**. Crea guías, pasos y pega capturas (`Ctrl+V`).
2. Tus cambios se guardan en ese navegador como borrador (solo tú los ves).
3. Para publicarlos: botón **⬇️ Descargar guides.js**, reemplaza `data/guides.js` y vuelve a desplegar.

Las capturas se reducen y se guardan dentro de `guides.js`. Si el archivo crece mucho, guarda las imágenes en `img/` y escribe su ruta (por ejemplo `"img/paso1.png"`) en el campo `img` de cada paso.

## Formato en los pasos
`**negrita**`, `` `código` ``, líneas con `- ` para listas y `> ` para un consejo.
