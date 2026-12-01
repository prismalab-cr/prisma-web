/* Medidor de frecuencia cardíaca por fotopletismografía con LM358 y Arduino
   Proyecto final de Circuitos Integrados Lineales (ULACIT, Ingeniería Biomédica, diciembre 2025). */
PRISMA.proyecto({
  titulo: "Medidor de frecuencia cardíaca con LM358 y Arduino",
  categoria: "Universidad",
  tipo: "Electrónica",
  fecha: "2025",
  mes: 12,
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
