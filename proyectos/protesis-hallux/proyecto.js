/* Prótesis biomecánica del hallux
   Proyecto final universitario (ULACIT, Ingeniería Biomédica, abril 2025). */
PRISMA.proyecto({
  titulo: "Prótesis biomecánica del hallux",
  categoria: "Universidad",
  fecha: "2025",
  mes: 4,
  areas: ["Biomecánica"],
  resumen: "Prótesis modular del dedo gordo del pie para personas con amputación por diabetes, con análisis de cargas, planos y piezas diseñadas en CAD.",
  contexto: [
    "El hallux, el dedo gordo del pie, sostiene el equilibrio, impulsa cada paso y reparte el peso del cuerpo. Perderlo vuelve la marcha inestable y afecta la calidad de vida.",
    "En Costa Rica la diabetes mellitus es una causa frecuente de esta amputación: en 2021 se diagnosticaron en promedio 26 personas por día (Ministerio de Salud, 2022), y cerca del 60 % de las amputaciones no traumáticas de miembros inferiores en mayores de 20 años se relacionan con la diabetes.",
    "La prótesis se diseñó por piezas que siguen la anatomía del dedo: falange distal, falange proximal y metatarso, unidas con tornillos y tapas para un ensamble sencillo y adaptable.",
    "Para dimensionarla se simuló un paciente de 40 años y 90 kg. En la fase de apoyo el antepié soporta cerca del 40 % del peso y el hallux entre el 30 % y el 50 % de esa carga, lo que da fuerzas de 105,95 N a 176,58 N sobre la prótesis. Con esos valores se eligieron los materiales: UHMWPE para las piezas, titanio para los tornillos y TPU.",
    "Como siguientes pasos quedan las simulaciones biomecánicas de la marcha y las pruebas de desgaste y resistencia de los materiales. Es un proyecto académico, no un dispositivo médico certificado."
  ],
  componentes: [
    "Falange distal",
    "Falange proximal",
    "Pieza del metatarso",
    "Tornillo de unión entre falanges y metatarso",
    "Tapa del tornillo de unión",
    "Pieza de anclaje de metatarso a metatarso",
    "Tornillo del metatarso",
    "Tapa del tornillo del metatarso"
  ],
  especificaciones: {
    "Universidad": "ULACIT, Ingeniería Biomédica",
    "Paciente simulado": "40 años, 90 kg",
    "Carga sobre el hallux": "105,95 N a 176,58 N",
    "Materiales": "UHMWPE, titanio y TPU",
    "Piezas": "8",
    "Planos": "Proyección de primer ángulo"
  },
  fotos: [
    { foto: "ensamble.webp", texto: "Render de la prótesis del hallux ensamblada" },
    { foto: "ensamble-lateral.webp", texto: "Prótesis ensamblada, vista lateral con los tornillos de unión" },
    { foto: "falange-distal.webp", texto: "Pieza de la falange distal" },
    { foto: "falange-proximal.webp", texto: "Pieza de la falange proximal" },
    { foto: "metatarso.webp", texto: "Pieza del metatarso" },
    { foto: "tornillo-union.webp", texto: "Tornillo de unión para falanges y metatarso" },
    { foto: "tapa-tornillo-union.webp", texto: "Tapa del tornillo de unión" },
    { foto: "anclaje-metatarso.webp", texto: "Pieza de anclaje de metatarso a metatarso" },
    { foto: "tornillo-metatarso.webp", texto: "Tornillo del metatarso" },
    { foto: "tapa-tornillo-metatarso.webp", texto: "Tapa del tornillo del metatarso" },
    { foto: "plano-p1.webp", texto: "Plano M2025P1, UHMWPE, escala 2:1" },
    { foto: "plano-p2.webp", texto: "Plano P2025P2, UHMWPE, escala 4:1" },
    { foto: "plano-p3.webp", texto: "Plano D2025P3, UHMWPE, escala 4:1" },
    { foto: "plano-p4.webp", texto: "Plano T2025P4, titanio, escala 4:1" },
    { foto: "plano-p5.webp", texto: "Plano TP52025P5, titanio, escala 4:1" },
    { foto: "plano-p6.webp", texto: "Plano TP62025P6, titanio, escala 4:1" },
    { foto: "diagrama-cuerpo-libre.webp", texto: "Diagrama de cuerpo libre con las fuerzas FA, FB y FC" },
    { foto: "fuerzas-minimas.webp", texto: "Diagrama de cuerpo libre con los valores mínimos" },
    { foto: "fuerzas-maximas.webp", texto: "Diagrama de cuerpo libre con los valores máximos" },
    { foto: "distribucion-cargas.webp", texto: "Distribución de cargas sobre la prótesis" }
  ]
});
