/* Modelo de ultrafiltración en hemodiálisis con tres compartimentos
   Taller aplicado 1 (ULACIT, Ingeniería Biomédica, octubre 2025). */
PRISMA.proyecto({
  titulo: "Modelo de ultrafiltración en hemodiálisis",
  categoria: "Universidad",
  tipo: "Control automático",
  fecha: "2025",
  mes: 10,
  areas: ["Control automático", "Impresión 3D", "Electrónica"],
  resumen: "Prototipo impreso en 3D que muestra cómo se mueve el líquido entre el tronco, los brazos y las piernas durante la ultrafiltración, con su modelo matemático, función de transferencia y simulación en MATLAB y Simulink.",
  contexto: [
    "En la enfermedad renal crónica los riñones pierden poco a poco la capacidad de filtrar desechos y exceso de líquido, y el paciente depende de la diálisis. En la hemodiálisis la máquina extrae ese líquido con una tasa de ultrafiltración, UFR(t). Este taller buscó entender esa extracción como un sistema de control y representarla con un prototipo físico.",
    "Se definieron requerimientos de diseño y técnicos: peso menor a 32 kg, componentes biocompatibles, sensores de presión y flujo en tiempo real, depósito de al menos 20 L con presión máxima de 1 bar, ajuste personalizado de la UFR y control automático de la bomba para mantener estable el volumen del tronco. Con una matriz de Pugh se compararon tres conceptos y ganó la diálisis con sensores.",
    "El cuerpo se modela con tres compartimentos: tronco (VT), brazos (VA) y piernas (VL). Sus ecuaciones son dVT/dt = −(kTA + kTL)·VT + kA·VA + kL·VL − UFR, dVA/dt = −kA·VA + kTA·VT y dVL/dt = −kL·VL + kTL·VT, donde las constantes k indican qué tan rápido pasa el líquido de un compartimento a otro.",
    "Con la transformada de Laplace se despejó la función de transferencia VT(s)/UFR(s). Con kTA = 0.33, kTL = 0.28, kA = 0.15 y kL = 0.25 los polos quedan en −0.81, −0.20 y 0. Todos son reales; dos están en el semiplano izquierdo y uno en el origen, así que el sistema es marginalmente estable.",
    "En Simulink la función de transferencia se probó con un escalón y con un impulso. Con un escalón, que equivale a extraer líquido sin parar, el volumen baja casi en línea recta sin estabilizarse, por el integrador del modelo. Con un impulso, una extracción breve, el volumen cae y después se nivela, como se espera en el cuerpo.",
    "El prototipo es una figura humana impresa en 3D con el sistema circulatorio dibujado en rojo y azul. Un Arduino controla una bomba dentro de un tanque que hace circular agua por mangueras en el tronco, los brazos y las piernas, y unas luces indican los cambios de volumen. Un médico revisó la propuesta y recomendó enfocar la mejora en personalizar el tratamiento y aumentar la seguridad con un monitoreo más preciso."
  ],
  logros: [
    "Se obtuvo la función de transferencia VT(s)/UFR(s) del modelo de tres compartimentos y se calcularon sus polos.",
    "Se comprobó que el sistema es marginalmente estable: polos en −0.81 y −0.20 más uno en el origen.",
    "La simulación mostró que una extracción continua vacía el compartimento sin límite, mientras que una extracción breve se recupera y se estabiliza.",
    "Se construyó un prototipo físico, impreso en 3D, que hace visible el movimiento del líquido entre los compartimentos."
  ],
  comparacion: {
    titulo: "Matriz de Pugh",
    columnas: ["Criterio", "Diálisis con sensores", "Diálisis con electrodos", "Máquina de diálisis"],
    filas: [
      ["Aplicabilidad clínica", "1", "−1", "0"],
      ["Costo", "−1", "0", "0"],
      ["Precisión del proceso", "1", "0", "1"],
      ["Velocidad del proceso", "1", "0", "0"],
      ["Total", "2", "−1", "1"]
    ],
    destacar: 1,
    nota: "1 indica mayor viabilidad, 0 neutral y −1 menor viabilidad. La máquina de diálisis estándar sirve como referencia."
  },
  componentes: [
    { nombre: "Arduino UNO", funcion: "Controla la bomba y las luces del prototipo." },
    { nombre: "Bomba de agua", funcion: "Va dentro del tanque y mueve el líquido por las mangueras, como la extracción de la UFR." },
    { nombre: "Tanque y tapa impresos en 3D", funcion: "Son el depósito del líquido que circula por el modelo." },
    { nombre: "Mangueras y conectores impresos (45°, 90° y en U)", funcion: "Llevan el líquido por el tronco, los brazos y las piernas de la figura." },
    { nombre: "LEDs", funcion: "Dan retroalimentación visual sobre los cambios de volumen." },
    { nombre: "Figura humana y base impresas en 3D", funcion: "Muestran el sistema circulatorio en rojo y azul y sostienen el Arduino." },
    { nombre: "Fuente con conector de barril", funcion: "Alimenta el Arduino y la bomba." },
    { nombre: "MATLAB y Simulink", funcion: "Simulan la respuesta del volumen del tronco ante un escalón y un impulso de UFR." }
  ],
  especificaciones: {
    "Curso": "Taller aplicado 1, ULACIT",
    "Modelo": "3 compartimentos: tronco, brazos y piernas",
    "Entrada y salida": "UFR(s) → VT(s)",
    "Constantes": "kTA 0.33, kTL 0.28, kA 0.15, kL 0.25",
    "Polos": "−0.81, −0.20 y 0",
    "Estabilidad": "Marginalmente estable",
    "Simulación": "MATLAB y Simulink"
  },
  fotos: [
    { foto: "modelo-de-pie.webp", texto: "Prototipo impreso en 3D: figura humana con el sistema circulatorio, mangueras, Arduino UNO y el tanque con la bomba" },
    { foto: "modelo-trasera.webp", texto: "Parte trasera del prototipo con el cableado de los LEDs y el Arduino en su base" },
    { foto: "modelo-acostado.webp", texto: "Prototipo con el tanque, las mangueras y el Arduino UNO" },
    { foto: "vista-superior.webp", texto: "Vista superior de las mangueras recorriendo el tronco, los brazos y las piernas" },
    { foto: "tanque.webp", texto: "Tanque impreso en 3D con la manguera y el cable de la bomba" },
    { foto: "diagrama-bloques.webp", texto: "Diagrama de bloques del sistema de ultrafiltración con UFR como entrada y VT como salida" },
    { foto: "simulink-funcion-transferencia.webp", texto: "Modelo en Simulink con la función de transferencia VT(s)/UFR(s)" },
    { foto: "polos-plano-s.webp", texto: "Polos del sistema en el plano s: −0.81, −0.20 y 0" },
    { foto: "simulacion-matlab.webp", texto: "Simulación en MATLAB de la respuesta del volumen del tronco" },
    { foto: "respuesta-escalon.webp", texto: "Respuesta al escalón: el volumen del tronco baja sin estabilizarse" },
    { foto: "respuesta-impulso.webp", texto: "Respuesta al impulso: el volumen cae y luego se estabiliza" }
  ],
  videos: [
    { url: "https://youtu.be/1jTDybP0FUw", titulo: "El prototipo funcionando" },
    { url: "https://youtu.be/u-8VKOQWTL0", titulo: "El prototipo funcionando, parte 2" }
  ],
  archivos: [
    { nombre: "modelo-ultrafiltracion-3mf.zip", descripcion: "Todas las piezas en un solo archivo" },
    { nombre: "tanque-y-tuberias-bambu.3mf", descripcion: "Proyecto de Bambu Studio con el tanque, la tapa y los tubos en 8 placas" },
    { nombre: "base-muneco.3mf", descripcion: "Base de la figura con espacio para el Arduino" },
    { nombre: "tapa-de-tanque.3mf", descripcion: "Tapa del tanque con los agujeros de la manguera y el cable" },
    { nombre: "tapa-de-vidas.3mf", descripcion: "Tapa circular con ranura" },
    { nombre: "tubo-motor.3mf", descripcion: "Pieza de prueba para el tubo de la bomba" },
    { nombre: "tubo-90-salida-tanque.3mf", descripcion: "Codo de 90° para la salida del tanque" },
    { nombre: "tubo-90-grados.3mf", descripcion: "Codo de 90°" },
    { nombre: "tubo-45-grados.3mf", descripcion: "Codo de 45°" },
    { nombre: "tubo-en-u.3mf", descripcion: "Tubo en U" },
    { nombre: "u-grande.3mf", descripcion: "Tubo en U grande" }
  ]
});
