/* Sistema de comunicación por electrooculografía (EOG)
   Proyecto final del Laboratorio de Fisiología Molecular y Celular (ULACIT, marzo 2025). */
PRISMA.proyecto({
  titulo: "Comunicador por movimiento ocular (EOG)",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  mes: 3,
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
