/* Phalan-MD, prótesis de falange medial y distal
   Proyecto final de Regulaciones y Certificaciones Biomédicas (ULACIT, Ingeniería Biomédica, diciembre 2024). */
PRISMA.proyecto({
  titulo: "Phalan-MD, prótesis de falange del índice",
  categoria: "Universidad",
  tipo: "Dispositivo médico",
  fecha: "2024",
  mes: 12,
  areas: ["Biomecánica", "Impresión 3D", "Electrónica"],
  resumen: "Prótesis externa impresa en 3D para quien perdió las falanges medial y distal del índice, movida por un motor y un cable, con su plan de registro, riesgos y calidad.",
  contexto: [
    "Phalan-MD toma su nombre de las falanges medial y distal, las dos que reemplaza. Es una prótesis externa para el dedo índice, izquierdo o derecho: se pone y se quita sin implante y busca devolver el agarre y la manipulación de objetos.",
    "Las piezas se imprimen en 3D y van unidas con bisagras y un cable que recorre el dedo desde la parte medial hasta la punta y regresa a la base. En la base van el motor y los sensores: al detectar el movimiento del tendón, el motor gira en un sentido para flexionar y en el otro para extender.",
    "El diseño se dividió en seis componentes a partir de las medidas del paciente. La falange proximal de la prótesis mide 25 mm de largo y unos 12 mm de diámetro, y la distal 15 mm de largo y 10 mm de diámetro. Para el prototipo se usó un microservo controlado con un Arduino y una mano de resina como modelo.",
    "El curso se enfocó en llevar el dispositivo a la regulación real: nomenclatura y Clase I, registro sanitario ante el Ministerio de Salud de Costa Rica, normas ISO 9001, ISO 13485 e ISO 10993, y los requisitos para exportarlo a Estados Unidos.",
    "También se hizo un análisis de riesgos con matrices FMEA de calidad, ocupacionales y ambientales, un plan de calidad con validación de materiales, control de fabricación y pruebas funcionales, un plan de mejora continua y una evaluación ambiental.",
    "Proyecto académico en equipo de seis estudiantes; no es un dispositivo médico certificado."
  ],
  componentes: [
    { nombre: "Piezas impresas en 3D (6)", funcion: "Forman las falanges y las uniones del dedo." },
    { nombre: "Bisagras", funcion: "Permiten que cada falange gire como una articulación." },
    { nombre: "Cable de tracción (uno elástico)", funcion: "Recorre el dedo hasta la punta y regresa a la base para flexionarlo y extenderlo." },
    { nombre: "Microservo", funcion: "Tira del cable en un sentido u otro para mover el dedo en el prototipo." },
    { nombre: "Arduino UNO", funcion: "Controla el servo en el prototipo." },
    { nombre: "Sensores de movimiento del tendón", funcion: "Detectan la intención de mover el dedo (propuestos para la versión final)." },
    { nombre: "Base", funcion: "Aloja el motor y los sensores y se adapta a la mano del usuario." },
    { nombre: "Filamentos PA, PLA y RPET", funcion: "Materiales propuestos por su resistencia, facilidad de impresión y bajo impacto ambiental." }
  ],
  especificaciones: {
    "Curso": "Regulaciones y Certificaciones Biomédicas, ULACIT",
    "Tipo": "Prótesis digital externa, no invasiva",
    "Clasificación": "Clase I",
    "Falange proximal": "25 mm de largo, 12 mm de diámetro",
    "Falange distal": "15 mm de largo, 10 mm de diámetro",
    "Materiales": "PA (nylon), PLA y RPET",
    "Normas": "ISO 9001, ISO 13485 e ISO 10993",
    "Diseño": "Fusion 360 / AutoCAD"
  },
  fotos: [
    { foto: "render-despiece.webp", texto: "Despiece de la prótesis en el diseño 3D" },
    { foto: "dedo-impreso.webp", texto: "Prótesis de dedo impresa en 3D, con sus falanges y el cable de tracción" },
    { foto: "montaje-base.webp", texto: "Dedo montado en el índice de la mano de resina, sobre la base" },
    { foto: "servo-mano.webp", texto: "Microservo montado en el dorso de la mano de resina" },
    { foto: "arduino-servo.webp", texto: "Arduino UNO conectado al servo del prototipo" },
    { foto: "mano-resina.webp", texto: "Mano de resina usada como modelo para el prototipo" },
    { foto: "render-ensamblado.webp", texto: "Render de la prótesis ensamblada" },
    { foto: "render-axial.webp", texto: "Vista axial de la prótesis ensamblada" },
    { foto: "diagrama-flujo.webp", texto: "Diagrama de flujo de la fabricación, del perfil del paciente a la verificación final" }
  ],
  videos: [],
  archivos: []
});
