# Web de PRISMA Lab: cómo editarla

La web no necesita instalar nada. Son archivos simples que puedes editar desde GitHub en el navegador.

## Dónde está cada cosa

| Quiero cambiar... | Archivo |
|---|---|
| Frase de inicio, Sobre mí, redes y correos (WhatsApp, Instagram, LinkedIn, GitHub, MakerWorld, correo PRISMA y personal) | `sitio.js` |
| Qué proyectos aparecen y en qué orden | `proyectos/lista.js` |
| Textos, fotos, videos y STL de un proyecto | `proyectos/<carpeta>/proyecto.js` |

No necesitas tocar `index.html`, `css/` ni `js/`.

## Las tres pestañas

La sección de trabajos tiene tres pestañas: **Personales**, **Universidad** y **Catálogo**. Cada elemento aparece en la pestaña que diga su `categoria`: `"Personal"`, `"Universidad"` o `"Catálogo"`.

- Plantilla para proyectos: `plantillas/proyecto.js`
- Plantilla para productos del catálogo: `plantillas/catalogo.js` (precio, quién lo hace y botón "Consultar por WhatsApp" con el nombre del producto ya escrito). Si el producto es de otra persona, pon su número en `whatsapp` y le llegará a ella.

## Agregar un proyecto nuevo

1. Crea una carpeta en `proyectos/`, por ejemplo `proyectos/brazo-robotico/` (minúsculas, sin espacios ni tildes).
2. Copia dentro `plantillas/proyecto.js` (o `plantillas/catalogo.js` para el catálogo) con el nombre `proyecto.js` y cambia los textos.
3. Sube las fotos a `proyectos/brazo-robotico/fotos/` y los STL a `proyectos/brazo-robotico/archivos/`.
4. En `proyecto.js` escribe los nombres:
   ```js
   fotos: ["frente.jpg", "detalle.jpg"],
   videos: [{ url: "https://youtu.be/XXXXXXXXXXX", titulo: "Ensamble", descripcion: "Cómo se arma" }],
   archivos: [{ nombre: "brazo.stl", descripcion: "Pieza principal" }],
   makerworld: "https://makerworld.com/es/models/123456",
   github: "https://github.com/usuario/brazo",
   ```
5. Agrega `"brazo-robotico"` en `proyectos/lista.js`.
6. Cuando esté listo, quita la línea `borrador: true`.

La primera foto de la lista es la portada del proyecto.

## Consejos

- Fotos: JPG de unos 1600 px de ancho, fondo limpio, luz natural. Pesan menos de 500 KB.
- Videos: súbelos a YouTube (o un mp4 corto en la carpeta fotos) (puede ser "no listado") y pega el enlace. GitHub no acepta archivos de más de 100 MB.
- Cuida las comas y comillas: cada línea termina en coma y los textos van entre comillas `"..."`.
- Para probar en tu compu, abre `index.html` con doble clic.

## Logo

- `assets/logo-mark.svg`: el logo vectorizado (solo el símbolo, naranja, sin fondo). Se usa en la pantalla de carga y como icono de la pestaña.
- `assets/logo-header.png` y `assets/logo-header-dark.png`: logo con nombre para el menú y el pie (versión clara y oscura), 720 × 84 px, fondo transparente.
- `assets/logo.png`: icono cuadrado de 512 × 512 px.

Si cambias el logo, reemplaza esos archivos con el mismo nombre y tamaño.

## Si un cambio no se ve

GitHub Pages tarda 1 o 2 minutos en publicar y el navegador guarda copias viejas. Recarga con Ctrl + Shift + R (en celular, abre la web en una pestaña privada). Si cambiaste `css/style.css` o `js/app.js`, sube también el número después de `?v=` en `index.html`.

## Enlaces directos con foto (WhatsApp)

Cada proyecto y producto tiene su enlace directo: `prismalabcr.com/p/<carpeta>/`. Al compartirlo, WhatsApp muestra la primera foto y el nombre.
GitHub crea esas páginas solo cada vez que cambias algo en `proyectos/` (carpeta `p/`, no la edites a mano).
El botón "Consultar por WhatsApp" ya incluye ese enlace en el mensaje.

## Animación del inicio

La pieza flota suave. Al pasar el mouse o tocarla aparecen los datos y la boquilla dibuja una espiral hasta el centro. Se ajusta en `sitio.js`, en `animacion`: forma (`"cuadrado"` o `"circulo"`), anillos, tamaño, segundos, flotar y sonido (`true` o `false`).

## Google y buscadores (SEO)

No tienes que hacer nada al agregar proyectos: GitHub regenera solo `index.html` (textos y lista de trabajos), `sitemap.xml`, `llms.txt` y las páginas `/p/<carpeta>/` con los datos para Google.
- Si algún día tienes un local fijo, pon la ciudad en `ubicacion` dentro de `sitio.js`.
- Si cambias textos en tu compu, puedes correr `node scripts/generar-paginas.js` para ver el resultado antes de subir.
- Después de que GitHub actualice estos archivos, haz `git pull` antes de tu siguiente cambio.

## Filtro dentro del Catálogo

Cada producto del catálogo tiene un campo `tipo` en su `proyecto.js`: `"Llaveros"`, `"Figuras"`, `"Decoración"`, `"Soportes"` o `"Juegos"`. Si escribes un tipo nuevo, aparece solo como filtro al final.
