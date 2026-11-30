/* PLANTILLA DE PRODUCTO DEL CATÁLOGO
   Igual que un proyecto: carpeta en /proyectos, este archivo como proyecto.js y su nombre en proyectos/lista.js.
   En la web aparece en la pestaña "Catálogo" con el botón "Consultar por WhatsApp". */
PRISMA.proyecto({
  titulo: "Nombre del producto",
  categoria: "Catálogo",
  tipo: "Llaveros",                 // filtro dentro del catálogo: Llaveros, Figuras, Decoración, Soportes, Juegos (o uno nuevo)
  resumen: "Descripción corta para la tarjeta.",
  precio: "₡5 000",                 // o déjalo "" para que diga "Precio a consultar"
  contexto: ["Descripción completa: medidas, colores disponibles, tiempo de entrega."],
  especificaciones: { "Material": "PLA", "Medidas": "10 × 8 × 5 cm", "Colores": "Negro, blanco, naranja" },
  fotos: ["foto1.jpg"],
  videos: [],
  hechoPor: "",                     // ej. "Andrés" si lo hace tu amigo
  whatsapp: ""                      // número de quien vende si NO eres tú, ej. "50688887777"; vacío = tu WhatsApp
});
