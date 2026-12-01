/* Control lógico de motores para una línea de manufactura de prótesis
   Proyecto final de Aplicaciones de Electrónica Digital (ULACIT, Ingeniería Biomédica, agosto 2025). */
PRISMA.proyecto({
  titulo: "Control de motores para manufactura de prótesis",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  resumen: "Circuito lógico que coordina cuatro motores de una línea de prótesis con reglas de seguridad y apagado global, simulado con compuertas y llevado a un panel con Arduino.",
  contexto: [
    "Proyecto final del curso Aplicaciones de Electrónica Digital. La línea simulada tiene cuatro motores: cinta transportadora (M1), bomba de lubricación (M2), sierra láser (M3) y pulidora (M4), controlados con cuatro interruptores (S1 a S4).",
    "Las reglas son de seguridad: M1 solo arranca con S1 y S2 activos, M2 sigue siempre a M1, la sierra y la pulidora nunca trabajan juntas, la pulidora no puede funcionar con la cinta encendida y, si S3 y S4 se activan al mismo tiempo, todo el sistema se apaga.",
    "De esas reglas salen las ecuaciones: EN = ¬(S3 ∧ S4) como habilitación global, M1 = EN ∧ S1 ∧ S2, M2 = M1, M3 = EN ∧ S3 ∧ ¬S4 y M4 = EN ∧ S4 ∧ ¬M1. Se armaron en Multisim con compuertas AND de dos entradas, una NAND para el apagado global y una NOT, y se probaron todas las combinaciones con una tabla de verificación.",
    "En el montaje con compuertas en protoboard apareció un caso en que M1 y M4 se encendían juntos, porque faltaban inversores en S4 y M1. Se corrigió con la compuerta NOT. También se propuso M4 = EN ∧ S4 ∧ (¬S1 ∨ ¬S2), que depende solo de las entradas y evita pulsos falsos (hazard estático).",
    "Como mejora, la lógica pasó a un Arduino UNO: los cuatro interruptores entran por pines digitales y cada motor tiene su salida. Así hay menos integrados en la protoboard y las reglas se cambian en el código sin recablear. La versión final va en un panel impreso en 3D con un botón y un indicador por motor, y un ícono de cada proceso."
  ],
  componentes: [
    { nombre: "Arduino UNO", funcion: "Ejecuta la lógica de control en la versión final." },
    { nombre: "Botones S1 a S4 (4)", funcion: "Son las entradas manuales que piden encender cada parte de la línea." },
    { nombre: "LEDs indicadores M1 a M4 (4)", funcion: "Muestran qué motor está encendido." },
    { nombre: "Microservos", funcion: "Se mueven en el panel para representar los motores en funcionamiento." },
    { nombre: "Resistencias", funcion: "Limitan la corriente de los LEDs." },
    { nombre: "Compuertas AND de 2 entradas", funcion: "Combinan las condiciones de cada motor en la versión con compuertas." },
    { nombre: "Compuerta NAND de 2 entradas", funcion: "Genera la habilitación global que apaga todo con S3 y S4 activos." },
    { nombre: "Compuerta NOT", funcion: "Invierte la señal para que la sierra y la pulidora no trabajen juntas." },
    { nombre: "Fuente de 5 V", funcion: "Alimenta el circuito." },
    { nombre: "Panel y base impresos en 3D", funcion: "Sostienen el Arduino, los botones, los indicadores y los íconos de cada proceso." }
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
    { foto: "protoboard-m1-m4.webp", texto: "Prueba en protoboard donde M1 y M4 encendían juntos, el error que se corrigió" }
  ],
  videos: [
    { url: "https://youtu.be/uILCJlI0-yc", titulo: "El panel funcionando" }
  ],
  enlaces: [
    { texto: "Ver simulación en Tinkercad", url: "https://www.tinkercad.com/things/hLARNPVOVFD/editel?sharecode=gEy8CjL9oqc5ALGDw7jUvBgRX7trngJ0wwwkalCLxac" }
  ],
  archivos: []
});
