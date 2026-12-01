/* PLANTILLA DE PROYECTO (Personales o Universidad)
   1. Crea una carpeta en /proyectos, ej. proyectos/mi-proyecto/ con subcarpetas fotos/ y archivos/
   2. Copia este archivo ahí con el nombre proyecto.js y cambia los textos
   3. Agrega "mi-proyecto" en proyectos/lista.js */
PRISMA.proyecto({
  titulo: "Nombre del proyecto",
  categoria: "Personal",            // "Personal" o "Universidad"
  fecha: "2025",
  mes: 6,                           // mes del 1 al 12; en Universidad ordena de lo más reciente a lo más antiguo
  areas: ["Electrónica"],           // filtros de Universidad: Impresión 3D, Electrónica, Programación, Biomecánica, Control automático
  resumen: "Qué es y para qué sirve, en una o dos líneas.",
  contexto: [
    "Párrafo 1: el problema y la idea.",
    "Párrafo 2: cómo lo hiciste y qué aprendiste."
  ],
  componentes: ["Pieza impresa en PETG", "Tornillos M3 x 10 (4)"],
  especificaciones: { "Material": "PETG", "Altura de capa": "0.2 mm" },
  fotos: ["foto1.jpg"],             // en la carpeta fotos/; la primera es la portada
  videos: [
    { url: "https://youtu.be/XXXXXXXXXXX", titulo: "Ensamble", descripcion: "Descripción breve." }
  ],
  archivos: [{ nombre: "pieza.stl", descripcion: "Pieza principal" }],   // en la carpeta archivos/
  makerworld: "",
  borrador: true                    // bórrala cuando esté listo
});
