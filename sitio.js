/* ============================================================
   DATOS GENERALES DEL SITIO
   Edita aquí tus enlaces, textos de "Sobre mí" y equipos.
   Solo cambia lo que está entre comillas "...".
   ============================================================ */
window.PRISMA = window.PRISMA || { proyectos: [] };

PRISMA.sitio = {
  frase: "Impresión 3D y proyectos de ingeniería biomédica, hechos con precisión.",
  intro: "PRISMA Lab es mi taller de fabricación digital en Costa Rica. Aquí muestro piezas que he impreso, proyectos personales y de la universidad, y comparto los archivos STL gratis.",

  whatsapp: "https://wa.me/qr/CYTXKQJQJ55AN1",
  // Cuando tengas WhatsApp Business, pega aquí el enlace de tu catálogo (ej. https://wa.me/c/506XXXXXXXX).
  // Si lo dejas vacío, el botón de catálogo no aparece.
  catalogo: "",
  instagram: "https://www.instagram.com/prisma_lab_/",
  linkedin: "https://www.linkedin.com/in/luis-fernandez-6308a03a1",
  github: "",            // ej. "https://github.com/tu-usuario"
  cv: "assets/CV-Luis-Fernandez.pdf",   // sube tu CV con ese nombre a la carpeta assets

  sobreMi: [
    "Soy Luis Fernández, estudiante de Ingeniería Biomédica y técnico de servicio de campo en oftalmología en Diopsa.",
    "Mi trabajo diario es mantener equipos médicos funcionando con precisión. PRISMA nace de esa misma forma de trabajar: medir bien, documentar todo y fabricar piezas que cumplen.",
    "Empecé en mayo de 2025 con una sola impresora. Hoy el taller tiene cuatro equipos y sigue creciendo."
  ],

  equipos: [
    { nombre: "Bambu Lab A1 Combo", cantidad: 2, uso: "FDM multicolor con AMS lite" },
    { nombre: "Bambu Lab X2D", cantidad: 1, uso: "FDM de alta velocidad" },
    { nombre: "Láser", cantidad: 1, uso: "Grabado y corte" },
    { nombre: "Impresora de resina", cantidad: 1, uso: "Alto detalle", proximamente: true }
  ]
};
