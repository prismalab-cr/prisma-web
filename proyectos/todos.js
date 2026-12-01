/* Generado por scripts/generar-paginas.js. No lo edites: cambia proyectos/<carpeta>/proyecto.js */
;
/* ============================================================
   LISTA DE PROYECTOS
   Cada nombre es una carpeta dentro de /proyectos.
   Para agregar un proyecto: crea la carpeta, copia dentro
   plantillas/proyecto.js (o plantillas/catalogo.js) con el
   nombre proyecto.js y agrega aquí el nombre de la carpeta.
   El orden de esta lista es el orden en que aparecen en la web.
   Ejemplo:  PRISMA.lista = ["brazo-robotico", "soporte-celular"];
   ============================================================ */
PRISMA.lista = [
  "monitor-emg",
  "protesis-hallux",
  "emblema-nissan",
  "craneo-anatomico",
  "craneo-minimalista",
  "busto-medusa",
  "tic-tac-toe",
  "trofeo-chancla",
  "base-gatito-echo-dot",
  "base-gato-bigotes-echo-dot",
  "base-echo-dot-orejas",
  "panel-organizador",
  "porta-gorras",
  "soporte-audifonos",
  "soporte-celular",
  "llavero-placa",
  "tiburon-articulado",
  "gatitos-flexibles",
  "dinosaurio-tejido",
  "macetero-dinosaurio",
  "porta-lapices-dinosaurio",
  "porta-celular-dinosaurio",
  "llavero-dinosaurio",
  "porta-anillos-dinosaurio",
  "llavero-llanta-carreras",
  "imanes-llantas-carreras",
  "soporte-celular-asiento-carreras",
  "portalapices-llantas-carreras",
  "logo-carreras-escritorio",
  "llavero-logo-carreras",
  "mapa-circuitos-2026",
  "gallina-pixelada",
  "panda-pixelado",
  "gatos-pixelados-articulados",
  "llavero-dinamita-pixelada",
  "llavero-esqueleto-pixelado",
  "llaveros-guardias-figuras",
  "juego-gonggi",
  "set-llaves-cerradura",
  "mascara-poligonal",
  "cuchillo-decorativo",
  "esfera-dorada-alada"
];

;
PRISMA._carpeta = "monitor-emg";
/* Monitor de actividad muscular EMG
   Proyecto final de Instrumentación Biomédica (ULACIT, II cuatrimestre 2026). */
PRISMA.proyecto({
  titulo: "Monitor de actividad muscular EMG",
  categoria: "Universidad",
  fecha: "2026",
  resumen: "Dispositivo portátil que mide la actividad eléctrica del músculo con electrodos de superficie y un ESP32, en una carcasa impresa en 3D.",
  contexto: [
    "Los equipos de electromiografía de grado clínico dan buena señal, pero son voluminosos y caros, y los económicos no siempre dan una señal confiable. La idea fue un monitor portátil, alimentado con baterías, que distinga con claridad un músculo en reposo de uno en contracción.",
    "Tres electrodos desechables de Ag/AgCl van sobre el músculo y llevan la señal a un Muscle Sensor v3, que la amplifica, la filtra entre 20 y 500 Hz y la entrega rectificada. Un divisor de voltaje la baja a 3,3 V y el ESP32 la lee a 1000 muestras por segundo con su ADC de 12 bits, aplicando un promedio móvil para limpiar el ruido.",
    "Al encender, el equipo se calibra solo: toma unas 3000 muestras con el músculo en reposo y calcula los umbrales de activación a partir del ruido real de ese montaje. Durante la medición la línea base se reajusta poco a poco para compensar sudor, temperatura o gel que se seca.",
    "El ESP32 crea su propia red Wi-Fi y sirve una aplicación web donde se registra al paciente, se mide una serie de contracciones y se guarda el historial con promedio, máximo y mínimo de cada sesión, para comparar pruebas en el tiempo.",
    "La carcasa la diseñé en Fusion 360: mide unos 10 × 10 × 4,2 cm, separa baterías, ESP32 y módulo EMG en zonas propias para acortar el cableado, y tiene una salida para el cable de electrodos. Va impresa en PLA; para un equipo médico real la siguiente versión debería ser en ABS.",
    "Es un prototipo académico: no está certificado ni debe usarse para diagnóstico."
  ],
  componentes: [
    "ESP32 Dev Kit",
    "Módulo EMG Muscle Sensor v3 (Advancer Technologies)",
    "Cable de electrodos de 3 líneas con conector de 3,5 mm",
    "Electrodos de superficie desechables con broche (3 por sesión)",
    "Baterías de 9 V (2), en serie para ±9 V",
    "Interruptor DPDT de encendido",
    "Botón pulsador para iniciar prueba o nuevo usuario",
    "Divisor de voltaje resistivo para la salida SIG",
    "Cables jumper y cable 22–24 AWG",
    "Carcasa impresa en PLA (unos 120 g)"
  ],
  especificaciones: {
    "Curso": "Instrumentación Biomédica",
    "Microcontrolador": "ESP32, ADC de 12 bits",
    "Muestreo": "1000 Hz",
    "Banda de la señal": "20–500 Hz",
    "Alimentación": "2 × 9 V (±9 V), sin conexión a la red",
    "Tamaño": "10 × 10 × 4,2 cm",
    "Material": "PLA blanco y negro",
    "Altura de capa": "0.2 mm",
    "Diseño": "Fusion 360"
  },
  fotos: [
    { foto: "monitor-emg.webp", texto: "Monitor EMG impreso en blanco con el cable de tres electrodos conectado" },
    { foto: "render-frontal.webp", texto: "Render de la carcasa ensamblada, vista superior" },
    { foto: "render-inferior.webp", texto: "Render de la carcasa, vista inferior con ventilación" },
    { foto: "render-despiece.webp", texto: "Despiece: tapa blanca y base negra" },
    { foto: "interior.webp", texto: "Interior: dos baterías de 9 V, interruptor, ESP32 y módulo EMG rojo" },
    { foto: "app-adquisicion.webp", texto: "Aplicación web durante una medición, con la señal en tiempo real" },
    { foto: "prototipo-oled.webp", texto: "Primer prototipo con pantalla OLED mostrando la señal" },
    { foto: "prueba-senal.webp", texto: "Prueba de adquisición: la señal en la computadora mientras se contrae el brazo" },
    { foto: "protoboard.webp", texto: "Circuito en protoboard con electrodos en el antebrazo" },
    { foto: "diagrama-bloques.webp", texto: "Diagrama de bloques del sistema" },
    { foto: "flujo-datos.webp", texto: "Flujo del análisis: resultados, estadísticas, perfil, historial y patrón" }
  ],
  videos: [
    // Cuando subas el video: { url: "https://youtu.be/XXXXXXXXXXX", titulo: "Medición en vivo", descripcion: "Reposo y contracción del antebrazo." }
  ],
  archivos: [
    { nombre: "monitor-emg-carcasa.3mf", descripcion: "Carcasa completa (tapa y base), lista para Bambu Studio u OrcaSlicer" }
  ],
  makerworld: "https://makerworld.com/en/models/3710753-emg-muscle-monitor-enclosure"
});

;
PRISMA._carpeta = "protesis-hallux";
/* Prótesis biomecánica del hallux
   Proyecto final universitario (ULACIT, Ingeniería Biomédica, abril 2025). */
PRISMA.proyecto({
  titulo: "Prótesis biomecánica del hallux",
  categoria: "Universidad",
  fecha: "2025",
  resumen: "Prótesis modular del dedo gordo del pie para personas con amputación por diabetes, con análisis de cargas, planos y piezas diseñadas en CAD.",
  contexto: [
    "El hallux, el dedo gordo del pie, sostiene el equilibrio, impulsa cada paso y reparte el peso del cuerpo. Perderlo vuelve la marcha inestable y afecta la calidad de vida.",
    "En Costa Rica la diabetes mellitus es una causa frecuente de esta amputación: en 2021 se diagnosticaron en promedio 26 personas por día (Ministerio de Salud, 2022), y cerca del 60 % de las amputaciones no traumáticas de miembros inferiores en mayores de 20 años se relacionan con la diabetes.",
    "La prótesis se diseñó por piezas que siguen la anatomía del dedo: falange distal, falange proximal y metatarso, unidas con tornillos y tapas para un ensamble sencillo y adaptable.",
    "Para dimensionarla se simuló un paciente de 40 años y 90 kg. En la fase de apoyo el antepié soporta cerca del 40 % del peso y el hallux entre el 30 % y el 50 % de esa carga, lo que da fuerzas de 105,95 N a 176,58 N sobre la prótesis. Con esos valores se eligieron los materiales: UHMWPE para las piezas, titanio para los tornillos y TPU.",
    "Como siguientes pasos quedan las simulaciones biomecánicas de la marcha y las pruebas de desgaste y resistencia de los materiales. Es un proyecto académico, no un dispositivo médico certificado."
  ],
  componentes: [
    "Falange distal",
    "Falange proximal",
    "Pieza del metatarso",
    "Tornillo de unión entre falanges y metatarso",
    "Tapa del tornillo de unión",
    "Pieza de anclaje de metatarso a metatarso",
    "Tornillo del metatarso",
    "Tapa del tornillo del metatarso"
  ],
  especificaciones: {
    "Universidad": "ULACIT, Ingeniería Biomédica",
    "Paciente simulado": "40 años, 90 kg",
    "Carga sobre el hallux": "105,95 N a 176,58 N",
    "Materiales": "UHMWPE, titanio y TPU",
    "Piezas": "8",
    "Planos": "Proyección de primer ángulo"
  },
  fotos: [
    { foto: "ensamble.webp", texto: "Render de la prótesis del hallux ensamblada" },
    { foto: "ensamble-lateral.webp", texto: "Prótesis ensamblada, vista lateral con los tornillos de unión" },
    { foto: "falange-distal.webp", texto: "Pieza de la falange distal" },
    { foto: "falange-proximal.webp", texto: "Pieza de la falange proximal" },
    { foto: "metatarso.webp", texto: "Pieza del metatarso" },
    { foto: "tornillo-union.webp", texto: "Tornillo de unión para falanges y metatarso" },
    { foto: "tapa-tornillo-union.webp", texto: "Tapa del tornillo de unión" },
    { foto: "anclaje-metatarso.webp", texto: "Pieza de anclaje de metatarso a metatarso" },
    { foto: "tornillo-metatarso.webp", texto: "Tornillo del metatarso" },
    { foto: "tapa-tornillo-metatarso.webp", texto: "Tapa del tornillo del metatarso" },
    { foto: "plano-p1.webp", texto: "Plano M2025P1, UHMWPE, escala 2:1" },
    { foto: "plano-p2.webp", texto: "Plano P2025P2, UHMWPE, escala 4:1" },
    { foto: "plano-p3.webp", texto: "Plano D2025P3, UHMWPE, escala 4:1" },
    { foto: "plano-p4.webp", texto: "Plano T2025P4, titanio, escala 4:1" },
    { foto: "plano-p5.webp", texto: "Plano TP52025P5, titanio, escala 4:1" },
    { foto: "plano-p6.webp", texto: "Plano TP62025P6, titanio, escala 4:1" },
    { foto: "diagrama-cuerpo-libre.webp", texto: "Diagrama de cuerpo libre con las fuerzas FA, FB y FC" },
    { foto: "fuerzas-minimas.webp", texto: "Diagrama de cuerpo libre con los valores mínimos" },
    { foto: "fuerzas-maximas.webp", texto: "Diagrama de cuerpo libre con los valores máximos" },
    { foto: "distribucion-cargas.webp", texto: "Distribución de cargas sobre la prótesis" }
  ]
});

;
PRISMA._carpeta = "emblema-nissan";
/* Emblema de reemplazo para una Nissan Frontier (proyecto personal) */
PRISMA.proyecto({
  titulo: "Emblema de reemplazo Nissan Frontier",
  categoria: "Personal",
  fecha: "2026",
  resumen: "Réplica del emblema de una Nissan Frontier, modelada en Fusion 360 e impresa en 3D para reponer el original.",
  contexto: [
    "Lo hice para un compañero del trabajo que necesitaba reponer el emblema de su Frontier: lo modelé en Fusion 360 y lo imprimí en 3D.",
    "La barra central va sin letras: queda el espacio para poner cualquier nombre o palabra."
  ],
  especificaciones: { "Diseño": "Fusion 360", "Proceso": "Impresión 3D FDM" },
  fotos: [
    { foto: "render-1.webp", texto: "Render del emblema: anillo con la barra central en relieve" },
    { foto: "render-2.webp", texto: "Render del emblema visto desde otro ángulo" }
  ],
  videos: [
    { url: "https://youtu.be/02xldRgKTKs", titulo: "Del modelo a la pieza", descripcion: "El emblema desde Fusion 360 hasta la impresión." }
  ],
  archivos: [
    { nombre: "emblema-ovalado-personalizable.3mf", descripcion: "Listo para imprimir, con la barra sin letras" },
    { nombre: "emblema-ovalado-personalizable.f3d", descripcion: "Archivo de Fusion 360 para editarlo" }
  ],
  makerworld: ""
});

;
PRISMA._carpeta = "craneo-anatomico";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Cráneo anatómico",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Cráneo humano detallado, inspirado en la anatomía real. Para decorar o coleccionar.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp", "2.webp"],
  videos: []
});

;
PRISMA._carpeta = "craneo-minimalista";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Cráneo minimalista",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Cráneo decorativo de líneas simples para escritorio, cuarto o librero.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "busto-medusa";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Busto de Medusa",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Busto mitológico muy detallado, en dos tamaños.",
  precio: "",
  especificaciones: {"Material": "PLA", "Pequeño": "10.9 × 11.9 × 14.8 cm", "Grande": "14.6 × 15.9 × 19.7 cm"},
  fotos: ["1.webp", "2.webp"],
  videos: []
});

;
PRISMA._carpeta = "tic-tac-toe";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Tic Tac Toe",
  categoria: "Catálogo",
  tipo: "Juegos",
  fecha: "2025",
  resumen: "El clásico juego de gato, listo para jugar o decorar.",
  precio: "",
  especificaciones: {"Medidas": "11.8 × 11.8 × 2.6 cm"},
  fotos: ["1.webp", "2.webp", "3.webp"],
  videos: []
});

;
PRISMA._carpeta = "trofeo-chancla";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Trofeo de la chancla",
  categoria: "Catálogo",
  tipo: "Decoración",
  fecha: "2025",
  resumen: "Trofeo con chancla para la mejor mamá. Ideal para regalar y sacar una sonrisa.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "base-gatito-echo-dot";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Base de gatito para Echo Dot",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2025",
  resumen: "Base de gatito para el parlante Echo Dot (Alexa).",
  precio: "",
  especificaciones: {"Compatible": "Echo Dot"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "base-gato-bigotes-echo-dot";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Base de gato con bigotes para Echo Dot",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2025",
  resumen: "Base de gato con bigotes para el parlante Echo Dot (Alexa).",
  precio: "",
  especificaciones: {"Compatible": "Echo Dot"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "base-echo-dot-orejas";
/* Producto del catálogo */
PRISMA.proyecto({
  titulo: "Base para Echo Dot 5ª gen · orejas de ratón",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2026",
  resumen: "Base decorativa con orejas de ratón para el parlante Amazon Echo Dot (Alexa) de 5ª generación.",
  precio: "",
  contexto: ["El parlante va dentro de la base. Impresa en 3D en rojo, negro y amarillo."],
  especificaciones: { "Compatible": "Amazon Echo Dot 5ª generación", "Colores": "Rojo, negro y amarillo" },
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "panel-organizador";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Panel organizador de pared",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2025",
  resumen: "Paneles perforados para ordenar herramientas, materiales o tu escritorio.",
  precio: "",
  especificaciones: {"Material": "PETG", "Tamaños": "16 × 16, 20 × 20 y 24 × 24 cm"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "porta-gorras";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Porta gorras de pared",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2025",
  resumen: "Soporte de pared para tener tus gorras ordenadas y a la vista.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "soporte-audifonos";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Soporte para audífonos",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2025",
  resumen: "Soporte de escritorio para tus audífonos de diadema.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp"],
  videos: []
});

;
PRISMA._carpeta = "soporte-celular";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Soporte de celular",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2025",
  resumen: "Soporte de escritorio para ver el celular mientras trabajás o hacés videollamadas.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp"],
  videos: []
});

;
PRISMA._carpeta = "llavero-placa";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Llavero de placa personalizada",
  categoria: "Catálogo",
  tipo: "Llaveros",
  fecha: "2025",
  resumen: "Llavero con forma de placa de Costa Rica, con el número o nombre que querás.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "tiburon-articulado";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Tiburón articulado",
  categoria: "Catálogo",
  tipo: "Llaveros",
  fecha: "2025",
  resumen: "Tiburón pequeño y flexible, para llavero o decorar.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp"],
  videos: []
});

;
PRISMA._carpeta = "gatitos-flexibles";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Gatitos flexibles",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Gatitos que se estiran al levantarlos, como un gato real relajado.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "dinosaurio-tejido";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Dinosaurio con textura tejida",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Dinosaurio decorativo con textura que imita el tejido.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp"],
  videos: []
});

;
PRISMA._carpeta = "macetero-dinosaurio";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Macetero de dinosaurio",
  categoria: "Catálogo",
  tipo: "Decoración",
  fecha: "2025",
  resumen: "Macetero para suculentas o cactus con forma de dinosaurio.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp"],
  videos: []
});

;
PRISMA._carpeta = "porta-lapices-dinosaurio";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Porta lápices de dinosaurio",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2025",
  resumen: "Organizador de escritorio con forma de dinosaurio.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "porta-celular-dinosaurio";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Porta celular de dinosaurio",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2025",
  resumen: "Soporte para usar el celular en horizontal, con forma de dinosaurio.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp"],
  videos: []
});

;
PRISMA._carpeta = "llavero-dinosaurio";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Llavero de dinosaurio con soporte",
  categoria: "Catálogo",
  tipo: "Llaveros",
  fecha: "2025",
  resumen: "Llavero de dinosaurio que también sostiene el celular en horizontal.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp"],
  videos: []
});

;
PRISMA._carpeta = "porta-anillos-dinosaurio";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Porta anillos de dinosaurio",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2025",
  resumen: "Porta anillos con forma de dinosaurio de cuello largo.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp"],
  videos: []
});

;
PRISMA._carpeta = "llavero-llanta-carreras";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Llavero de llanta de carreras",
  categoria: "Catálogo",
  tipo: "Llaveros",
  fecha: "2025",
  resumen: "Llavero con forma de llanta de auto de carreras, para llaves, bolso o mochila.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "imanes-llantas-carreras";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Imanes de llantas de carreras",
  categoria: "Catálogo",
  tipo: "Decoración",
  fecha: "2025",
  resumen: "Imanes con forma de llanta de carreras para la refri o el escritorio.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp"],
  videos: []
});

;
PRISMA._carpeta = "soporte-celular-asiento-carreras";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Soporte de celular tipo asiento de carreras",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2025",
  resumen: "Soporte de escritorio para el celular con forma de asiento de auto de carreras.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp"],
  videos: []
});

;
PRISMA._carpeta = "portalapices-llantas-carreras";
/* Producto del catálogo */
PRISMA.proyecto({
  titulo: "Portalápices de llantas de carreras",
  categoria: "Catálogo",
  tipo: "Soportes",
  fecha: "2026",
  resumen: "Portalápices con forma de llanta de carreras, en cinco colores. Se venden por separado o el set completo.",
  precio: "",
  contexto: ["Cada color representa un compuesto de llanta. Pedí el tuyo por separado o el set de los cinco."],
  especificaciones: {
    "Rojo": "Blanda",
    "Amarillo": "Media",
    "Blanco": "Dura",
    "Verde": "Intermedia",
    "Azul": "Lluvia",
    "Set": "Los 5 colores"
  },
  fotos: [
    { foto: "1.webp", texto: "Set de cinco portalápices de llantas en rojo, amarillo, blanco, verde y azul" },
    { foto: "2.webp", texto: "Los cinco portalápices juntos, con lápices en el rojo" },
    { foto: "3.webp", texto: "Portalápices rojo, amarillo y blanco" },
    { foto: "4.webp", texto: "Portalápices azul y verde con labrado de lluvia" },
    { foto: "5.webp", texto: "Portalápices rojo con lápices y marcadores" }
  ],
  videos: []
});

;
PRISMA._carpeta = "logo-carreras-escritorio";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Logo de carreras para escritorio",
  categoria: "Catálogo",
  tipo: "Decoración",
  fecha: "2025",
  resumen: "Pieza decorativa con base para escritorio o repisa, para fans del automovilismo.",
  precio: "",
  especificaciones: {"Pieza": "16.8 × 5.2 × 1.8 cm", "Base": "15 × 4.6 × 1.5 cm"},
  fotos: ["1.webp", "2.webp"],
  videos: []
});

;
PRISMA._carpeta = "llavero-logo-carreras";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Llavero de logo de carreras",
  categoria: "Catálogo",
  tipo: "Llaveros",
  fecha: "2025",
  resumen: "Llavero para fans del automovilismo.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp"],
  videos: []
});

;
PRISMA._carpeta = "mapa-circuitos-2026";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Mapa de circuitos 2026",
  categoria: "Catálogo",
  tipo: "Decoración",
  fecha: "2025",
  resumen: "Placa decorativa con los circuitos de la temporada 2026.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp", "2.webp", "3.webp"],
  videos: []
});

;
PRISMA._carpeta = "gallina-pixelada";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Gallina pixelada",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Gallina de estilo pixelado para decorar o regalar a fans de los videojuegos.",
  precio: "",
  especificaciones: {"Tamaños": "9 cm y 15 cm", "Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp"],
  videos: []
});

;
PRISMA._carpeta = "panda-pixelado";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Panda pixelado",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Panda de estilo pixelado, perfecto para decorar o regalar.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp", "2.webp"],
  videos: []
});

;
PRISMA._carpeta = "gatos-pixelados-articulados";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Gatos pixelados articulados",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Gatos pequeños y articulados de estilo pixelado.",
  precio: "",
  especificaciones: {"Colores": "Varios colores"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp"],
  videos: []
});

;
PRISMA._carpeta = "llavero-dinamita-pixelada";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Llavero de dinamita pixelada",
  categoria: "Catálogo",
  tipo: "Llaveros",
  fecha: "2025",
  resumen: "Llavero en forma de bloque de dinamita pixelado.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"],
  videos: []
});

;
PRISMA._carpeta = "llavero-esqueleto-pixelado";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Llavero de esqueleto pixelado",
  categoria: "Catálogo",
  tipo: "Llaveros",
  fecha: "2025",
  resumen: "Esqueleto pixelado y articulado para llevar en tus llaves.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp"],
  videos: []
});

;
PRISMA._carpeta = "llaveros-guardias-figuras";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Llaveros de guardias con figuras",
  categoria: "Catálogo",
  tipo: "Llaveros",
  fecha: "2025",
  resumen: "Llaveros de guardias de traje rojo con máscara de círculo, triángulo o cuadrado.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp"],
  videos: []
});

;
PRISMA._carpeta = "juego-gonggi";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Juego de gonggi con estuche",
  categoria: "Catálogo",
  tipo: "Juegos",
  fecha: "2025",
  resumen: "El juego tradicional coreano de piedritas, con su estuche.",
  precio: "",
  especificaciones: {},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp"],
  videos: []
});

;
PRISMA._carpeta = "set-llaves-cerradura";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Set de llaves con cerradura",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Tres llaves con símbolos de triángulo, cuadrado y círculo, más su cerradura.",
  precio: "",
  especificaciones: {"Material": "PLA"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp"],
  videos: []
});

;
PRISMA._carpeta = "mascara-poligonal";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Máscara poligonal negra",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Máscara de tamaño adulto con diseño poligonal, para cosplay o decoración.",
  precio: "",
  especificaciones: {"Material": "PLA", "Tamaño": "Adulto"},
  fotos: ["1.webp", "2.webp", "3.webp"],
  videos: []
});

;
PRISMA._carpeta = "cuchillo-decorativo";
/* Producto del catálogo (desde Instagram) */
PRISMA.proyecto({
  titulo: "Cuchillo decorativo de colores",
  categoria: "Catálogo",
  tipo: "Figuras",
  fecha: "2025",
  resumen: "Cuchillo de utilería en colores vivos, para coleccionar o cosplay.",
  precio: "",
  especificaciones: {"Material": "PLA"},
  fotos: ["1.webp", "2.webp", "3.webp", "4.webp"],
  videos: []
});

;
PRISMA._carpeta = "esfera-dorada-alada";
/* Producto del catálogo */
PRISMA.proyecto({
  titulo: "Esfera dorada alada",
  categoria: "Catálogo",
  tipo: "Decoración",
  fecha: "2026",
  resumen: "Adorno de esfera dorada con alas y argolla para colgar.",
  precio: "",
  especificaciones: { "Medidas": "5.0 × 10.0 × 9.3 cm", "Color": "Dorado" },
  fotos: [{ foto: "1.webp", texto: "Esfera dorada con dos alas y argolla para colgar" }],
  videos: []
});

;
delete PRISMA._carpeta;