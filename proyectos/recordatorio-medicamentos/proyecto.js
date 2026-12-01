/* Recordatorio de medicamentos según condiciones fisiológicas
   Taller práctico 3 de Microprocesadores (ULACIT, Ingeniería Biomédica, 2025). */
PRISMA.proyecto({
  titulo: "Recordatorio de medicamentos por signos vitales",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  mes: 7,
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
