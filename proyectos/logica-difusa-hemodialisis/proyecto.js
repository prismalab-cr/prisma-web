/* Esquema de lógica difusa para el control de la estabilidad hemodinámica durante la hemodiálisis
   Proyecto de Circuitos de Control Automático (ULACIT, Ingeniería Biomédica, 2025). */
PRISMA.proyecto({
  titulo: "Lógica difusa para la estabilidad hemodinámica en hemodiálisis",
  categoria: "Universidad",
  tipo: "Control automático",
  fecha: "2025",
  mes: 12,
  areas: ["Control automático", "Programación"],
  resumen: "Controlador difuso tipo Mamdani que ajusta la tasa de ultrafiltración según la presión arterial media para evitar la hipotensión durante la hemodiálisis, simulado en MATLAB y Simulink y comparado con un PID.",
  contexto: [
    "Proyecto del curso Circuitos de Control Automático. Durante la hemodiálisis la máquina extrae líquido con una tasa de ultrafiltración (UFR). Si extrae demasiado rápido, baja el volumen de sangre, cae la presión arterial media (PAM = GC × Rp) y el paciente puede tener una hipotensión.",
    "La idea fue imitar el razonamiento del personal de salud con lógica difusa: en lugar de un sí o no, cada variable puede ser en parte baja, normal o alta. Con reglas del tipo si-entonces, el controlador reduce la extracción cuando la presión se acerca a valores de riesgo y la mantiene cuando el paciente está estable.",
    "Se usaron rangos clínicos de referencia: PAM normal entre 70 y 110 mmHg, alerta entre 60 y 70 mmHg y riesgo por debajo de 60 mmHg; frecuencia cardíaca normal entre 60 y 100 lpm.",
    "El controlador Mamdani tiene dos entradas, el error de la PAM (Negativo, Cero, Positivo) y su derivada (Decreciente, Estable, Creciente), y una salida, el cambio de UFR, con cinco niveles: Reducir mucho, Reducir, Mantener, Aumentar y Aumentar mucho. Todas las funciones de membresía son triangulares.",
    "En MATLAB se programó un modelo hemodinámico simplificado: la UFR cambia el volumen, el volumen cambia la PAM con una respuesta de primer orden. Hay dos perfiles de paciente, uno normal y otro más sensible. En Simulink el bloque Fuzzy Logic Controller se conectó en lazo cerrado con ese modelo, y en un segundo diagrama se puso a competir contra un PID con la misma planta y la misma referencia."
  ],
  logros: [
    "El controlador difuso llevó la PAM a la referencia de 70 mmHg sin sobreimpulso ni oscilaciones, mientras que el PID se pasó y osciló antes de estabilizarse.",
    "Cuando la PAM se acerca o baja de 60 mmHg, el controlador reduce la UFR por su cuenta; en condiciones estables la mantiene cerca de su valor base.",
    "El sistema distingue estados hemodinámicos estables, inestables y críticos dentro de la simulación.",
    "Las reglas se escriben en lenguaje clínico (reducir, mantener, aumentar), así que se pueden leer y ajustar sin reescribir ecuaciones."
  ],
  comparacion: {
    titulo: "PID contra lógica difusa",
    columnas: ["", "PID", "Lógica difusa"],
    filas: [
      ["Referencia", "PAM de 70 mmHg", "PAM de 70 mmHg"],
      ["Pico máximo", "≈ 123 mmHg", "70 mmHg, sin pasarse"],
      ["Oscilaciones", "Sí, baja hasta ≈ 61 mmHg antes de asentarse", "Ninguna"],
      ["Se estabiliza en", "t ≈ 70 de la simulación", "t ≈ 25 de la simulación"],
      ["Cómo decide", "Ecuación con ganancias fijas", "Reglas si-entonces con funciones de membresía"]
    ],
    nota: "Valores leídos de la gráfica de Simulink: misma planta de primer orden y misma referencia para los dos controladores."
  },
  componentes: [
    { nombre: "MATLAB", funcion: "Define los parámetros del modelo hemodinámico y de los dos pacientes." },
    { nombre: "Fuzzy Logic Designer", funcion: "Crea las funciones de membresía y la base de reglas Mamdani." },
    { nombre: "Simulink", funcion: "Conecta el controlador y el modelo en lazo cerrado y grafica PAM, volumen y UFR." },
    { nombre: "Bloque Fuzzy Logic Controller", funcion: "Recibe el error de la PAM y su derivada y entrega el cambio de UFR." },
    { nombre: "Bloque PID", funcion: "Controlador convencional usado como punto de comparación." },
    { nombre: "Modelo de primer orden", funcion: "Representa cómo responde la presión arterial a los cambios de volumen." }
  ],
  especificaciones: {
    "Curso": "Circuitos de Control Automático, ULACIT",
    "Tipo de controlador": "Difuso Mamdani",
    "Entradas": "Error de PAM (3 niveles) y su derivada (3 niveles)",
    "Salida": "Cambio de UFR (5 niveles)",
    "Funciones de membresía": "Triangulares",
    "Referencia": "PAM de 70 mmHg",
    "Herramientas": "MATLAB y Simulink"
  },
  fotos: [
    { foto: "comparacion-pid-difuso.webp", texto: "Respuesta de la PAM: el PID (amarillo) se pasa y oscila, la lógica difusa (azul) llega a 70 mmHg sin sobreimpulso" },
    { foto: "estructura-mamdani.webp", texto: "Estructura del controlador Mamdani: error de PAM y su derivada como entradas, cambio de UFR como salida" },
    { foto: "funciones-error-pam.webp", texto: "Funciones de membresía del error de PAM: negativo, cero y positivo" },
    { foto: "funciones-derivada-error.webp", texto: "Funciones de membresía de la derivada del error: decreciente, estable y creciente" },
    { foto: "funciones-salida-ufr.webp", texto: "Funciones de membresía de la salida: reducir mucho, reducir, mantener, aumentar y aumentar mucho" },
    { foto: "simulink-pid-vs-difuso.webp", texto: "Diagrama de Simulink que compara el PID y el controlador difuso con la misma planta" },
    { foto: "simulink-modelo-hemodinamico.webp", texto: "Modelo hemodinámico en Simulink: UFR, volumen y PAM en lazo cerrado con el controlador difuso" },
    { foto: "resultado-pam.webp", texto: "Resultado: presión arterial media durante la simulación" },
    { foto: "resultado-volumen.webp", texto: "Resultado: volumen sanguíneo relativo, que baja por la ultrafiltración" },
    { foto: "resultado-ufr.webp", texto: "Resultado: la UFR que aplica el controlador, que se reduce cuando la presión se acerca al rango de riesgo" }
  ],
  codigo: [
    { archivo: "modelo_hemodinamico.m", titulo: "Parámetros del modelo", nota: "Script de MATLAB que carga las condiciones base, los dos perfiles de paciente y los límites de UFR que usa el controlador difuso en Simulink." }
  ],
  archivos: []
});
