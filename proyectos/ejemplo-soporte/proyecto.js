/* Ficha de proyecto. Cambia los textos entre comillas.
   Fotos: súbelas a la carpeta "fotos" de este proyecto y escribe su nombre abajo.
   STL: súbelos a la carpeta "archivos" y escribe su nombre abajo. */
PRISMA.proyecto({
  titulo: "Proyecto de ejemplo: soporte modular",
  categoria: "Personal",            // "Personal", "Universidad" o "Catálogo"
  fecha: "2025",
  resumen: "Texto de ejemplo. Escribe aquí en una o dos líneas qué es la pieza y para qué sirve.",
  contexto: [
    "Texto de ejemplo. Cuenta el problema que querías resolver, cómo lo diseñaste y qué aprendiste.",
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
  fotos: [],          // ej. ["foto1.jpg", "foto2.jpg"]
  videos: [],         // ej. [{ url: "https://youtu.be/XXXX", titulo: "Ensamble", descripcion: "Cómo se arma." }]
  archivos: [],       // ej. [{ nombre: "soporte.stl", descripcion: "Pieza principal" }]
  github: "",         // ej. "https://github.com/usuario/proyecto"
  makerworld: "",     // ej. "https://makerworld.com/es/models/123456"
  borrador: true      // quita esta línea (o pon false) cuando el proyecto esté listo
});
