/* ============================================================
   DATOS GENERALES DEL SITIO
   Edita aquí tus enlaces y los textos de "Sobre mí".
   Solo cambia lo que está entre comillas "...".
   ============================================================ */
window.PRISMA = window.PRISMA || { proyectos: [] };

PRISMA.sitio = {
  frase: "Impresión 3D con precisión de ingeniería biomédica.",
  intro: "Proyectos, piezas a medida y archivos STL gratis. Hecho en Costa Rica.",

  whatsapp: "https://wa.me/50685120433",   // formato: 506 + número, sin espacios ni +
  mensajeWhatsApp: "Hola PRISMA Lab CR, quiero cotizar una pieza",   // texto que aparece ya escrito al abrir el chat
  mensajeCatalogo: "Hola PRISMA Lab CR, me interesa: {producto}\n{link}",   // {producto} = nombre, {link} = enlace directo con foto
  url: "https://prismalabcr.com",
  ubicacion: { ciudad: "", provincia: "", pais: "CR" },   // para Google; si algún día tienes local fijo, pon la ciudad y provincia   // dirección de la web (para los enlaces de productos)
  // Cuando tengas WhatsApp Business, pega aquí el enlace de tu catálogo (ej. https://wa.me/c/506XXXXXXXX).
  // Si lo dejas vacío, el botón de catálogo no aparece.
  catalogo: "",

  // Redes: aparecen juntas en "Contacto", en este orden. Deja "" para ocultar una.
  instagram: "https://www.instagram.com/prisma_lab_/",
  linkedin: "https://www.linkedin.com/in/luis-fernandez-6308a03a1",
  github: "https://github.com/prismalab-cr",
  makerworld: "https://makerworld.com/en/@PRIS_MALAB",

  // Correos: aparecen en "Contacto". Deja "" para ocultar uno.
  correoPrisma: "prismalab291@gmail.com",
  correoPersonal: "lfernandezzamora2@gmail.com",

  // Animación de la impresora del inicio (se activa al pasar el mouse o tocar la pieza)
  animacion: {
    forma: "cuadrado",   // espiral "cuadrado" o "circulo" que termina en el centro
    anillos: 4,          // cuántas vueltas da la espiral hasta llegar al centro
    tamano: 0.78,        // tamaño del recorrido sobre la pieza (0.3 a 0.9)
    segundos: 4.5,       // duración total del recorrido
    flotar: true,        // la pieza flota suave arriba y abajo
    sonido: true         // sonido muy suave (true o false)
  },

  sobreMi: [
    "Soy Luis Fernández, estudiante de Ingeniería Biomédica y técnico de servicio de campo en oftalmología en Diopsa.",
    "Mi trabajo diario es mantener equipos médicos funcionando con precisión. PRISMA nace de esa misma forma de trabajar: medir bien, documentar todo y fabricar piezas que cumplen."
  ],

  /* Reseñas de clientes reales. Copia solo lo que la persona escribió (WhatsApp, Instagram, MakerWorld, Google)
     y pídele permiso para publicar su nombre. Mientras esta lista esté vacía, la sección no aparece.
     Ejemplo:
     { texto: "Quedó exacto a la medida, llegó rapidísimo.", nombre: "María R.", producto: "Llavero de placa", fuente: "WhatsApp" } */
  resenas: [
  ]
};
