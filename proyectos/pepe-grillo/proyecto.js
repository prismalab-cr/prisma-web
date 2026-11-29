/* Ficha de proyecto. Cambia los textos entre comillas.
   Fotos: súbelas a la carpeta "fotos" de este proyecto y escribe su nombre abajo.
   STL: súbelos a la carpeta "archivos" y escribe su nombre abajo. */
PRISMA.proyecto({
  titulo: "Pepe Grillo",
  categoria: "Catálogo",            // "Personal", "Universidad" o "Catálogo"
  fecha: "2026",
  resumen: "Pepe grillo el personaje de Disney",
  contexto: [
    "Pepe grillo es un personaje de Disney que aparece en la película Pinocho. Es un grillo que actúa como conciencia de Pinocho y le da consejos sobre cómo comportarse y tomar decisiones correctas. Es un personaje muy querido por los fans de Disney y ha aparecido en varias películas y series animadas.",
    "Puedes escribir varios párrafos, uno por cada línea entre comillas."
  ],
  componentes: [
    "Pieza impresa en PETG",
    "Tornillos M3 x 10 (4)",
    "Insertos térmicos M3 (4)"
  ],
  especificaciones: {
    "Material": "PETG",
    "Proceso": "FDM",
    "Altura de capa": "0.2 mm",
    "Tiempo de impresión": "3 h"
  },
  fotos: ["descarga.jpg"],          // ej. ["foto1.jpg", "foto2.jpg"]
  videos: [{ url: "https://www.youtube.com/y2hODaA-HRk", titulo: "Video de prueba", descripcion: "Descripción breve del video." }],          // ej. [{ url: "https://youtu.be/XXXX", titulo: "Ensamble", descripcion: "Cómo se arma." }]
  archivos: [{ nombre: "descarga.stl", descripcion: "Pieza principal" }],       // ej. [{ nombre: "soporte.stl", descripcion: "Pieza principal" }]
  github: "",         // ej. "https://github.com/usuario/proyecto"
  makerworld: "https://makerworld.com/es/models/3354693-customizable-christmas-ornaments?from=recommend#profileId-3840004",     // ej. "https://makerworld.com/es/models/123456"
      // quita esta línea (o pon false) cuando el proyecto esté listo
});
