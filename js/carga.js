/* Pantalla de carga del inicio. Va en un archivo aparte para que la política de seguridad (CSP) no permita scripts escritos dentro del HTML. */
{ /* Quita la pantalla de carga al terminar el salto en curso cuando el HTML ya está listo (máx. 1.8 s) */
  const c = document.getElementById('carga'), t0 = performance.now(), salto = 1150;
  const quitar = () => { const falta = salto - ((performance.now() - t0) % salto); setTimeout(() => c.classList.add('listo'), falta < 150 ? falta + salto : falta); };
  // Basta con que el texto esté listo (no espera las fotos): así Google ve la página antes
  if (document.readyState !== 'loading') quitar(); else addEventListener('DOMContentLoaded', quitar, { once: true });
  setTimeout(() => c.classList.add('listo'), 1800);
}
