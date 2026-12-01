/* Monitor de actividad muscular EMG
   Proyecto final de Instrumentación Biomédica (ULACIT, II cuatrimestre 2026). */
PRISMA.proyecto({
  titulo: "Monitor de actividad muscular EMG",
  categoria: "Universidad",
  fecha: "2026",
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
  github: "",       // cuando subas el código, pega aquí el enlace del repositorio
  makerworld: "https://makerworld.com/en/models/3710753-emg-muscle-monitor-enclosure"
});
