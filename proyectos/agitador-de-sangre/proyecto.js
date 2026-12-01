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
