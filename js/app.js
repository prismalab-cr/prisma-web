/* Motor de la web. No necesitas editar este archivo:
   los textos están en sitio.js y en proyectos/<carpeta>/proyecto.js */
{
const S = PRISMA.sitio;
const WA = S.whatsapp && S.mensajeWhatsApp ? `${S.whatsapp}?text=${encodeURIComponent(S.mensajeWhatsApp)}` : S.whatsapp;
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const peak = '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#peak"/></svg>';

/* ---------- Sitio ---------- */
$('frase').textContent = S.frase;
$('intro').textContent = S.intro;
$('cta-wa').href = WA;
if (WA) $('fab-wa').href = WA; else $('fab-wa').hidden = true;
$('sobre').innerHTML = S.sobreMi.map((p, i) => `<p${i ? '' : ' class="lead"'}>${esc(p)}</p>`).join('');


const flecha = '<svg class="arr" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const canales = [
  ['WhatsApp', 'Respuesta rápida', WA],
  ['Instagram', 'Trabajos recientes', S.instagram],
  ['LinkedIn', 'Perfil profesional', S.linkedin],
  ['GitHub', 'Código de los proyectos', S.github],
  ['MakerWorld', 'Modelos 3D', S.makerworld],
  ['Correo PRISMA', S.correoPrisma, S.correoPrisma && 'mailto:' + S.correoPrisma],
  ['Correo personal', S.correoPersonal, S.correoPersonal && 'mailto:' + S.correoPersonal]
].filter(([, , h]) => h);
$('canales').innerHTML = canales.map(([t, sub, h]) => `<li><a href="${esc(h)}"${h.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>
  <span class="c-t">${esc(t)}</span><span class="c-s">${esc(sub)}</span>${flecha}</a></li>`).join('');

/* ---------- Menú lateral (se abre de derecha a izquierda, se cierra deslizando) ---------- */
const menu = $('menu'), drawer = $('drawer'), scrim = $('scrim');
if (WA) $('d-wa').href = WA; else $('d-wa').hidden = true;
let menuAbierto = false;
const abrirMenu = v => {
  if (v === menuAbierto) return;
  menuAbierto = v;
  drawer.style.transform = '';
  if (v) scrim.hidden = false;
  requestAnimationFrame(() => {
    document.body.classList.toggle('menu-abierto', v);
    drawer.setAttribute('aria-hidden', !v);
    menu.setAttribute('aria-expanded', v);
  });
  if (v) setTimeout(() => drawer.querySelector('a').focus({ preventScroll: true }), 250);
  else { setTimeout(() => { if (!menuAbierto) scrim.hidden = true; }, 420); menu.focus({ preventScroll: true }); }
};
menu.addEventListener('click', () => abrirMenu(true));
$('d-close').addEventListener('click', () => abrirMenu(false));
scrim.addEventListener('click', () => abrirMenu(false));
$('links').addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });
$('d-wa').addEventListener('click', () => abrirMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuAbierto) abrirMenu(false); });

/* Deslizar hacia la derecha para cerrar */
let x0 = null, dx = 0, t0 = 0;
drawer.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  x0 = e.clientX; dx = 0; t0 = performance.now();
}, { passive: true });
drawer.addEventListener('pointermove', e => {
  if (x0 === null) return;
  dx = Math.max(0, e.clientX - x0);
  if (dx > 6) { drawer.classList.add('arrastrando'); drawer.style.transform = `translateX(${dx}px)`; scrim.style.opacity = String(Math.max(0, 1 - dx / drawer.offsetWidth)); }
}, { passive: true });
const soltar = () => {
  if (x0 === null) return;
  const v = dx / Math.max(1, performance.now() - t0);
  drawer.classList.remove('arrastrando'); scrim.style.opacity = '';
  if (dx > drawer.offsetWidth * 0.3 || (dx > 30 && v > 0.5)) abrirMenu(false); else drawer.style.transform = '';
  x0 = null;
};
drawer.addEventListener('pointerup', soltar);
drawer.addEventListener('pointercancel', soltar);

/* ---------- Sonido de toque (muy suave, solo en elementos con data-tap) ---------- */
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
let audio = null;
const tic = () => {
  if (sinMovimiento.matches) return;
  try {
    if ('audioSession' in navigator) navigator.audioSession.type = 'ambient'; // respeta el modo silencio en iPhone
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(1650, t);
    o.frequency.exponentialRampToValueAtTime(980, t + 0.05);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.035, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + 0.08);
  } catch {}
};
document.addEventListener('pointerdown', e => { if (e.target.closest('[data-tap]')) tic(); }, { passive: true });

/* Zumbido de láser: muy corto y suave */
const laser = (dur = 0.12, vol = 0.018) => {
  if (sinMovimiento.matches || !(S.animacion || {}).sonido) return;
  try {
    if ('audioSession' in navigator) navigator.audioSession.type = 'ambient';
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain(), f = audio.createBiquadFilter();
    o.type = 'triangle';
    o.frequency.setValueAtTime(2400, t);
    o.frequency.exponentialRampToValueAtTime(1800, t + dur);
    f.type = 'lowpass'; f.frequency.value = 3200;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(audio.destination);
    o.start(t); o.stop(t + dur + 0.02);
  } catch {}
};

/* ---------- Impresora del inicio: la boquilla recorre la capa superior ---------- */
{
  const A = Object.assign({ forma: 'cuadrado', tamano: 0.72, vueltas: 2, segundos: 2.4, sonido: true }, S.animacion || {});
  const fig = document.querySelector('.hero-fig'), noz = $('nozzle'), trail = $('trail'), hit = $('hero-hit');
  const C = [260, 160], EA = [50, -19], EB = [50, 19], PUNTA = [304, 142]; // centro y ejes de la cara superior (isométrica)
  const k = Math.min(0.9, Math.max(0.3, +A.tamano || 0.72));
  const aPantalla = (u, v) => [C[0] + u * EA[0] + v * EB[0], C[1] + u * EA[1] + v * EB[1]];
  // Punto del recorrido para t en [0,1)
  const punto = t => {
    if (A.forma === 'circulo') { const a = t * Math.PI * 2 - Math.PI / 2; return aPantalla(k * Math.cos(a), k * Math.sin(a)); }
    const lado = Math.floor(t * 4) % 4, f = (t * 4) % 1, q = [[-k, -k], [k, -k], [k, k], [-k, k]];
    const [p0, p1] = [q[lado], q[(lado + 1) % 4]];
    return aPantalla(p0[0] + (p1[0] - p0[0]) * f, p0[1] + (p1[1] - p0[1]) * f);
  };
  const n = A.forma === 'circulo' ? 64 : 4;
  trail.setAttribute('d', 'M' + Array.from({ length: n }, (_, i) => punto(i / n).map(x => x.toFixed(1)).join(' ')).join(' L') + ' Z');
  const suave = x => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  const mover = ([x, y]) => noz.setAttribute('transform', `translate(${(x - PUNTA[0]).toFixed(2)} ${(y - PUNTA[1]).toFixed(2)})`);

  let corriendo = false, raf = 0;
  const correr = () => {
    if (corriendo || sinMovimiento.matches) return;
    corriendo = true; fig.classList.add('activo');
    trail.classList.remove('seca'); trail.style.strokeDashoffset = 1;
    const ida = 380, vuelta = 420, lap = Math.max(0.8, +A.segundos || 2.4) * 1000, total = lap * Math.max(1, A.vueltas | 0);
    const inicio = punto(0), t0 = performance.now();
    let esquina = -1;
    laser(0.14, 0.02);
    const paso = ahora => {
      const e = ahora - t0;
      if (e < ida) {
        const f = suave(e / ida); mover([PUNTA[0] + (inicio[0] - PUNTA[0]) * f, PUNTA[1] + (inicio[1] - PUNTA[1]) * f]);
      } else if (e < ida + total) {
        const t = ((e - ida) % lap) / lap;
        mover(punto(t));
        trail.style.strokeDashoffset = 1 - Math.min(1, (e - ida) / lap);
        if (A.forma !== 'circulo') { const c = Math.floor((e - ida) / lap * 4); if (c !== esquina) { esquina = c; if (c > 0) laser(0.06, 0.011); } }
      } else if (e < ida + total + vuelta) {
        const f = suave((e - ida - total) / vuelta), fin = punto(0);
        mover([fin[0] + (PUNTA[0] - fin[0]) * f, fin[1] + (PUNTA[1] - fin[1]) * f]);
      } else {
        noz.removeAttribute('transform'); fig.classList.remove('activo'); corriendo = false;
        setTimeout(() => { if (!corriendo) trail.classList.add('seca'); }, 1400);
        return;
      }
      raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
  };
  hit.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') correr(); });
  hit.addEventListener('pointerdown', correr);
  // Pausa la animación de reposo cuando no se ve (ahorra batería)
  const io = new IntersectionObserver(([en]) => fig.classList.toggle('fuera', !en.isIntersecting));
  io.observe(fig);
}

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

/* YouTube: acepta youtu.be, watch?v=, shorts, live, embed o youtube.com/ID */
const yt = u => {
  try {
    const x = new URL(String(u).trim());
    if (!/(^|\.)(youtube\.com|youtube-nocookie\.com|youtu\.be)$/.test(x.hostname)) return null;
    if (x.searchParams.get('v')) return x.searchParams.get('v').slice(0, 11);
    const seg = x.pathname.split('/').filter(Boolean).find(s => /^[\w-]{11}$/.test(s));
    return seg || null;
  } catch { return null; }
};
const video = v => typeof v === 'string' ? { url: v } : (v || {});
const sinTilde = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/* Categorías (pestañas). El valor de "categoria" en cada archivo decide dónde aparece. */
const CATS = [
  { id: 'personales', nombre: 'Personales', claves: ['personal', 'personales'] },
  { id: 'universidad', nombre: 'Universidad', claves: ['universidad', 'u'] },
  { id: 'catalogo', nombre: 'Catálogo', claves: ['catalogo', 'impresion', 'producto', 'tienda'] }
];
const catDe = p => (CATS.find(c => c.claves.includes(sinTilde(p.categoria))) || CATS[0]).id;
const esCatalogo = p => catDe(p) === 'catalogo';
const waItem = p => {
  const base = p.whatsapp ? `https://wa.me/${String(p.whatsapp).replace(/\D/g, '')}` : S.whatsapp;
  if (!base) return '';
  const link = `${(S.url || location.origin).replace(/\/$/, '')}/p/${p.slug}/`;
  let msg = (S.mensajeCatalogo || 'Hola PRISMA, me interesa: {producto}\n{link}').replace('{producto}', p.titulo);
  msg = msg.includes('{link}') ? msg.replace('{link}', link) : `${msg}\n${link}`;
  return `${base}?text=${encodeURIComponent(msg)}`;
};
const portada = p => {
  const f = (p.fotos || [])[0];
  if (f) return ruta(p, 'fotos/' + f);
  const id = (p.videos || []).map(v => yt(video(v).url)).find(Boolean);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : '';
};

/* Filtros: "Todo" + categorías. Control segmentado con indicador deslizante. */
const FILTROS = [{ id: 'todo', nombre: 'Todo' }, ...CATS];
let tab = 'todo';
$('filtros').innerHTML = '<span class="ind" aria-hidden="true"></span>' + FILTROS.map(c =>
  `<button type="button" role="tab" data-c="${c.id}" data-tap aria-selected="${c.id === tab}">${c.nombre}</button>`).join('');
const moverInd = () => {
  const b = $('filtros').querySelector('[aria-selected="true"]'), ind = $('filtros').querySelector('.ind');
  if (!b) return;
  ind.style.width = b.offsetWidth + 'px';
  ind.style.transform = `translateX(${b.offsetLeft}px)`;
};
const roFiltros = new ResizeObserver(moverInd); roFiltros.observe($('filtros'));

function pintarLista() {
  for (const b of $('filtros').querySelectorAll('button')) b.setAttribute('aria-selected', b.dataset.c === tab);
  moverInd();
  const vis = proyectos.filter(p => tab === 'todo' || catDe(p) === tab);
  const cat = FILTROS.find(c => c.id === tab);
  $('lista').innerHTML = vis.length ? vis.map((p, i) => {
    const n = proyectos.indexOf(p) + 1, img = portada(p), cg = esCatalogo(p), wa = cg && waItem(p);
    const nombreCat = CATS.find(c => c.id === catDe(p)).nombre;
    const etiqueta = p.borrador ? 'Borrador' : cg ? (p.precio || 'Consultar precio') : tab === 'todo' ? nombreCat : (p.fecha || '');
    return `<article class="card" style="--i:${Math.min(i, 8)}">
      <button type="button" class="open" data-s="${esc(p.slug)}" aria-label="Ver ${esc(p.titulo)}">
        <div class="ph">${img ? `<img src="${esc(img)}" alt="" loading="lazy" decoding="async">` : peak}</div>
        <div class="meta">
          <div class="row"><span>PRS-${String(n).padStart(3, '0')}</span><span class="${p.borrador ? 'draft' : cg ? 'price' : ''}">${esc(etiqueta)}</span></div>
          <h3>${esc(p.titulo)}</h3><p>${esc(p.resumen)}</p>
          ${p.hechoPor ? `<p class="by">Hecho por ${esc(p.hechoPor)}</p>` : ''}
        </div>
      </button>
      ${wa ? `<a class="btn wa small" href="${esc(wa)}" target="_blank" rel="noopener">Consultar por WhatsApp</a>` : ''}
    </article>`;
  }).join('') : `<p class="empty">${tab === 'todo' ? 'Todavía no hay trabajos publicados.' : `Todavía no hay nada en ${esc(cat.nombre)}. Muy pronto.`}</p>`;
}
const elegir = id => { if (FILTROS.some(c => c.id === id)) { tab = id; pintarLista(); } };
$('filtros').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.dataset.c === tab) return;
  elegir(b.dataset.c);
  try { history.replaceState(null, '', '#' + b.dataset.c); } catch {}
});
$('filtros').addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const i = FILTROS.findIndex(c => c.id === tab), j = (i + (e.key === 'ArrowRight' ? 1 : -1) + FILTROS.length) % FILTROS.length;
  elegir(FILTROS[j].id); $('filtros').querySelector(`[data-c="${FILTROS[j].id}"]`).focus();
});
$('lista').addEventListener('click', e => {
  const c = e.target.closest('.open'); if (c) location.hash = 'p-' + c.dataset.s;
});

/* ---------- Ficha ---------- */
const dlg = $('ficha');
function abrir(slug) {
  const p = proyectos.find(x => x.slug === slug); if (!p) return;
  const n = proyectos.indexOf(p) + 1;
  $('f-code').textContent = `PRS-${String(n).padStart(3, '0')} · ${p.fecha || ''}`;
  $('f-cat').textContent = p.borrador ? 'Borrador' : CATS.find(c => c.id === catDe(p)).nombre;
  $('f-titulo').textContent = p.titulo;
  $('f-resumen').textContent = p.resumen || '';

  const fotos = (p.fotos || []).map(f => `<div><img src="${esc(ruta(p, 'fotos/' + f))}" alt="${esc(p.titulo)}"></div>`);
  const pc = portada(p);
  if (!fotos.length && pc) fotos.push(`<div><img src="${esc(pc)}" alt="${esc(p.titulo)}"></div>`);
  $('f-media').innerHTML = fotos.length ? fotos.join('') : `<div class="ph">${peak}</div>`;
  $('g-count').textContent = fotos.length > 1 ? `1 / ${fotos.length}` : '';
  document.querySelector('.gnav').hidden = fotos.length < 2;

  const vids = (p.videos || []).map(video).filter(v => v.url);
  $('f-videos').innerHTML = vids.map(v => {
    const id = yt(v.url);
    const cuerpo = id
      ? `<button type="button" class="play" data-yt="${esc(id)}" aria-label="Reproducir ${esc(v.titulo || 'video')}"><img src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="" loading="lazy"><span class="pbtn" aria-hidden="true"></span></button>`
      : `<video src="${esc(ruta(p, 'fotos/' + v.url))}" controls playsinline preload="metadata"></video>`;
    return `<figure class="vid"><div class="frame">${cuerpo}</div>${v.titulo || v.descripcion ? `<figcaption>${v.titulo ? `<b>${esc(v.titulo)}</b>` : ''}${v.descripcion ? `<span>${esc(v.descripcion)}</span>` : ''}</figcaption>` : ''}</figure>`;
  }).join('');
  $('f-videos-wrap').hidden = !vids.length;

  const cg = esCatalogo(p), wa = cg && waItem(p);
  $('f-consulta').hidden = !cg;
  $('f-precio').textContent = p.precio || 'Precio a consultar';
  $('f-by').textContent = p.hechoPor ? `Hecho por ${p.hechoPor}` : '';
  $('f-wa').hidden = !wa; if (wa) $('f-wa').href = wa;

  const sp = Object.entries(p.especificaciones || {});
  $('f-specs').innerHTML = sp.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  $('f-ctx-t').textContent = cg ? 'Descripción' : 'Contexto';
  $('f-contexto').innerHTML = (p.contexto || []).map(t => `<p>${esc(t)}</p>`).join('') || '<p class="empty">Sin descripción todavía.</p>';
  const comp = p.componentes || [];
  $('f-comp').innerHTML = comp.map(c => `<li>${esc(c)}</li>`).join('');
  $('f-comp-wrap').hidden = !comp.length;
  const fl = p.archivos || [];
  $('f-files-wrap').hidden = cg && !fl.length && !p.github && !p.makerworld;
  $('f-files').innerHTML = fl.length ? fl.map(a => `<li><a href="${esc(ruta(p, 'archivos/' + a.nombre))}" download>
      <span><b>${esc(a.nombre)}</b><br><span>${esc(a.descripcion || '')}</span></span><em>Descargar</em></a></li>`).join('')
    : '<li class="empty">Los archivos de este proyecto estarán disponibles pronto.</li>';
  $('f-gh').hidden = !p.github; if (p.github) $('f-gh').href = p.github;
  $('f-mw').hidden = !p.makerworld; if (p.makerworld) $('f-mw').href = p.makerworld;

  if (!dlg.open) dlg.showModal();
  $('f-media').scrollLeft = 0; dlg.scrollTop = 0;
}
const volver = () => { if (location.hash.startsWith('#p-')) location.hash = tab || 'trabajos'; };
function cerrar() { if (dlg.open) dlg.close(); volver(); }
$('cerrar').addEventListener('click', cerrar);
dlg.addEventListener('close', () => { $('f-videos').innerHTML = ''; volver(); });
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

$('f-videos').addEventListener('click', e => {
  const b = e.target.closest('.play'); if (!b) return;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1&rel=0&playsinline=1`;
  f.title = 'Video de YouTube';
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.allowFullscreen = true;
  b.replaceWith(f);
});

const enrutar = () => {
  const h = location.hash.slice(1);
  if (h.startsWith('p-')) return abrir(h.slice(2));
  if (dlg.open) dlg.close();
  if (FILTROS.some(c => c.id === h)) { elegir(h); $('trabajos').scrollIntoView(); }
};
window.addEventListener('hashchange', enrutar);

(async () => {
  await cargar('proyectos/lista.js');
  for (const slug of PRISMA.lista || []) { actual = slug; await cargar(`proyectos/${slug}/proyecto.js`); }
  pintarLista(); enrutar();
})();
}
