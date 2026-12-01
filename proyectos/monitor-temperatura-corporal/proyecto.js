/* Monitor de temperatura corporal con Arduino UNO
   Taller práctico 2 de Microprocesadores (ULACIT, Ingeniería Biomédica, 2025). */
PRISMA.proyecto({
  titulo: "Monitor de temperatura corporal",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  mes: 6,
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
