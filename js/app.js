/* Motor de la web. No necesitas editar este archivo:
   los textos están en sitio.js y en proyectos/<carpeta>/proyecto.js */
{
const S = PRISMA.sitio;
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const peak = '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#peak"/></svg>';

/* ---------- Sitio ---------- */
$('frase').textContent = S.frase;
$('intro').textContent = S.intro;
$('cta-wa').href = S.whatsapp;
$('cta-cv').href = S.cv;
$('cta-in').href = S.linkedin;
if (S.github) { $('cta-gh').href = S.github; $('cta-gh').hidden = false; }
$('sobre').innerHTML = S.sobreMi.map((p, i) => `<p${i ? '' : ' class="lead"'}>${esc(p)}</p>`).join('');

const total = S.equipos.filter(e => !e.proximamente).reduce((n, e) => n + e.cantidad, 0);
$('equipos').innerHTML = S.equipos.map(e => `
  <div><span class="n${e.proximamente ? ' soon' : ''}">${e.proximamente ? 'Próximamente' : esc(e.cantidad) + ' ×'}</span>
  <b>${esc(e.nombre)}</b><span>${esc(e.uso)}</span></div>`).join('');
$('equipos').setAttribute('aria-label', `El taller: ${total} equipos activos`);

const canales = [
  S.whatsapp && ['btn wa', S.whatsapp, 'WhatsApp'],
  S.catalogo && ['btn', S.catalogo, 'Ver catálogo'],
  S.instagram && ['btn ghost', S.instagram, 'Instagram @prisma_lab_'],
  S.linkedin && ['btn ghost', S.linkedin, 'LinkedIn'],
  S.github && ['btn ghost', S.github, 'GitHub']
].filter(Boolean);
$('canales').innerHTML = canales.map(([c, h, t]) => `<a class="${c}" href="${esc(h)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('');

/* ---------- Capas de la pieza del inicio ---------- */
$('layers').innerHTML = Array.from({length: 13}, (_, i) => {
  const y = 170 + i * 10;
  return `<path d="M160 ${y} L260 ${y + 38} L360 ${y}"/>`;
}).join('');

/* ---------- Carga de proyectos ---------- */
const proyectos = [];
let actual = '';
PRISMA.proyecto = p => proyectos.push({ ...p, slug: actual });

const cargar = src => new Promise(ok => {
  const s = document.createElement('script');
  s.src = src; s.onload = ok; s.onerror = () => { console.warn('No se pudo cargar', src); ok(); };
  document.body.appendChild(s);
});

const ruta = (p, f) => /^(https?:|data:|\/)/.test(f) ? f : `proyectos/${p.slug}/${f}`;
const yt = u => (String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];

let filtro = 'Todos';
function pintarLista() {
  const cats = ['Todos', ...new Set(proyectos.map(p => p.categoria).filter(Boolean))];
  $('filtros').innerHTML = cats.length > 2 ? cats.map(c =>
    `<button type="button" data-c="${esc(c)}" aria-pressed="${c === filtro}">${esc(c)}</button>`).join('') : '';
  const vis = proyectos.filter(p => filtro === 'Todos' || p.categoria === filtro);
  $('lista').innerHTML = vis.length ? vis.map(p => {
    const n = proyectos.indexOf(p) + 1;
    const foto = (p.fotos || [])[0];
    return `<button type="button" class="card" data-s="${esc(p.slug)}">
      <div class="ph">${foto ? `<img src="${esc(ruta(p, 'fotos/' + foto))}" alt="" loading="lazy">` : peak}</div>
      <div class="meta">
        <div class="row"><span>PRS-${String(n).padStart(3, '0')}</span><span class="${p.borrador ? 'draft' : ''}">${p.borrador ? 'Borrador' : esc(p.categoria)}</span></div>
        <h3>${esc(p.titulo)}</h3><p>${esc(p.resumen)}</p>
      </div></button>`;
  }).join('') : '<p class="empty">Todavía no hay proyectos en esta categoría.</p>';
}
$('filtros').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  filtro = b.dataset.c; pintarLista();
});
$('lista').addEventListener('click', e => {
  const c = e.target.closest('.card'); if (c) location.hash = 'p-' + c.dataset.s;
});

/* ---------- Ficha ---------- */
const dlg = $('ficha');
function abrir(slug) {
  const p = proyectos.find(x => x.slug === slug); if (!p) return;
  const n = proyectos.indexOf(p) + 1;
  $('f-code').textContent = `PRS-${String(n).padStart(3, '0')} · ${p.fecha || ''}`;
  $('f-cat').textContent = p.borrador ? 'Borrador' : (p.categoria || '');
  $('f-titulo').textContent = p.titulo;
  $('f-resumen').textContent = p.resumen || '';

  const media = [
    ...(p.fotos || []).map(f => `<div><img src="${esc(ruta(p, 'fotos/' + f))}" alt="${esc(p.titulo)}"></div>`),
    ...(p.videos || []).map(v => yt(v)
      ? `<div><iframe src="https://www.youtube-nocookie.com/embed/${yt(v)}" title="Video de ${esc(p.titulo)}" allowfullscreen loading="lazy"></iframe></div>`
      : `<div><video src="${esc(ruta(p, 'fotos/' + v))}" controls playsinline preload="metadata"></video></div>`)
  ];
  $('f-media').innerHTML = media.length ? media.join('') : `<div class="ph">${peak}</div>`;
  $('g-count').textContent = media.length > 1 ? `1 / ${media.length}` : '';
  document.querySelector('.gnav').hidden = media.length < 2;

  const sp = Object.entries(p.especificaciones || {});
  $('f-specs').innerHTML = sp.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  $('f-contexto').innerHTML = (p.contexto || []).map(t => `<p>${esc(t)}</p>`).join('') || '<p class="empty">Sin contexto todavía.</p>';
  $('f-comp').innerHTML = (p.componentes || []).map(c => `<li>${esc(c)}</li>`).join('') || '<li class="empty">Sin componentes todavía.</li>';
  const fl = p.archivos || [];
  $('f-files').innerHTML = fl.length ? fl.map(a => `<li><a href="${esc(ruta(p, 'archivos/' + a.nombre))}" download>
      <span><b>${esc(a.nombre)}</b><br><span>${esc(a.descripcion || '')}</span></span><em>Descargar</em></a></li>`).join('')
    : '<li class="empty">Los archivos de este proyecto estarán disponibles pronto.</li>';
  $('f-gh').hidden = !p.github; if (p.github) $('f-gh').href = p.github;

  if (!dlg.open) dlg.showModal();
  $('f-media').scrollLeft = 0; dlg.scrollTop = 0;
}
function cerrar() {
  if (dlg.open) dlg.close();
  if (location.hash.startsWith('#p-')) location.hash = 'proyectos';
}
$('cerrar').addEventListener('click', cerrar);
dlg.addEventListener('close', () => { if (location.hash.startsWith('#p-')) location.hash = 'proyectos'; });
dlg.addEventListener('click', e => { if (e.target === dlg) cerrar(); });

const slides = $('f-media');
const paso = d => slides.scrollBy({ left: d * slides.clientWidth, behavior: 'smooth' });
$('g-prev').addEventListener('click', () => paso(-1));
$('g-next').addEventListener('click', () => paso(1));
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') paso(-1); if (e.key === 'ArrowRight') paso(1); });
slides.addEventListener('scroll', () => {
  const t = slides.children.length; if (t < 2) return;
  $('g-count').textContent = `${Math.round(slides.scrollLeft / slides.clientWidth) + 1} / ${t}`;
}, { passive: true });

const enrutar = () => {
  const h = location.hash.slice(1);
  if (h.startsWith('p-')) abrir(h.slice(2)); else if (dlg.open) dlg.close();
};
window.addEventListener('hashchange', enrutar);

(async () => {
  await cargar('proyectos/lista.js');
  for (const slug of PRISMA.lista || []) { actual = slug; await cargar(`proyectos/${slug}/proyecto.js`); }
  pintarLista(); enrutar();
})();
}
