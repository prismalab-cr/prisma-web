/* Prótesis modular de dedo índice
   Proyecto final del Laboratorio de Elementos de Biomecánica (ULACIT, Ingeniería Biomédica, diciembre 2024). */
PRISMA.proyecto({
  titulo: "Prótesis modular de dedo índice",
  categoria: "Universidad",
  tipo: "Diseño 3D",
  fecha: "2024",
  mes: 12,
  areas: ["Biomecánica", "Impresión 3D"],
  resumen: "Prótesis mecánica de dedo índice impresa en 3D, hecha de cinco piezas que encajan sin tornillos y se pueden reemplazar una por una si se dañan.",
  contexto: [
    "La pérdida de un dedo es una de las amputaciones más frecuentes en accidentes laborales, sobre todo en fábricas. El dedo índice interviene en casi todas las tareas diarias, y perderlo afecta el trabajo y la autonomía de la persona.",
    "La idea fue una prótesis mecánica que se pueda imprimir en 3D y que sea modular: si una pieza se rompe, se imprime solo esa y no hay que comprar la prótesis completa. Se diseñó siguiendo el proceso de biodiseño, desde la identificación de la necesidad hasta la generación y selección del concepto.",
    "Se partió de una maqueta en 2D para probar el mecanismo y se tomaron medidas reales de un dedo índice: unos 8 cm de largo y 2 cm de ancho. Las piezas se modelaron en Autodesk Fusion 360 con uniones de encaje, aprovechando la flexibilidad del filamento, para que solo haya que imprimir, ensamblar y usar.",
    "Tiene tres falanges (proximal, medial y distal) y dos distribuidores de movimiento. Al mover la palanca que apoya en la mano, el movimiento pasa a la pieza medial y de ahí a la proximal y la distal, así que todo el dedo se flexiona y se extiende a la vez, como uno real. Los bordes son redondeados para evitar roces.",
    "El prototipo se imprimió en ABS en una Bambu Lab A1, en cerca de 1,1 horas. Dos conexiones quedaron con poca precisión al limpiar los soportes, así que como mejora quedó reforzar las esquinas de la pieza medial con un nervio y ajustar las tolerancias de los pines.",
    "Según la FDA, un dispositivo así se ubica en la Clase I por su bajo riesgo. Es un proyecto académico en equipo de cinco estudiantes, no un dispositivo médico certificado."
  ],
  componentes: [
    { nombre: "Pieza proximal", funcion: "Base que se apoya sobre el muñón y sostiene el resto del dedo." },
    { nombre: "Pieza medial", funcion: "Falange del medio; recibe el movimiento de la palanca y lo pasa a las demás." },
    { nombre: "Pieza distal", funcion: "Punta del dedo, con una ranura que ahorra material y tiempo de impresión." },
    { nombre: "Distribuidor de movimiento proximal-distal", funcion: "Une la pieza proximal con la distal para que se muevan juntas." },
    { nombre: "Distribuidor de movimiento mano-medial", funcion: "Palanca que se apoya en la mano y mueve la pieza medial para flexionar o extender el dedo." }
  ],
  especificaciones: {
    "Curso": "Laboratorio de Elementos de Biomecánica, ULACIT",
    "Piezas": "5, con uniones de encaje y sin tornillos",
    "Medidas de referencia": "8 cm de largo y 2 cm de ancho",
    "Movimiento": "Flexión y extensión simultáneas",
    "Diseño": "Autodesk Fusion 360",
    "Impresión": "ABS en Bambu Lab A1, unas 1,1 h",
    "Clasificación FDA": "Clase I (bajo riesgo)"
  },
  fotos: [
    { foto: "ensamble-final.webp", texto: "Ensamble final de las cinco piezas en Fusion 360" },
    { foto: "ensamble-impreso.webp", texto: "Prótesis de dedo índice impresa y ensamblada" },
    { foto: "piezas-impresas.webp", texto: "Las cinco piezas recién impresas en 3D" },
    { foto: "diagrama-explosion.webp", texto: "Diagrama de explosión con la lista de piezas" },
    { foto: "pieza-proximal.webp", texto: "Pieza proximal con su base redonda" },
    { foto: "pieza-medial.webp", texto: "Pieza medial con los puntos de unión" },
    { foto: "pieza-distal.webp", texto: "Pieza distal, la punta del dedo" },
    { foto: "distribuidor-proximal-distal.webp", texto: "Distribuidor de movimiento entre la pieza proximal y la distal" },
    { foto: "distribuidor-mano-medial.webp", texto: "Palanca que transmite el movimiento de la mano a la pieza medial" },
    { foto: "maqueta-2d.webp", texto: "Primera maqueta en 2D para probar el mecanismo" }
  ],
  videos: [],
  archivos: []
});
