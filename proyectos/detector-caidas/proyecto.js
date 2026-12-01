/* Detector de caídas para pacientes con problemas neuromusculares
   Taller práctico 4 de Microprocesadores (ULACIT, Ingeniería Biomédica, 2025). */
PRISMA.proyecto({
  titulo: "Detector de caídas con pantalla LCD",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  mes: 8,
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
