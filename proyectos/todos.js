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
  "gramatica-por-patrones",
  "ferula-restcue",
  "agitador-de-sangre",
  "logica-difusa-hemodialisis",
  "modelo-ultrafiltracion",
  "monitor-emg",
  "medidor-frecuencia-cardiaca",
  "protesis-hallux",
  "protesis-dedo-indice",
  "phalan-md",
  "control-motores-protesis",
  "comunicador-eog",
  "detector-caidas",
  "recordatorio-medicamentos",
  "monitor-temperatura-corporal",
  "alu-arduino",
  "alarma-luz-ldr",
  "guia-python",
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
PRISMA._carpeta = "gramatica-por-patrones";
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

;
PRISMA._carpeta = "ferula-restcue";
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

;
PRISMA._carpeta = "agitador-de-sangre";
/* Agitador de bolsas de sangre con PLC, Arduino y motor paso a paso
   Taller aplicado 2 (ULACIT, Ingeniería Biomédica, noviembre 2025). */
PRISMA.proyecto({
  titulo: "Agitador de bolsas de sangre con PLC y Arduino",
  categoria: "Universidad",
  tipo: "Control automático",
  fecha: "2025",
  areas: ["Control automático", "Impresión 3D", "Electrónica", "Programación"],
  resumen: "Prototipo impreso en 3D que balancea una bolsa de sangre entre 0° y 45° para evitar que los glóbulos rojos se sedimenten. Un PLC maneja el arranque, el paro y los tiempos, y un Arduino mueve el motor paso a paso.",
  contexto: [
    "Caso de estudio: cuando una bolsa de sangre queda quieta por mucho tiempo, los eritrocitos se sedimentan y, tras 25 a 30 minutos sin agitación, la fracción de plasma libre puede subir hasta un 10 %. Eso cambia la muestra y afecta los análisis. Los agitadores comerciales existen, pero son caros y difíciles de integrar con sistemas automatizados.",
    "Los requisitos eran oscilar el soporte entre 0° y 45° con movimientos suaves que no causen hemólisis, medir la inclinación con un sensor tipo tilt, acondicionar esa señal para el PLC, arrancar solo con el botón de inicio y detener de inmediato con el de paro, esperar 8 segundos antes de moverse y funcionar 10 o 15 segundos según una perilla analógica.",
    "Cada pieza se diseñó en Fusion 360 para imprimirla en 3D: la base del agitador, la base del motor paso a paso, los soportes laterales, el soporte de balanza, la parte giratoria, los desniveles y la base para la bolsa.",
    "El PLC se programó en Machine Expert Basic con lenguaje ladder en cinco escalones. Rung 0 enclava el arranque (%I0.0) y el paro (%I0.1) en la memoria %M0. Rung 1 es el retardo de seguridad de 8 s con el temporizador %TM0. Rung 2 lee el sensor (%I0.2) y enciende el LED (%Q0.1). Rung 3 lee la perilla (%IW0.0): con un valor mayor a 250 corre 10 s y con 250 o menos corre 15 s, y al terminar reinicia %M0. Rung 4 envía la orden de marcha al Arduino por %Q0.0.",
    "El Arduino solo obedece al PLC: cuando su entrada está en alto, recorre la secuencia half-step de 8 estados del motor 28BYJ-48 a través del driver ULN2003, que da un giro más suave y con más torque que el paso completo. Si la señal baja, sale del ciclo y desenergiza las bobinas. El límite de 0° a 45° lo pone la mecánica de la parte giratoria, no el código.",
    "En las pruebas se elevaron los soportes laterales para que la base no rozara con el motor, y se subieron a unos 2,8 cm los bordes de la base para que la bolsa no se cayera. Con los retardos más cortos el motor vibraba sin girar, así que para una versión futura se recomienda un motor con más torque, como un 35BYJ, 42BYJ o 57BYJ."
  ],
  componentes: [
    { nombre: "PLC programado en Machine Expert Basic", funcion: "Controla el arranque, el paro, el retardo de 8 s y el tiempo de 10 o 15 s." },
    { nombre: "Arduino UNO", funcion: "Recibe la orden de marcha del PLC y genera la secuencia del motor." },
    { nombre: "Motor paso a paso 28BYJ-48", funcion: "Mueve la parte giratoria que balancea la bolsa." },
    { nombre: "Driver ULN2003", funcion: "Entrega la corriente que necesitan las bobinas del motor." },
    { nombre: "Sensor de inclinación (tilt)", funcion: "Detecta la inclinación del sistema y la reporta al PLC." },
    { nombre: "Botones de arranque y paro", funcion: "Inician el ciclo y lo detienen de inmediato." },
    { nombre: "Perilla analógica (potenciómetro)", funcion: "Elige si el agitador funciona 10 o 15 segundos." },
    { nombre: "LED", funcion: "Indica el estado del sensor." },
    { nombre: "Piezas impresas en 3D", funcion: "Base, soportes laterales, soporte de balanza, parte giratoria, desniveles y base para la bolsa de sangre." }
  ],
  especificaciones: {
    "Curso": "Taller aplicado 2, ULACIT",
    "Oscilación": "0° a 45°",
    "Retardo de seguridad": "8 s",
    "Tiempo de agitación": "10 o 15 s con perilla",
    "Programación PLC": "Ladder, 5 escalones",
    "Motor": "28BYJ-48 en half-step",
    "Diseño": "Fusion 360"
  },
  fotos: [
    { foto: "ensamble-completo.webp", texto: "Ensamble completo del agitador de sangre diseñado en Fusion 360" },
    { foto: "base-agitador.webp", texto: "Base del agitador" },
    { foto: "base-step-motor.webp", texto: "Base para el motor paso a paso" },
    { foto: "placa-para-desnivel.webp", texto: "Placa para desnivel" },
    { foto: "desnivel.webp", texto: "Pieza de desnivel del sistema" },
    { foto: "sb-lateral-1.webp", texto: "Soporte lateral 1" },
    { foto: "sb-lateral-2.webp", texto: "Soporte lateral 2" },
    { foto: "soporte-de-balanza.webp", texto: "Soporte de balanza" },
    { foto: "base-bolsa-superior.webp", texto: "Vista superior de la base para la bolsa de sangre" },
    { foto: "base-bolsa-inferior.webp", texto: "Vista inferior de la base para la bolsa de sangre" },
    { foto: "parte-giratoria-superior.webp", texto: "Vista superior de la parte giratoria" },
    { foto: "parte-giratoria-inferior.webp", texto: "Vista inferior de la parte giratoria" },
    { foto: "ladder-rung-0-2.webp", texto: "Ladder en Machine Expert Basic: arranque y paro, retardo de 8 s y sensor (Rung 0 a 2)" },
    { foto: "ladder-rung-3-4.webp", texto: "Ladder en Machine Expert Basic: tiempo de 10 o 15 s con la perilla y salida al Arduino (Rung 3 y 4)" }
  ],
  videos: [
    { url: "https://youtu.be/tahhNm2_DGQ", titulo: "El agitador funcionando" },
    { url: "https://youtu.be/Qlj6BNK7RzM", titulo: "El agitador funcionando, parte 2" },
    { url: "https://youtu.be/k1wWzS8wAu0", titulo: "El agitador funcionando, parte 3" }
  ],
  archivos: [
    { nombre: "agitador-de-sangre-3mf.zip", descripcion: "Todas las piezas en un solo archivo" },
    { nombre: "base-de-base-step.3mf", descripcion: "Base del agitador" },
    { nombre: "base-step-motor.3mf", descripcion: "Base para el motor paso a paso" },
    { nombre: "parte-giratoria.3mf", descripcion: "Parte giratoria que mueve la base" },
    { nombre: "base-bolsa-de-sangre.3mf", descripcion: "Base donde va la bolsa de sangre" },
    { nombre: "soporte-de-balanza.3mf", descripcion: "Soporte de balanza" },
    { nombre: "sb-lateral-1.3mf", descripcion: "Soporte lateral 1" },
    { nombre: "sb-lateral-1-y-2.3mf", descripcion: "Soportes laterales 1 y 2" },
    { nombre: "placa-para-desnivel.3mf", descripcion: "Placa para desnivel" },
    { nombre: "placa-para-desnivel-v2.3mf", descripcion: "Placa para desnivel, versión 2" },
    { nombre: "desnivel-step.3mf", descripcion: "Desnivel del sistema" },
    { nombre: "desnivel-step-v2.3mf", descripcion: "Desnivel del sistema, versión 2" },
    { nombre: "desnivel-step-v3.3mf", descripcion: "Desnivel del sistema, versión 3" },
    { nombre: "agitador-de-sangre-v2.3mf", descripcion: "Pieza de desnivel de la versión 2 del agitador" },
    { nombre: "agitador-de-sangre-v2-v11.3mf", descripcion: "Pieza de desnivel de la versión 2 del agitador, revisión 11" },
    { nombre: "placa-logo-prisma.3mf", descripcion: "Placa con el logo de PRISMA" }
  ]
});

;
PRISMA._carpeta = "logica-difusa-hemodialisis";
/* Esquema de lógica difusa para el control de la estabilidad hemodinámica durante la hemodiálisis
   Proyecto de Circuitos de Control Automático (ULACIT, Ingeniería Biomédica, 2025). */
PRISMA.proyecto({
  titulo: "Lógica difusa para la estabilidad hemodinámica en hemodiálisis",
  categoria: "Universidad",
  tipo: "Control automático",
  fecha: "2025",
  areas: ["Control automático", "Programación"],
  resumen: "Controlador difuso tipo Mamdani que ajusta la tasa de ultrafiltración según la presión arterial media para evitar la hipotensión durante la hemodiálisis, simulado en MATLAB y Simulink y comparado con un PID.",
  contexto: [
    "Proyecto del curso Circuitos de Control Automático. Durante la hemodiálisis la máquina extrae líquido con una tasa de ultrafiltración (UFR). Si extrae demasiado rápido, baja el volumen de sangre, cae la presión arterial media (PAM = GC × Rp) y el paciente puede tener una hipotensión.",
    "La idea fue imitar el razonamiento del personal de salud con lógica difusa: en lugar de un sí o no, cada variable puede ser en parte baja, normal o alta. Con reglas del tipo si-entonces, el controlador reduce la extracción cuando la presión se acerca a valores de riesgo y la mantiene cuando el paciente está estable.",
    "Se usaron rangos clínicos de referencia: PAM normal entre 70 y 110 mmHg, alerta entre 60 y 70 mmHg y riesgo por debajo de 60 mmHg; frecuencia cardíaca normal entre 60 y 100 lpm.",
    "El controlador Mamdani tiene dos entradas, el error de la PAM (Negativo, Cero, Positivo) y su derivada (Decreciente, Estable, Creciente), y una salida, el cambio de UFR, con cinco niveles: Reducir mucho, Reducir, Mantener, Aumentar y Aumentar mucho. Todas las funciones de membresía son triangulares.",
    "En MATLAB se programó un modelo hemodinámico simplificado: la UFR cambia el volumen, el volumen cambia la PAM con una respuesta de primer orden. Hay dos perfiles de paciente, uno normal y otro más sensible. En Simulink el bloque Fuzzy Logic Controller se conectó en lazo cerrado con ese modelo, y en un segundo diagrama se puso a competir contra un PID con la misma planta y la misma referencia."
  ],
  logros: [
    "El controlador difuso llevó la PAM a la referencia de 70 mmHg sin sobreimpulso ni oscilaciones, mientras que el PID se pasó y osciló antes de estabilizarse.",
    "Cuando la PAM se acerca o baja de 60 mmHg, el controlador reduce la UFR por su cuenta; en condiciones estables la mantiene cerca de su valor base.",
    "El sistema distingue estados hemodinámicos estables, inestables y críticos dentro de la simulación.",
    "Las reglas se escriben en lenguaje clínico (reducir, mantener, aumentar), así que se pueden leer y ajustar sin reescribir ecuaciones."
  ],
  comparacion: {
    titulo: "PID contra lógica difusa",
    columnas: ["", "PID", "Lógica difusa"],
    filas: [
      ["Referencia", "PAM de 70 mmHg", "PAM de 70 mmHg"],
      ["Pico máximo", "≈ 123 mmHg", "70 mmHg, sin pasarse"],
      ["Oscilaciones", "Sí, baja hasta ≈ 61 mmHg antes de asentarse", "Ninguna"],
      ["Se estabiliza en", "t ≈ 70 de la simulación", "t ≈ 25 de la simulación"],
      ["Cómo decide", "Ecuación con ganancias fijas", "Reglas si-entonces con funciones de membresía"]
    ],
    nota: "Valores leídos de la gráfica de Simulink: misma planta de primer orden y misma referencia para los dos controladores."
  },
  componentes: [
    { nombre: "MATLAB", funcion: "Define los parámetros del modelo hemodinámico y de los dos pacientes." },
    { nombre: "Fuzzy Logic Designer", funcion: "Crea las funciones de membresía y la base de reglas Mamdani." },
    { nombre: "Simulink", funcion: "Conecta el controlador y el modelo en lazo cerrado y grafica PAM, volumen y UFR." },
    { nombre: "Bloque Fuzzy Logic Controller", funcion: "Recibe el error de la PAM y su derivada y entrega el cambio de UFR." },
    { nombre: "Bloque PID", funcion: "Controlador convencional usado como punto de comparación." },
    { nombre: "Modelo de primer orden", funcion: "Representa cómo responde la presión arterial a los cambios de volumen." }
  ],
  especificaciones: {
    "Curso": "Circuitos de Control Automático, ULACIT",
    "Tipo de controlador": "Difuso Mamdani",
    "Entradas": "Error de PAM (3 niveles) y su derivada (3 niveles)",
    "Salida": "Cambio de UFR (5 niveles)",
    "Funciones de membresía": "Triangulares",
    "Referencia": "PAM de 70 mmHg",
    "Herramientas": "MATLAB y Simulink"
  },
  fotos: [
    { foto: "comparacion-pid-difuso.webp", texto: "Respuesta de la PAM: el PID (amarillo) se pasa y oscila, la lógica difusa (azul) llega a 70 mmHg sin sobreimpulso" },
    { foto: "estructura-mamdani.webp", texto: "Estructura del controlador Mamdani: error de PAM y su derivada como entradas, cambio de UFR como salida" },
    { foto: "funciones-error-pam.webp", texto: "Funciones de membresía del error de PAM: negativo, cero y positivo" },
    { foto: "funciones-derivada-error.webp", texto: "Funciones de membresía de la derivada del error: decreciente, estable y creciente" },
    { foto: "funciones-salida-ufr.webp", texto: "Funciones de membresía de la salida: reducir mucho, reducir, mantener, aumentar y aumentar mucho" },
    { foto: "simulink-pid-vs-difuso.webp", texto: "Diagrama de Simulink que compara el PID y el controlador difuso con la misma planta" },
    { foto: "simulink-modelo-hemodinamico.webp", texto: "Modelo hemodinámico en Simulink: UFR, volumen y PAM en lazo cerrado con el controlador difuso" },
    { foto: "resultado-pam.webp", texto: "Resultado: presión arterial media durante la simulación" },
    { foto: "resultado-volumen.webp", texto: "Resultado: volumen sanguíneo relativo, que baja por la ultrafiltración" },
    { foto: "resultado-ufr.webp", texto: "Resultado: la UFR que aplica el controlador, que se reduce cuando la presión se acerca al rango de riesgo" }
  ],
  codigo: [
    { archivo: "modelo_hemodinamico.m", titulo: "Parámetros del modelo", nota: "Script de MATLAB que carga las condiciones base, los dos perfiles de paciente y los límites de UFR que usa el controlador difuso en Simulink." }
  ],
  archivos: []
});

;
PRISMA._carpeta = "modelo-ultrafiltracion";
/* Modelo de ultrafiltración en hemodiálisis con tres compartimentos
   Taller aplicado 1 (ULACIT, Ingeniería Biomédica, octubre 2025). */
PRISMA.proyecto({
  titulo: "Modelo de ultrafiltración en hemodiálisis",
  categoria: "Universidad",
  tipo: "Control automático",
  fecha: "2025",
  areas: ["Control automático", "Impresión 3D", "Electrónica"],
  resumen: "Prototipo impreso en 3D que muestra cómo se mueve el líquido entre el tronco, los brazos y las piernas durante la ultrafiltración, con su modelo matemático, función de transferencia y simulación en MATLAB y Simulink.",
  contexto: [
    "En la enfermedad renal crónica los riñones pierden poco a poco la capacidad de filtrar desechos y exceso de líquido, y el paciente depende de la diálisis. En la hemodiálisis la máquina extrae ese líquido con una tasa de ultrafiltración, UFR(t). Este taller buscó entender esa extracción como un sistema de control y representarla con un prototipo físico.",
    "Se definieron requerimientos de diseño y técnicos: peso menor a 32 kg, componentes biocompatibles, sensores de presión y flujo en tiempo real, depósito de al menos 20 L con presión máxima de 1 bar, ajuste personalizado de la UFR y control automático de la bomba para mantener estable el volumen del tronco. Con una matriz de Pugh se compararon tres conceptos y ganó la diálisis con sensores.",
    "El cuerpo se modela con tres compartimentos: tronco (VT), brazos (VA) y piernas (VL). Sus ecuaciones son dVT/dt = −(kTA + kTL)·VT + kA·VA + kL·VL − UFR, dVA/dt = −kA·VA + kTA·VT y dVL/dt = −kL·VL + kTL·VT, donde las constantes k indican qué tan rápido pasa el líquido de un compartimento a otro.",
    "Con la transformada de Laplace se despejó la función de transferencia VT(s)/UFR(s). Con kTA = 0.33, kTL = 0.28, kA = 0.15 y kL = 0.25 los polos quedan en −0.81, −0.20 y 0. Todos son reales; dos están en el semiplano izquierdo y uno en el origen, así que el sistema es marginalmente estable.",
    "En Simulink la función de transferencia se probó con un escalón y con un impulso. Con un escalón, que equivale a extraer líquido sin parar, el volumen baja casi en línea recta sin estabilizarse, por el integrador del modelo. Con un impulso, una extracción breve, el volumen cae y después se nivela, como se espera en el cuerpo.",
    "El prototipo es una figura humana impresa en 3D con el sistema circulatorio dibujado en rojo y azul. Un Arduino controla una bomba dentro de un tanque que hace circular agua por mangueras en el tronco, los brazos y las piernas, y unas luces indican los cambios de volumen. Un médico revisó la propuesta y recomendó enfocar la mejora en personalizar el tratamiento y aumentar la seguridad con un monitoreo más preciso."
  ],
  logros: [
    "Se obtuvo la función de transferencia VT(s)/UFR(s) del modelo de tres compartimentos y se calcularon sus polos.",
    "Se comprobó que el sistema es marginalmente estable: polos en −0.81 y −0.20 más uno en el origen.",
    "La simulación mostró que una extracción continua vacía el compartimento sin límite, mientras que una extracción breve se recupera y se estabiliza.",
    "Se construyó un prototipo físico, impreso en 3D, que hace visible el movimiento del líquido entre los compartimentos."
  ],
  comparacion: {
    titulo: "Matriz de Pugh",
    columnas: ["Criterio", "Diálisis con sensores", "Diálisis con electrodos", "Máquina de diálisis"],
    filas: [
      ["Aplicabilidad clínica", "1", "−1", "0"],
      ["Costo", "−1", "0", "0"],
      ["Precisión del proceso", "1", "0", "1"],
      ["Velocidad del proceso", "1", "0", "0"],
      ["Total", "2", "−1", "1"]
    ],
    destacar: 1,
    nota: "1 indica mayor viabilidad, 0 neutral y −1 menor viabilidad. La máquina de diálisis estándar sirve como referencia."
  },
  componentes: [
    { nombre: "Arduino UNO", funcion: "Controla la bomba y las luces del prototipo." },
    { nombre: "Bomba de agua", funcion: "Va dentro del tanque y mueve el líquido por las mangueras, como la extracción de la UFR." },
    { nombre: "Tanque y tapa impresos en 3D", funcion: "Son el depósito del líquido que circula por el modelo." },
    { nombre: "Mangueras y conectores impresos (45°, 90° y en U)", funcion: "Llevan el líquido por el tronco, los brazos y las piernas de la figura." },
    { nombre: "LEDs", funcion: "Dan retroalimentación visual sobre los cambios de volumen." },
    { nombre: "Figura humana y base impresas en 3D", funcion: "Muestran el sistema circulatorio en rojo y azul y sostienen el Arduino." },
    { nombre: "Fuente con conector de barril", funcion: "Alimenta el Arduino y la bomba." },
    { nombre: "MATLAB y Simulink", funcion: "Simulan la respuesta del volumen del tronco ante un escalón y un impulso de UFR." }
  ],
  especificaciones: {
    "Curso": "Taller aplicado 1, ULACIT",
    "Modelo": "3 compartimentos: tronco, brazos y piernas",
    "Entrada y salida": "UFR(s) → VT(s)",
    "Constantes": "kTA 0.33, kTL 0.28, kA 0.15, kL 0.25",
    "Polos": "−0.81, −0.20 y 0",
    "Estabilidad": "Marginalmente estable",
    "Simulación": "MATLAB y Simulink"
  },
  fotos: [
    { foto: "modelo-de-pie.webp", texto: "Prototipo impreso en 3D: figura humana con el sistema circulatorio, mangueras, Arduino UNO y el tanque con la bomba" },
    { foto: "modelo-trasera.webp", texto: "Parte trasera del prototipo con el cableado de los LEDs y el Arduino en su base" },
    { foto: "modelo-acostado.webp", texto: "Prototipo con el tanque, las mangueras y el Arduino UNO" },
    { foto: "vista-superior.webp", texto: "Vista superior de las mangueras recorriendo el tronco, los brazos y las piernas" },
    { foto: "tanque.webp", texto: "Tanque impreso en 3D con la manguera y el cable de la bomba" },
    { foto: "diagrama-bloques.webp", texto: "Diagrama de bloques del sistema de ultrafiltración con UFR como entrada y VT como salida" },
    { foto: "simulink-funcion-transferencia.webp", texto: "Modelo en Simulink con la función de transferencia VT(s)/UFR(s)" },
    { foto: "polos-plano-s.webp", texto: "Polos del sistema en el plano s: −0.81, −0.20 y 0" },
    { foto: "simulacion-matlab.webp", texto: "Simulación en MATLAB de la respuesta del volumen del tronco" },
    { foto: "respuesta-escalon.webp", texto: "Respuesta al escalón: el volumen del tronco baja sin estabilizarse" },
    { foto: "respuesta-impulso.webp", texto: "Respuesta al impulso: el volumen cae y luego se estabiliza" }
  ],
  videos: [
    { url: "https://youtu.be/1jTDybP0FUw", titulo: "El prototipo funcionando" },
    { url: "https://youtu.be/u-8VKOQWTL0", titulo: "El prototipo funcionando, parte 2" }
  ],
  archivos: [
    { nombre: "modelo-ultrafiltracion-3mf.zip", descripcion: "Todas las piezas en un solo archivo" },
    { nombre: "tanque-y-tuberias-bambu.3mf", descripcion: "Proyecto de Bambu Studio con el tanque, la tapa y los tubos en 8 placas" },
    { nombre: "base-muneco.3mf", descripcion: "Base de la figura con espacio para el Arduino" },
    { nombre: "tapa-de-tanque.3mf", descripcion: "Tapa del tanque con los agujeros de la manguera y el cable" },
    { nombre: "tapa-de-vidas.3mf", descripcion: "Tapa circular con ranura" },
    { nombre: "tubo-motor.3mf", descripcion: "Pieza de prueba para el tubo de la bomba" },
    { nombre: "tubo-90-salida-tanque.3mf", descripcion: "Codo de 90° para la salida del tanque" },
    { nombre: "tubo-90-grados.3mf", descripcion: "Codo de 90°" },
    { nombre: "tubo-45-grados.3mf", descripcion: "Codo de 45°" },
    { nombre: "tubo-en-u.3mf", descripcion: "Tubo en U" },
    { nombre: "u-grande.3mf", descripcion: "Tubo en U grande" }
  ]
});

;
PRISMA._carpeta = "monitor-emg";
/* Monitor de actividad muscular EMG
   Proyecto final de Instrumentación Biomédica (ULACIT, II cuatrimestre 2026). */
PRISMA.proyecto({
  titulo: "Monitor de actividad muscular EMG",
  categoria: "Universidad",
  fecha: "2026",
  areas: ["Electrónica", "Impresión 3D", "Programación"],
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
PRISMA._carpeta = "medidor-frecuencia-cardiaca";
/* Medidor de frecuencia cardíaca por fotopletismografía con LM358 y Arduino
   Proyecto final de Circuitos Integrados Lineales (ULACIT, Ingeniería Biomédica, diciembre 2025). */
PRISMA.proyecto({
  titulo: "Medidor de frecuencia cardíaca con LM358 y Arduino",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  areas: ["Electrónica", "Programación"],
  resumen: "Medidor de pulso por fotopletismografía: un LED infrarrojo y un fototransistor detectan el latido, un LM358 amplifica la señal y un Arduino calcula los BPM y los muestra en una pantalla LCD.",
  contexto: [
    "Proyecto final del curso Circuitos Integrados Lineales. El objetivo fue entender por dentro lo que hacen los sensores de pulso comerciales: captar una señal fisiológica muy débil, acondicionarla con amplificadores operacionales y convertirla en un número de pulsaciones por minuto.",
    "Funciona por fotopletismografía (PPG): el LED infrarrojo ilumina el dedo y el fototransistor recibe la luz que regresa. Con cada latido aumenta el volumen de sangre en los capilares, se absorbe más luz y cambia la corriente del fototransistor.",
    "Esa variación es de pocos milivoltios, así que pasa por un LM358. La primera etapa es un amplificador no inversor con ganancia 1 + 100 kΩ / 1 kΩ = 101. La segunda compara la señal con un umbral ajustable con un potenciómetro y enciende un LED con cada latido. El LM358 se eligió porque trabaja con una sola fuente de 5 V, acepta entradas cercanas a tierra y trae dos amplificadores en un solo integrado.",
    "El circuito se diseñó y simuló primero en Multisim y después se armó en protoboard. Al principio la señal tenía mucho ruido; con ajustes en el circuito y revisando las conexiones se logró una lectura más estable.",
    "El Arduino lee la señal en A0. Cuando supera el umbral de 530 y el BPM calculado es de 201 o menos, enciende el LED del pin 13 y el buzzer del pin 2 y dibuja un corazón en la LCD 16×2; también muestra el valor de BPM en todo momento. La medición es sensible al movimiento, a la presión del dedo y a la luz ambiente, algo normal en sensores PPG básicos."
  ],
  componentes: [
    { nombre: "Arduino Nano", funcion: "Lee la señal del sensor, calcula los BPM y controla la pantalla, el LED y el buzzer." },
    { nombre: "LED infrarrojo", funcion: "Ilumina el dedo para medir los cambios de volumen de sangre." },
    { nombre: "Fototransistor", funcion: "Recibe la luz reflejada y la convierte en una señal eléctrica que sigue el pulso." },
    { nombre: "Amplificador operacional LM358", funcion: "Amplifica la señal 101 veces y la compara con un umbral para detectar cada latido." },
    { nombre: "Potenciómetro de 100 kΩ", funcion: "Ajusta el umbral de detección del latido." },
    { nombre: "Resistencias (100 Ω, 220 Ω, 1 kΩ, 10 kΩ y 100 kΩ)", funcion: "Limitan la corriente de los LEDs, polarizan el fototransistor y fijan la ganancia." },
    { nombre: "Capacitor de 1 µF", funcion: "Acopla la señal del sensor a la etapa de amplificación." },
    { nombre: "LED rojo", funcion: "Parpadea con cada latido detectado por el circuito analógico." },
    { nombre: "Pantalla LCD 16×2", funcion: "Muestra los BPM y un corazón que parpadea con el pulso." },
    { nombre: "Buzzer", funcion: "Suena con cada latido." },
    { nombre: "Protoboard y cables", funcion: "Montaje del circuito." }
  ],
  especificaciones: {
    "Curso": "Circuitos Integrados Lineales, ULACIT",
    "Principio": "Fotopletismografía (PPG)",
    "Amplificador": "LM358, una sola fuente de 5 V",
    "Ganancia": "101 (1 + 100 kΩ / 1 kΩ)",
    "Umbral en Arduino": "530 en A0",
    "Pantalla": "LCD 16×2",
    "Simulación": "Multisim 14"
  },
  fotos: [
    { foto: "circuito-protoboard.webp", texto: "Circuito armado en protoboard con el Arduino Nano, el LM358, el sensor infrarrojo y el potenciómetro" },
    { foto: "esquematico-multisim.webp", texto: "Esquemático en Multisim: sensor infrarrojo, etapa de ganancia y comparador con el LM358" },
    { foto: "simulacion-senal.webp", texto: "Gráfica de la señal: en rojo la señal detectada y en azul la señal amplificada" }
  ],
  codigo: [
    { archivo: "medidor-frecuencia-cardiaca.ino", titulo: "Programa principal", nota: "Transcrito de las capturas del informe. La función interruptSetup(), que calcula el BPM con una interrupción, está en otra pestaña del Arduino IDE y no aparece en el informe." }
  ],
  archivos: [
    { nombre: "medidor-frecuencia-cardiaca.ms14", descripcion: "Circuito completo para abrir y simular en Multisim 14" }
  ]
});

;
PRISMA._carpeta = "protesis-hallux";
/* Prótesis biomecánica del hallux
   Proyecto final universitario (ULACIT, Ingeniería Biomédica, abril 2025). */
PRISMA.proyecto({
  titulo: "Prótesis biomecánica del hallux",
  categoria: "Universidad",
  fecha: "2025",
  areas: ["Biomecánica"],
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
PRISMA._carpeta = "protesis-dedo-indice";
/* Prótesis modular de dedo índice
   Proyecto final del Laboratorio de Elementos de Biomecánica (ULACIT, Ingeniería Biomédica, diciembre 2024). */
PRISMA.proyecto({
  titulo: "Prótesis modular de dedo índice",
  categoria: "Universidad",
  tipo: "Diseño 3D",
  fecha: "2024",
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

;
PRISMA._carpeta = "phalan-md";
/* Phalan-MD, prótesis de falange medial y distal
   Proyecto final de Regulaciones y Certificaciones Biomédicas (ULACIT, Ingeniería Biomédica, diciembre 2024). */
PRISMA.proyecto({
  titulo: "Phalan-MD, prótesis de falange del índice",
  categoria: "Universidad",
  tipo: "Dispositivo médico",
  fecha: "2024",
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

;
PRISMA._carpeta = "control-motores-protesis";
/* Control lógico de motores para una línea de manufactura de prótesis
   Proyecto final de Aplicaciones de Electrónica Digital (ULACIT, Ingeniería Biomédica, agosto 2025). */
PRISMA.proyecto({
  titulo: "Control de motores para manufactura de prótesis",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  areas: ["Electrónica", "Impresión 3D", "Programación"],
  resumen: "Circuito lógico que coordina cuatro motores de una línea de prótesis con reglas de seguridad y apagado global, simulado con compuertas y llevado a un panel con Arduino.",
  contexto: [
    "Proyecto final del curso Aplicaciones de Electrónica Digital. La línea simulada tiene cuatro motores: cinta transportadora (M1), bomba de lubricación (M2), sierra láser (M3) y pulidora (M4), controlados con cuatro interruptores (S1 a S4).",
    "Las reglas son de seguridad: M1 solo arranca con S1 y S2 activos, M2 sigue siempre a M1, la sierra y la pulidora nunca trabajan juntas, la pulidora no puede funcionar con la cinta encendida y, si S3 y S4 se activan al mismo tiempo, todo el sistema se apaga.",
    "De esas reglas salen las ecuaciones: EN = ¬(S3 ∧ S4) como habilitación global, M1 = EN ∧ S1 ∧ S2, M2 = M1, M3 = EN ∧ S3 ∧ ¬S4 y M4 = EN ∧ S4 ∧ ¬M1. Se armaron en Multisim con compuertas AND de dos entradas, una NAND para el apagado global y una NOT, y se probaron todas las combinaciones con una tabla de verificación.",
    "En el montaje con compuertas en protoboard apareció un caso en que M1 y M4 se encendían juntos, porque faltaban inversores en S4 y M1. Se corrigió con la compuerta NOT. También se propuso M4 = EN ∧ S4 ∧ (¬S1 ∨ ¬S2), que depende solo de las entradas y evita pulsos falsos (hazard estático).",
    "Como mejora, la lógica pasó a un Arduino UNO: los cuatro botones entran por los pines 5, 4, 3 y 2 con resistencia pull-up interna, y cada motor se representa con un microservo (pines 6, 9, 10 y 11) que gira a 90° cuando está encendido y vuelve a 0° cuando está apagado. En el código el paro total se activa con S3 y S4 juntos y también si se pide la cinta (S1 y S2) junto con la pulidora (S4). Así hay menos integrados en la protoboard y las reglas se cambian en el código sin recablear. La versión final va en una carcasa impresa en 3D con un botón por motor y un ícono de cada proceso."
  ],
  componentes: [
    { nombre: "Arduino UNO", funcion: "Ejecuta la lógica de control en la versión final." },
    { nombre: "Botones S1 a S4 (4)", funcion: "Son las entradas manuales que piden encender cada parte de la línea; en el Arduino van con pull-up interna y se activan al presionar." },
    { nombre: "Microservos M1 a M4 (4)", funcion: "Representan los motores: giran a 90° cuando el motor está encendido y vuelven a 0° al apagarse." },
    { nombre: "LEDs y resistencias", funcion: "Indican el estado de cada salida en la versión con compuertas." },
    { nombre: "Compuertas AND de 2 entradas", funcion: "Combinan las condiciones de cada motor en la versión con compuertas." },
    { nombre: "Compuerta NAND de 2 entradas", funcion: "Genera la habilitación global que apaga todo con S3 y S4 activos." },
    { nombre: "Compuerta NOT", funcion: "Invierte la señal para que la sierra y la pulidora no trabajen juntas." },
    { nombre: "Fuente de 5 V", funcion: "Alimenta el circuito." },
    { nombre: "Carcasa impresa en 3D", funcion: "Base con espacio para el Arduino y la batería, caja de motores y tapas para botones, servos e íconos. Los archivos están abajo para descargar." }
  ],
  especificaciones: {
    "Curso": "Aplicaciones de Electrónica Digital, ULACIT",
    "Tipo de lógica": "Combinacional",
    "Entradas": "4 interruptores (S1 a S4)",
    "Salidas": "4 motores (M1 a M4)",
    "Seguridad": "Apagado global con S3 y S4",
    "Simulación": "Multisim y Tinkercad",
    "Versión final": "Arduino UNO en panel impreso en 3D"
  },
  fotos: [
    { foto: "panel-arduino.webp", texto: "Panel de control impreso en 3D junto al Arduino UNO, con un botón e ícono por motor" },
    { foto: "todo-activo.webp", texto: "Panel con los motores activos" },
    { foto: "detalle-panel.webp", texto: "Detalle del panel: servos arriba, indicadores encendidos y botones de cada proceso" },
    { foto: "circuito-multisim.webp", texto: "Circuito lógico en Multisim con compuertas AND, NAND y NOT" },
    { foto: "multisim-m1-m2-m3.webp", texto: "Simulación en Multisim con M1, M2 y M3 encendidos" },
    { foto: "protoboard-compuertas.webp", texto: "Primera versión en protoboard con compuertas lógicas" },
    { foto: "protoboard-m1-m4.webp", texto: "Prueba en protoboard donde M1 y M4 encendían juntos, el error que se corrigió" },
    { foto: "render-caja-motores.webp", texto: "Diseño 3D de la caja de motores" },
    { foto: "render-base-arduino.webp", texto: "Diseño 3D de la base para el Arduino y la batería" }
  ],
  videos: [
    { url: "https://youtu.be/uILCJlI0-yc", titulo: "El panel funcionando" }
  ],
  enlaces: [
    { texto: "Ver simulación en Tinkercad", url: "https://www.tinkercad.com/things/hLARNPVOVFD/editel?sharecode=gEy8CjL9oqc5ALGDw7jUvBgRX7trngJ0wwwkalCLxac" }
  ],
  codigo: [
    { archivo: "control-motores.ino", titulo: "Programa completo", nota: "Lee los cuatro botones, aplica las reglas de seguridad y mueve cada servo a 90° (encendido) o 0° (apagado)." }
  ],
  archivos: [
    { nombre: "carcasa-completa-bambu.3mf", descripcion: "Todas las piezas acomodadas en placas, listo para abrir en Bambu Studio" },
    { nombre: "base-arduino-bateria.3mf", descripcion: "Base que sostiene el Arduino UNO y la batería" },
    { nombre: "tapa-base-arduino.3mf", descripcion: "Tapa de la base del Arduino" },
    { nombre: "caja-motores.3mf", descripcion: "Caja donde van los cuatro microservos" },
    { nombre: "tapa-motor.3mf", descripcion: "Tapa de la caja de motores" },
    { nombre: "tapa-botones.3mf", descripcion: "Tapa de la zona de los botones" },
    { nombre: "tapa-led.3mf", descripcion: "Tapa de la zona de los indicadores" },
    { nombre: "simbolos.3mf", descripcion: "Cuatro placas con el ícono de cada proceso" }
  ]
});

;
PRISMA._carpeta = "comunicador-eog";
/* Sistema de comunicación por electrooculografía (EOG)
   Proyecto final del Laboratorio de Fisiología Molecular y Celular (ULACIT, marzo 2025). */
PRISMA.proyecto({
  titulo: "Comunicador por movimiento ocular (EOG)",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  areas: ["Electrónica"],
  resumen: "Prototipo que registra los movimientos de los ojos con electrooculografía para que personas con ELA puedan comunicarse sin mover el cuerpo.",
  contexto: [
    "La esclerosis lateral amiotrófica (ELA) daña las neuronas motoras y, con el tiempo, quita la capacidad de hablar y de moverse. En la mayoría de los casos la persona conserva el control de los ojos, y este proyecto aprovecha eso.",
    "La electrooculografía mide el potencial eléctrico entre la córnea y la retina. Con electrodos junto a los ojos, cada mirada a un lado produce un cambio de voltaje que se puede leer. La meta es que la persona elija letras, palabras o símbolos en una interfaz digital.",
    "El circuito tiene cinco etapas. Primero un amplificador de instrumentación capta la pequeña diferencia de potencial entre los electrodos. Luego un filtro pasa altas de 5 Hz quita el voltaje constante y estabiliza la línea base, y un pasa bajas de 10 Hz quita el ruido de alta frecuencia; ambos llevan una etapa de ganancia.",
    "Después, un filtro de muesca elimina los 60 Hz de la red eléctrica, un sumador inversor sube la señal a un rango positivo para no dañar el Arduino, y un seguidor inversor la vuelve a poner en su sentido original. El Arduino lee el resultado y lo grafica.",
    "En las pruebas la señal tenía ruido eléctrico y muscular, pero los patrones eran claros: mirar a la derecha da un pico positivo, mirar a la izquierda un pico negativo y la mirada fija deja la señal estable. Eso basta para una interfaz de «sí» o «no» o para navegar un menú.",
    "El circuito se basó en un modelo de Tinkercad de P4H Bionics. Proyecto en equipo de cinco estudiantes; es un prototipo académico y no un dispositivo médico."
  ],
  componentes: [
    { nombre: "Electrodos de superficie (3)", funcion: "Dos junto a los ojos (izquierdo y derecho) captan la señal y uno en la frente sirve de referencia." },
    { nombre: "Amplificadores operacionales TL084 (2)", funcion: "Forman el amplificador de instrumentación, los filtros, el sumador y el seguidor." },
    { nombre: "Baterías de 9 V (2)", funcion: "Alimentan los amplificadores, sin conexión a la red eléctrica." },
    { nombre: "Resistencias", funcion: "Fijan la ganancia y las frecuencias de corte de cada etapa." },
    { nombre: "Capacitores", funcion: "Forman los filtros pasa altas, pasa bajas y de muesca." },
    { nombre: "Diodo", funcion: "Forma parte de las etapas finales que acondicionan la señal." },
    { nombre: "Placa compatible con Arduino UNO", funcion: "Lee la señal analógica en A0 y la grafica en la computadora." },
    { nombre: "Protoboard y cables", funcion: "Conectan el circuito sin soldar." }
  ],
  especificaciones: {
    "Curso": "Laboratorio de Fisiología Molecular y Celular, ULACIT",
    "Señal": "Electrooculografía (EOG)",
    "Filtros": "Pasa altas 5 Hz, pasa bajas 10 Hz y muesca 60 Hz",
    "Amplificadores": "2 × TL084",
    "Alimentación": "2 × 9 V",
    "Lectura": "Arduino, entrada analógica A0",
    "Equipo": "5 estudiantes"
  },
  fotos: [
    { foto: "circuito-protoboard.webp", texto: "Circuito EOG en protoboard junto a la placa compatible con Arduino" },
    { foto: "prueba-eog.webp", texto: "Prueba con electrodos en el rostro y la señal en la computadora (rostro difuminado)" },
    { foto: "senal-eog.webp", texto: "Señal EOG graficada: los picos marcan las miradas a la derecha y a la izquierda" }
  ],
  videos: [],
  archivos: []
});

;
PRISMA._carpeta = "detector-caidas";
/* Detector de caídas para pacientes con problemas neuromusculares
   Taller práctico 4 de Microprocesadores (ULACIT, Ingeniería Biomédica, 2025). */
PRISMA.proyecto({
  titulo: "Detector de caídas con pantalla LCD",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  areas: ["Electrónica", "Programación"],
  resumen: "Detector de caídas con Arduino UNO para pacientes con problemas neuromusculares: alerta con LED y buzzer, pide confirmación y guarda el historial en la EEPROM.",
  contexto: [
    "Taller práctico del curso de Microprocesadores. El sistema final usaría un acelerómetro; en el prototipo un potenciómetro simula la señal de caída.",
    "Si la lectura pasa de 800 y se mantiene así medio segundo, el sistema lo toma como una caída: enciende el LED y el buzzer y en la pantalla aparece «Posible caída! Confirma con OK».",
    "Si la persona presiona OK dentro de un segundo, el evento se guarda como «Todo en orden». Si no responde, se guarda como estado MAL para que alguien la revise.",
    "Cada evento guarda el tiempo desde el arranque y su estado. La EEPROM funciona como un buffer circular de 20 eventos con un encabezado que lleva el índice y la cantidad, así siempre quedan los más recientes aunque se vaya la luz.",
    "Una pantalla LCD de 16×2 con I2C muestra los mensajes en tiempo real, y el segundo botón recorre el historial del más antiguo al más reciente. Trabajo en equipo de tres estudiantes."
  ],
  componentes: [
    { nombre: "Arduino UNO", funcion: "Detecta la caída, controla las alertas y guarda los eventos." },
    { nombre: "Potenciómetro (A0)", funcion: "Simula la señal del acelerómetro que indicaría una caída." },
    { nombre: "Pantalla LCD 16×2 con módulo I2C", funcion: "Muestra el estado y el historial de eventos." },
    { nombre: "Buzzer (D2)", funcion: "Alarma sonora cuando se detecta una caída." },
    { nombre: "LED (D3)", funcion: "Alarma visual mientras el evento está activo." },
    { nombre: "Botón OK (D4)", funcion: "La persona confirma que está bien." },
    { nombre: "Botón historial (D5)", funcion: "Muestra los eventos guardados en la pantalla y en el monitor serial." },
    { nombre: "Resistencias", funcion: "Limitan la corriente del LED y fijan el nivel de los botones." },
    { nombre: "Protoboard y cables", funcion: "Conectan el circuito sin soldar." }
  ],
  especificaciones: {
    "Curso": "Microprocesadores, ULACIT",
    "Placa": "Arduino UNO",
    "Detección": "Lectura mayor a 800 durante 0,5 s",
    "Tiempo de respuesta": "1 s para confirmar",
    "Memoria": "EEPROM, buffer circular de 20 eventos",
    "Pantalla": "LCD 16×2 por I2C",
    "Lenguaje": "C++ (Arduino)"
  },
  fotos: [
    { foto: "posible-caida.webp", texto: "La pantalla pide confirmar con OK después de detectar una posible caída" },
    { foto: "sistema-listo.webp", texto: "Pantalla de inicio: sistema listo" },
    { foto: "todo-en-orden.webp", texto: "Caída confirmada a tiempo: todo en orden" },
    { foto: "no-respondio.webp", texto: "Sin respuesta a tiempo: el evento queda en estado MAL" },
    { foto: "evento-mal.webp", texto: "Historial de la EEPROM mostrando el evento 19 en estado MAL" }
  ],
  codigo: [
    { archivo: "detector-caidas.ino", titulo: "Estructura del programa", nota: "El informe solo incluye partes del código. Aquí está lo que aparece; las funciones marcadas con { ... } se explican en el informe pero su contenido no se publicó." }
  ],
  videos: [],
  archivos: []
});

;
PRISMA._carpeta = "recordatorio-medicamentos";
/* Recordatorio de medicamentos según condiciones fisiológicas
   Taller práctico 3 de Microprocesadores (ULACIT, Ingeniería Biomédica, 2025). */
PRISMA.proyecto({
  titulo: "Recordatorio de medicamentos por signos vitales",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  areas: ["Electrónica", "Programación"],
  resumen: "Sistema con Arduino UNO que vigila pulso, temperatura y respuesta galvánica de la piel, avisa cuando algo sale de rango y guarda cada evento en la EEPROM.",
  contexto: [
    "Taller práctico del curso de Microprocesadores. La idea es recordarle a la persona que tome su medicamento cuando el cuerpo muestra una condición anómala.",
    "Se simulan tres señales: dos potenciómetros hacen de frecuencia cardíaca y temperatura, y una fotorresistencia hace de respuesta galvánica de la piel (GSP).",
    "Cada 0,5 segundos el programa revisa los rangos: fiebre por encima de 38,0 °C, pulso menor a 50 o mayor a 100 ppm, y estrés cuando la GSP baja de 400. Cada condición tiene su LED y cualquiera de ellas enciende el buzzer.",
    "Con tres botones la persona confirma la alarma, la ignora o consulta el historial en el monitor serial. Cada evento guarda su tipo, los valores de pulso, temperatura y GSP, y si se confirmó o se ignoró.",
    "Los eventos se guardan en la EEPROM, así que se conservan aunque el Arduino se reinicie. Caben 20; al llegar al límite se vuelve a escribir desde el inicio. El código usa dos clases, Evento y SistemaMonitoreo. Trabajo en equipo de tres estudiantes."
  ],
  componentes: [
    { nombre: "Arduino UNO", funcion: "Lee las señales, decide las alarmas y guarda los eventos en su EEPROM." },
    { nombre: "Potenciómetro de pulso (A0)", funcion: "Simula la frecuencia cardíaca, de 1 a 200 ppm." },
    { nombre: "Potenciómetro de temperatura (A1)", funcion: "Simula la temperatura corporal, de 35,0 a 42,0 °C." },
    { nombre: "Fotorresistencia (A2)", funcion: "Simula la respuesta galvánica de la piel (GSP)." },
    { nombre: "LED de pulso (D3)", funcion: "Se enciende con el pulso fuera de rango." },
    { nombre: "LED de temperatura (D4)", funcion: "Se enciende con fiebre." },
    { nombre: "LED de GSP (D5)", funcion: "Se enciende con estrés." },
    { nombre: "Buzzer (D6)", funcion: "Alarma sonora mientras alguna señal esté fuera de rango." },
    { nombre: "Botón confirmar (D7)", funcion: "Guarda la alarma como confirmada." },
    { nombre: "Botón ignorar (D8)", funcion: "Guarda la alarma como ignorada." },
    { nombre: "Botón mostrar (D9)", funcion: "Imprime los eventos guardados en el monitor serial." },
    { nombre: "Resistencias", funcion: "Limitan la corriente de los LEDs y forman el divisor de la fotorresistencia." },
    { nombre: "Protoboard y cables", funcion: "Conectan el circuito sin soldar." }
  ],
  especificaciones: {
    "Curso": "Microprocesadores, ULACIT",
    "Placa": "Arduino UNO",
    "Señales": "Pulso, temperatura y GSP (simuladas)",
    "Revisión": "Cada 0,5 s",
    "Memoria": "EEPROM, 20 eventos de 8 bytes",
    "Simulación": "Tinkercad",
    "Lenguaje": "C++ (Arduino), con clases"
  },
  fotos: [
    { foto: "circuito-fisico.webp", texto: "Circuito armado con Arduino, dos potenciómetros, fotorresistencia, LEDs y botones" },
    { foto: "alarma-encendida.webp", texto: "Prueba con los LEDs de alarma encendidos" },
    { foto: "circuito-tinkercad.webp", texto: "Circuito del sistema en Tinkercad" }
  ],
  codigo: [
    { archivo: "recordatorio-medicamentos.ino", titulo: "Programa completo" }
  ],
  videos: [],
  archivos: []
});

;
PRISMA._carpeta = "monitor-temperatura-corporal";
/* Monitor de temperatura corporal con Arduino UNO
   Taller práctico 2 de Microprocesadores (ULACIT, Ingeniería Biomédica, 2025). */
PRISMA.proyecto({
  titulo: "Monitor de temperatura corporal",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  areas: ["Electrónica", "Programación"],
  resumen: "Sistema con Arduino UNO que clasifica la temperatura corporal en hipotermia, normal o fiebre con LEDs y buzzer, y calcula el promedio de las últimas lecturas.",
  contexto: [
    "Taller práctico del curso de Microprocesadores. Un potenciómetro conectado a A0 hace de sensor y el programa convierte su lectura a una temperatura entre 30,0 y 42,0 °C.",
    "Según el valor, el sistema marca tres estados: hipotermia por debajo de 36,5 °C (LED amarillo), normal entre 36,5 y 37,7 °C (LED verde) y fiebre por encima de 37,7 °C (LED rojo).",
    "Con fiebre o hipotermia suena un buzzer a 1 kHz, siempre que el interruptor deslizante lo tenga habilitado. Así se puede silenciar la alarma sin apagar el monitor.",
    "Cada medio segundo se guarda una lectura en un arreglo circular de 10 valores. Al presionar el botón, el monitor serial muestra el promedio de esas lecturas.",
    "El código está organizado en dos clases: Temperatura, que escala la lectura a grados Celsius, y Alarmas, que maneja los LEDs y el buzzer. Trabajo en equipo de tres estudiantes."
  ],
  componentes: [
    { nombre: "Arduino UNO", funcion: "Lee el sensor, decide el estado y controla las alertas." },
    { nombre: "Potenciómetro", funcion: "Simula el sensor de temperatura en la entrada A0 (30 a 42 °C)." },
    { nombre: "LED rojo (D4)", funcion: "Indica fiebre." },
    { nombre: "LED amarillo (D5)", funcion: "Indica hipotermia." },
    { nombre: "LED verde (D6)", funcion: "Indica temperatura normal." },
    { nombre: "Buzzer piezoeléctrico (D7)", funcion: "Alarma sonora cuando la temperatura sale del rango normal." },
    { nombre: "Interruptor deslizante (D2)", funcion: "Habilita o silencia el buzzer." },
    { nombre: "Botón pulsador (D3)", funcion: "Muestra en el monitor serial el promedio de las últimas 10 lecturas." },
    { nombre: "Resistencias", funcion: "Limitan la corriente de los LEDs." },
    { nombre: "Protoboard y cables", funcion: "Conectan el circuito sin soldar." }
  ],
  especificaciones: {
    "Curso": "Microprocesadores, ULACIT",
    "Placa": "Arduino UNO",
    "Rango simulado": "30,0 a 42,0 °C",
    "Rango normal": "36,5 a 37,7 °C",
    "Lecturas": "Cada 0,5 s, promedio de 10",
    "Simulación": "Tinkercad",
    "Lenguaje": "C++ (Arduino), con clases"
  },
  fotos: [
    { foto: "circuito-fisico.webp", texto: "Monitor de temperatura armado en protoboard con Arduino UNO" },
    { foto: "prueba-potenciometro.webp", texto: "Prueba girando el potenciómetro para cambiar la temperatura simulada" },
    { foto: "circuito-tinkercad.webp", texto: "Circuito en Tinkercad con LEDs, buzzer, interruptor y botón" }
  ],
  codigo: [
    { archivo: "monitor-temperatura.ino", titulo: "Programa completo" }
  ],
  videos: [],
  archivos: []
});

;
PRISMA._carpeta = "alu-arduino";
/* ALU de 4 bits con Arduino UNO
   Taller práctico 1 de Microprocesadores (ULACIT, Ingeniería Biomédica, mayo 2025). */
PRISMA.proyecto({
  titulo: "ALU de 4 bits con Arduino UNO",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  areas: ["Electrónica", "Programación"],
  resumen: "Unidad aritmético-lógica que suma, resta, multiplica y divide dos números de 4 bits ingresados con DIP switches y muestra el resultado en binario con LEDs.",
  contexto: [
    "Taller práctico del curso de Microprocesadores para entender cómo funciona una ALU, la parte del procesador que hace las operaciones aritméticas y lógicas.",
    "Dos DIP switches de 4 posiciones ingresan los números A y B en binario, de 0 a 15. Un tercer DIP switch de 2 posiciones elige una de cuatro operaciones: suma, resta, multiplicación o división.",
    "El Arduino lee los interruptores, arma cada número con desplazamiento de bits, ejecuta la operación y enciende 4 LEDs con el resultado en binario. Cada operación también se imprime en el monitor serial.",
    "Si el resultado no cabe en 4 bits (mayor a 15 o negativo) o se intenta dividir entre cero, los LEDs parpadean tres veces como alerta.",
    "El circuito se diseñó y probó primero en Tinkercad y luego se armó en protoboard. Trabajo en equipo de tres estudiantes."
  ],
  componentes: [
    { nombre: "Arduino UNO", funcion: "Ejecuta el programa: lee las entradas, calcula y enciende los LEDs." },
    { nombre: "DIP switch de 4 posiciones (A)", funcion: "Ingresa el primer número en binario, de 0 a 15." },
    { nombre: "DIP switch de 4 posiciones (B)", funcion: "Ingresa el segundo número en binario, de 0 a 15." },
    { nombre: "DIP switch de 2 posiciones", funcion: "Selecciona la operación: suma, resta, multiplicación o división." },
    { nombre: "LEDs (4)", funcion: "Muestran el resultado en binario y parpadean cuando hay un error." },
    { nombre: "Resistencias", funcion: "Limitan la corriente de los LEDs y fijan el nivel de las entradas de los interruptores." },
    { nombre: "Protoboard y cables", funcion: "Conectan todo el circuito sin soldar." }
  ],
  especificaciones: {
    "Curso": "Microprocesadores, ULACIT",
    "Placa": "Arduino UNO",
    "Entradas": "2 números de 4 bits y 2 bits de operación",
    "Salida": "4 LEDs en binario y monitor serial",
    "Simulación": "Tinkercad",
    "Lenguaje": "C++ (Arduino)"
  },
  fotos: [
    { foto: "circuito-fisico.webp", texto: "ALU armada en protoboard con Arduino UNO, DIP switches y LEDs encendidos" },
    { foto: "circuito-tinkercad.webp", texto: "Circuito de la ALU en Tinkercad con el monitor serial" },
    { foto: "operaciones-serial.webp", texto: "Monitor serial con suma, resta y división de A = 1 y B = 1" },
    { foto: "resultado-excede.webp", texto: "Suma de 9 + 9: el resultado pasa de 15 y los LEDs avisan con parpadeo" },
    { foto: "esquematico.webp", texto: "Esquemático del circuito generado en Tinkercad" }
  ],
  codigo: [
    { archivo: "alu-arduino.ino", titulo: "Programa completo" }
  ],
  videos: [],
  archivos: []
});

;
PRISMA._carpeta = "alarma-luz-ldr";
/* Alarma con fotorresistor (LDR)
   Aplicación práctica 2 (ULACIT, Ingeniería Biomédica, julio 2025). */
PRISMA.proyecto({
  titulo: "Alarma con fotorresistor (LDR)",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  areas: ["Electrónica"],
  resumen: "Alarma de luz con un fotorresistor, un transistor BC547 y un buzzer: suena cuando entra luz, simulada en Multisim y armada en protoboard.",
  contexto: [
    "Aplicación práctica basada en el experimento «The Cookie Jar Alarm» del libro A Beginner's Guide to Circuits (Dahl, 2018): una alarma que suena cuando alguien abre un frasco y entra luz.",
    "El fotorresistor (LDR) y una resistencia de 1 kΩ forman un divisor de tensión que polariza la base del transistor. A oscuras el LDR tiene unos 200 kΩ y la base recibe cerca de 0,04 V, muy poco para encender el transistor.",
    "Con luz el LDR baja a unos 10 kΩ o menos y la base recibe cerca de 0,8 V. Al pasar de 0,7 V el transistor conduce, la corriente pasa por el buzzer y suena la alarma.",
    "El circuito se simuló en Multisim, con un potenciómetro en lugar del LDR para variar la luz, y se midieron voltajes y corrientes con sondas. Luego se armó en una protoboard pequeña con batería de 9 V.",
    "En la práctica se midieron 4,2 V donde la simulación daba 4,5 V, un error del 6,67 %. Trabajo en equipo de siete estudiantes."
  ],
  componentes: [
    { nombre: "Fotorresistor (LDR)", funcion: "Cambia su resistencia con la luz: unos 200 kΩ a oscuras y 10 kΩ o menos con luz." },
    { nombre: "Resistencia de 1 kΩ", funcion: "Forma el divisor de tensión con el LDR para polarizar la base." },
    { nombre: "Transistor NPN BC547", funcion: "Funciona como interruptor: deja pasar corriente al buzzer cuando hay luz." },
    { nombre: "Buzzer activo", funcion: "Suena cuando el transistor conduce." },
    { nombre: "Batería de 9 V", funcion: "Alimenta todo el circuito." },
    { nombre: "Protoboard y cables", funcion: "Conectan el circuito sin soldar." }
  ],
  especificaciones: {
    "Carrera": "Ingeniería Biomédica, ULACIT",
    "Alimentación": "9 V",
    "Transistor": "BC547 (NPN)",
    "Encendido": "Base por encima de 0,7 V",
    "Simulación": "Multisim",
    "Error medido": "6,67 % en voltaje",
    "Equipo": "7 estudiantes"
  },
  fotos: [
    { foto: "circuito-protoboard.webp", texto: "Alarma armada en protoboard con LDR, transistor BC547 y buzzer" },
    { foto: "diagrama-multisim.webp", texto: "Diagrama del circuito en Multisim" },
    { foto: "mediciones-multisim.webp", texto: "Simulación en Multisim con sondas de voltaje y corriente" }
  ],
  videos: [],
  archivos: []
});

;
PRISMA._carpeta = "guia-python";
/* Guía de Python desde cero
   Portafolio del curso Fundamentos de Tecnologías de la Información (ULACIT, agosto 2024). */
PRISMA.proyecto({
  titulo: "Guía de Python desde cero",
  categoria: "Universidad",
  tipo: "Programación",
  fecha: "2024",
  areas: ["Programación"],
  resumen: "Guía de 28 páginas para aprender Python desde cero: algoritmos, pseudocódigo, diagramas de flujo, variables, condiciones, funciones, listas, ciclos y manejo de errores. PDF gratis.",
  contexto: [
    "La hice como portafolio del curso Fundamentos de Tecnologías de la Información. Reúne lo visto en clase durante diez semanas y lo que fui aprendiendo por fuera, con la idea de que sirva para empezar a programar sin saber nada.",
    "Empieza por la lógica antes del código: qué es un algoritmo, cómo escribirlo en pseudocódigo y cómo dibujarlo en un diagrama de flujo, con ejemplos de la vida diaria como cocinar pasta o planchar una camisa.",
    "Luego pasa a Python: cómo instalarlo y elegir un editor (IDLE, VS Code o PyCharm), print() e input(), variables, tipos de datos, números enteros y decimales, y operadores de comparación.",
    "Después vienen las estructuras: if, elif y else, funciones con def, listas y sus métodos, tuplas, diccionarios, los ciclos while y for, y el manejo de errores con try, except y finally.",
    "Cada tema trae código de ejemplo con lo que se ve en la terminal, flechas que explican cada parte y referencias a videos y páginas para profundizar. El PDF se puede descargar gratis."
  ],
  especificaciones: {
    "Curso": "Fundamentos de Tecnologías de la Información, ULACIT",
    "Lenguaje": "Python",
    "Nivel": "Desde cero",
    "Páginas": "28",
    "Temas": "15",
    "Editores": "IDLE, VS Code y PyCharm",
    "Formato": "PDF, 2,5 MB"
  },
  fotos: [
    { foto: "portada.webp", texto: "Portada de la guía Cómo programar en Python" },
    { foto: "indice.webp", texto: "Índice con los 15 temas de la guía" },
    { foto: "diagrama-flujo.webp", texto: "Página de diagramas de flujo con su simbología" },
    { foto: "primeros-pasos.webp", texto: "Primeros pasos: print() e input() con ejemplos en la terminal" },
    { foto: "funciones.webp", texto: "Funciones con def explicadas paso a paso" },
    { foto: "listas.webp", texto: "Listas: posiciones, lectura y guardado de datos" },
    { foto: "ciclos.webp", texto: "Ciclos determinados e indeterminados con while" },
    { foto: "try-except.webp", texto: "Manejo de errores con try, except y finally" }
  ],
  videos: [],
  archivos: [
    { nombre: "guia-python-desde-cero.pdf", descripcion: "Guía completa en PDF, 28 páginas (2,5 MB)" }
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