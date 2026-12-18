/* RestCue: férula volar de muñeca
   Proyecto final de Diseño Biomédico (ULACIT, Ingeniería Biomédica, diciembre 2026).
   Pendiente: subir los STL de las tallas S, M y L a archivos/ y agregarlos abajo. */
PRISMA.proyecto({
  titulo: "RestCue: férula volar de muñeca",
  categoria: "Universidad",
  tipo: "Dispositivo médico",
  fecha: "2026",
  areas: ["Biomecánica", "Impresión 3D"],
  resumen: "Férula de muñeca paramétrica en tres tallas, de PA12 con forro de silicona médica, ventilada y validada con elementos finitos.",
  contexto: [
    "Proyecto final del curso de Diseño Biomédico. El objetivo fue una férula volar que sostenga la muñeca en extensión funcional de 25°, que se pueda fabricar con impresión 3D y que cumpla un IOVV de 27 requisitos medibles: posición, resistencia, ventilación, masa, tallas, materiales, etiquetado e instrucciones de uso.",
    "Todo el modelo es paramétrico en Autodesk Fusion, así que las tallas S, M y L salen del mismo archivo. La carcasa es de PA12 impreso por MJF (HP 3D HR), con 3,5 mm de pared y un refuerzo palmar de 3 mm. El forro es de silicona ELASTOSIL P 7600 colada sobre la carcasa. Se sujeta con tres correas de Velfoam con velcro en todo el largo y un pasador de PETG en dos piezas.",
    "Cada versión resolvió un problema medido. La V01, con 3 mm de pared y hexágonos en la palma, daba un factor de seguridad de 0,21. Al quitar las perforaciones de la palma, agregar el refuerzo palmar y hacer la transición entre muñeca y antebrazo con un barrido sin escalones, la V11 llega a un factor de seguridad de 2,19, con 21,0 MPa de Von Mises máximo bajo un momento de 5 N·m.",
    "La ventilación son 33 hexágonos alineados en la carcasa y en la silicona, con 26,5 % de área abierta y fuera de la zona crítica. Después de imprimir el prototipo en PETG, en la V11 se abrió hacia fuera el extremo del lado del pulgar (alivio de 60° con redondeo de 1 mm) y se volvió a comprobar con FEA.",
    "Al cierre cumple 9 de los 27 requisitos en diseño y simulación. Otros 10 quedan en mejora (masa de la talla L, fatiga, costo, molde de silicona, empaque y trazabilidad, entre otros) y 8 necesitan pruebas con usuarios. El siguiente paso es definir el espesor de cada talla en lugar de escalar la talla M.",
    "Proyecto en equipo de seis estudiantes; es un prototipo académico y no un dispositivo médico."
  ],
  componentes: [
    { nombre: "Carcasa de PA12 (MJF)", funcion: "Estructura de 3,5 mm con refuerzo palmar de 3 mm. 76,2 g en talla M." },
    { nombre: "Forro de silicona ELASTOSIL P 7600", funcion: "Capa de contacto con la piel, colada sobre la carcasa con primer G 790. 35,8 g." },
    { nombre: "Tres correas de Velfoam con velcro", funcion: "Sujetan antebrazo, muñeca y mano, con ajuste en todo el largo. 9,7 g." },
    { nombre: "Pasador de PETG en dos piezas", funcion: "Cabeza y vástago impresos en una Bambu Lab A1. 0,3 g." },
    { nombre: "33 hexágonos de ventilación", funcion: "Alineados en carcasa y silicona para dejar respirar la piel." }
  ],
  especificaciones: {
    "Curso": "Diseño Biomédico, ULACIT",
    "Equipo": "6 estudiantes",
    "Software": "Autodesk Fusion (CAD paramétrico y FEA)",
    "Material": "PA12 (48 MPa, 1,7 GPa) y silicona médica",
    "Proceso": "MJF para producción, PETG en FDM para el prototipo",
    "Extensión de muñeca": "25°",
    "Tallas": "S, M y L (muñeca de 14 a 20 cm)",
    "Masa talla M": "121,9 g (límite 150 g)",
    "Medidas talla M": "100,5 × 230,1 × 82 mm",
    "FEA a 5 N·m": "FS 2,19 · 21,0 MPa · 7,2 mm (≈ 1,8°)",
    "Ventilación": "26,5 % (33 hexágonos)",
    "IOVV": "9 de 27 requisitos cumplidos"
  },
  fotos: [
    { foto: "render-v10.webp", texto: "Render de la férula RestCue con sus tres correas" },
    { foto: "conjunto-v11.webp", texto: "Ensamble final V11: carcasa, forro de silicona, correas y pasador" },
    { foto: "vista-lateral.webp", texto: "Vista lateral con la muñeca en 25° de extensión" },
    { foto: "vista-superior.webp", texto: "Vista superior con los hexágonos de ventilación" },
    { foto: "render-correas.webp", texto: "Render con las correas de Velfoam y el pasador de PETG" },
    { foto: "carcasa-pa12.webp", texto: "Carcasa de PA12 con refuerzo palmar" },
    { foto: "forro-silicona.webp", texto: "Forro de silicona médica con los hexágonos alineados" },
    { foto: "fea-von-mises.webp", texto: "FEA a 5 N·m: tensión de Von Mises, máximo 21,0 MPa" },
    { foto: "fea-factor-seguridad.webp", texto: "FEA a 5 N·m: factor de seguridad mínimo 2,19" },
    { foto: "fea-desplazamiento.webp", texto: "FEA a 5 N·m: desplazamiento máximo 7,2 mm" },
    { foto: "plano-talla-m.webp", texto: "Plano de ensamble de la talla M con lista de piezas y masas" }
  ],
  archivos: [
    { nombre: "restcue-presentacion-final.pdf", descripcion: "Defensa técnica del proyecto (32 diapositivas)" },
    { nombre: "iovv-restcue-v11.csv", descripcion: "Verificación de los 27 requisitos (IOVV)" }
  ]
});
