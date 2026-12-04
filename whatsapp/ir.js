/* Abre el chat de WhatsApp con el número y mensaje de sitio.js */
{
  const S = window.PRISMA && PRISMA.sitio;
  if (S && S.whatsapp) {
    const url = S.mensajeWhatsApp ? `${S.whatsapp}?text=${encodeURIComponent(S.mensajeWhatsApp)}` : S.whatsapp;
    document.getElementById('ir').href = url;
    location.replace(url);
  }
}
