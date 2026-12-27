/* Gramática por patrones: aplicación web educativa (proyecto personal, diciembre de 2026)
   Las capturas son de la aplicación real, con una cuenta sin avance. */
PRISMA.proyecto({
  titulo: "Gramática por patrones",
  categoria: "Personal",
  tipo: "Aplicación web",
  fecha: "2026",
  resumen: "Curso web gratuito para practicar la gramática del TOEIC, con 44 lecciones de A1 a C1, frases que cambian, voz natural y progreso guardado en línea.",
  contexto: [
    "Practica la gramática del TOEIC por patrones, de A1 a C1, con frases que cambian en cada práctica.",
    "Es un curso web para hispanohablantes que preparan el TOEIC. En lugar de memorizar reglas largas, la persona aprende a reconocer patrones.",
    "Las frases se generan en el navegador combinando plantillas y vocabulario de 14 áreas, como oficina, viajes, salud, tecnología y ciencia."
  ],
  tituloComponentes: "Tecnología",
  componentes: [
    { nombre: "HTML, CSS y JavaScript", funcion: "Sin framework ni compilación." },
    { nombre: "Three.js", funcion: "Piezas y bloques en 3D." },
    { nombre: "Firebase Authentication y Firestore", funcion: "Cuentas y progreso en línea." },
    { nombre: "Supertonic 3 con ONNX Runtime Web", funcion: "Voz que funciona dentro del navegador." },
    { nombre: "GitHub Pages", funcion: "Publicación, con pruebas automáticas de las preguntas." }
  ],
  secciones: [
    { titulo: "Qué incluye", lista: [
      "44 lecciones de A1 a C1, con 5 niveles cada una (entiende, identifica, elige, corrige y escribe) y un examen final que recomienda qué repasar.",
      "Reto para identificar noun, verb, adjective y adverb dentro de la oración.",
      "Significado y pronunciación al tocar cualquier palabra.",
      "Voz natural de mujer o de hombre que lee oraciones completas (descarga opcional de unos 107 MB).",
      "Examen de nivel y simulacro de la Parte 5 con reloj.",
      "Plan de 12 semanas y repaso de errores a 1, 3 y 7 días.",
      "Cuenta con Google o correo, para guardar el progreso en línea y usarlo en varios dispositivos."
    ] },
    { titulo: "Retos resueltos", lista: [
      "Generar muchas frases distintas sin escribirlas una por una.",
      "Crear la voz en el dispositivo, sin un servidor de audio.",
      "Unir el progreso de varios dispositivos sin perder avances.",
      "Proteger los datos para que cada persona solo vea su propio progreso."
    ] },
    { titulo: "Diseño", lista: [
      "Amarillo principal #FFCB2E, azul #1F4FD8 y tinta oscura #1D1A16.",
      "Tipografía Lexend, piezas y bloques 3D, y un color por nivel.",
      "Modo claro y oscuro, adaptado a celular y computadora."
    ] }
  ],
  especificaciones: {
    "Tipo": "Aplicación web educativa",
    "Precio": "Gratis",
    "Idioma": "Español",
    "Estado": "Publicada, en fase de prueba (diciembre de 2026)",
    "Acceso": "Con cuenta de Google o correo"
  },
  fotos: [
    { foto: "portada.webp", texto: "Pantalla de inicio con el tablero 3D de noun, verb, adjective y adverb, y los niveles de A1 a C1" },
    { foto: "ejercicio.webp", texto: "Ejercicio de elegir: una oración con un espacio y cuatro opciones" },
    { foto: "respuesta-correcta.webp", texto: "Respuesta correcta: la pieza cae en su lugar y se explica el porqué" },
    { foto: "significado.webp", texto: "Atlas con cada palabra marcada por tipo; al tocar una aparece su significado y su pronunciación" },
    { foto: "nivel-b1.webp", texto: "Lecciones del nivel B1, cada nivel con su propio color" },
    { foto: "plan.webp", texto: "Plan de 12 semanas con las lecciones y los exámenes de cada nivel" },
    { foto: "celular.webp", texto: "La aplicación en el celular: inicio, niveles de una lección y un ejercicio" },
    { foto: "modo-oscuro.webp", texto: "Pantalla de inicio en modo oscuro" },
    { foto: "inicio-sesion.webp", texto: "Inicio de sesión con Google o con correo, necesario para usar la aplicación" }
  ],
  videos: [],
  enlaces: [
    { url: "https://prismalab-cr.github.io/gramatica-toeic/", texto: "Abrir la aplicación" },
    { url: "https://github.com/prismalab-cr/gramatica-toeic", texto: "Ver el código en GitHub" }
  ],
  notaEnlaces: "Para usar la aplicación hay que iniciar sesión con Google o con un correo. Es gratis. Sin cuenta no se ven las lecciones; las capturas de esta página muestran cómo son.",
  nota: "TOEIC es una marca registrada de ETS, que no patrocina ni respalda este sitio."
});
