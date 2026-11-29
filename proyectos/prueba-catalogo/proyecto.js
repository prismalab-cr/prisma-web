/* Ficha de proyecto. Cambia los textos entre comillas.
   Fotos: súbelas a la carpeta "fotos" de este proyecto y escribe su nombre abajo.
   STL: súbelos a la carpeta "archivos" y escribe su nombre abajo. */
PRISMA.proyecto({
  titulo: "Prueba de catálogo",
  categoria: "Personal",            // "Personal", "Universidad" o "Impresión"
  fecha: "2025",
  resumen: "Perro waton",
  contexto: [
    "solo un perro waton",
    "waton"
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
  fotos: ["f1e69fdc3946f0bd1ee41946dd5d1513.jpg"],          // ej. ["foto1.jpg", "foto2.jpg"]
  videos: [],         // YouTube: ["https://youtu.be/XXXX"]  o mp4 corto en la carpeta fotos: ["video.mp4"]
  archivos: [],       // ej. [{ nombre: "soporte.stl", descripcion: "Pieza principal" }]
  github: "",         // ej. "https://github.com/usuario/proyecto"
  makerworld: "",     // ej. "https://makerworld.com/es/models/123456"
  borrador: false      // quita esta línea (o pon false) cuando el proyecto esté listo
});
