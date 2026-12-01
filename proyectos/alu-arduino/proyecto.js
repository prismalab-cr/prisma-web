/* ALU de 4 bits con Arduino UNO
   Taller práctico 1 de Microprocesadores (ULACIT, Ingeniería Biomédica, mayo 2025). */
PRISMA.proyecto({
  titulo: "ALU de 4 bits con Arduino UNO",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  mes: 5,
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
