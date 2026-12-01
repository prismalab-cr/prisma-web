/* Alarma con fotorresistor (LDR)
   Aplicación práctica 2 (ULACIT, Ingeniería Biomédica, julio 2025). */
PRISMA.proyecto({
  titulo: "Alarma con fotorresistor (LDR)",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  mes: 7,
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
