/* Motor de la web. No necesitas editar este archivo:
   los textos están en sitio.js y en proyectos/<carpeta>/proyecto.js */
{
const S = PRISMA.sitio;
const WA = S.whatsapp && S.mensajeWhatsApp ? `${S.whatsapp}?text=${encodeURIComponent(S.mensajeWhatsApp)}` : S.whatsapp;
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const peak = '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#peak"/></svg>';

/* ---------- Sitio ---------- */
for (const b of document.querySelectorAll('.brand')) b.addEventListener('contextmenu', e => e.preventDefault());
$('frase').textContent = S.frase;
$('intro').textContent = S.intro;
$('cta-wa').href = WA;
if (WA) $('fab-wa').href = WA; else $('fab-wa').hidden = true;
const TITULO = document.title;
if ($('anio')) $('anio').textContent = new Date().getFullYear();
// En celular el botón flotante espera a que pases la ilustración de la portada
if ('IntersectionObserver' in window) {
  const fab = $('fab-wa'), fig = document.querySelector('.hero-fig');
  if (fig) new IntersectionObserver(([e]) => fab.classList.toggle('en-hero', e.isIntersecting), { threshold: 0.15 }).observe(fig);
}
$('sobre').innerHTML = S.sobreMi.map((p, i) => `<p${i ? '' : ' class="lead"'}>${esc(p)}</p>`).join('');


const flecha = '<svg class="arr" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const icono = PRISMA.icono || (() => '');
const canales = [
  ['WhatsApp', 'Respuesta rápida', WA, 'whatsapp'],
  ['Instagram', 'Trabajos recientes', S.instagram, 'instagram'],
  ['LinkedIn', 'Perfil profesional', S.linkedin, 'linkedin'],
  ['MakerWorld', 'Modelos 3D', S.makerworld, 'makerworld'],
  ['Correo PRISMA', S.correoPrisma, S.correoPrisma && 'mailto:' + S.correoPrisma, 'gmail'],
  ['Correo personal', S.correoPersonal, S.correoPersonal && 'mailto:' + S.correoPersonal, 'gmail']
].filter(([, , h]) => h);
$('canales').innerHTML = canales.map(([t, sub, h, i]) => `<li><a href="${esc(h)}"${h.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>
  ${icono(i)}<span class="c-t">${esc(t)}</span><span class="c-s">${esc(sub)}</span>${flecha}</a></li>`).join('');

/* Reseñas reales (sitio.js → resenas). Si no hay, la sección queda oculta. */
const resenas = (S.resenas || []).filter(r => r && r.texto);
if (resenas.length) {
  $('r-lista').innerHTML = resenas.map(r => `<figure class="r"><blockquote>${esc(r.texto)}</blockquote>
    <figcaption><b>${esc(r.nombre || 'Cliente')}</b>${[r.producto, r.fuente].filter(Boolean).map(t => `<span>${esc(t)}</span>`).join('')}</figcaption></figure>`).join('');
  $('resenas').hidden = false;
}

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
    o.frequency.setValueAtTime(740, t);
    o.frequency.exponentialRampToValueAtTime(520, t + 0.09);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.022, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + 0.14);
  } catch {}
};
document.addEventListener('pointerdown', e => { if (e.target.closest('[data-tap]')) tic(); }, { passive: true });

/* Soplo suave (ruido filtrado, entrada y salida lentas). Para cambiarlo: dur = duración, vol = volumen, tono = brillo */
let ruido = null;
const soplo = (dur = 0.9, vol = 0.03, tono = 700) => {
  if (sinMovimiento.matches || !(S.animacion || {}).sonido) return;
  try {
    if ('audioSession' in navigator) navigator.audioSession.type = 'ambient';
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    if (!ruido) {
      ruido = audio.createBuffer(1, audio.sampleRate * 1.5, audio.sampleRate);
      const d = ruido.getChannelData(0); let ult = 0;
      for (let i = 0; i < d.length; i++) { ult = (ult + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = ult * 3.5; } // ruido "café", cálido
    }
    const t = audio.currentTime, src = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
    src.buffer = ruido;
    f.type = 'bandpass'; f.Q.value = 0.6;
    f.frequency.setValueAtTime(tono * 0.6, t);
    f.frequency.linearRampToValueAtTime(tono, t + dur * 0.5);
    f.frequency.linearRampToValueAtTime(tono * 0.5, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + dur * 0.35);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(audio.destination);
    src.start(t); src.stop(t + dur + 0.05);
  } catch {}
};

/* ---------- Impresora del inicio: la boquilla dibuja una espiral hasta el centro ---------- */
{
  const A = Object.assign({ forma: 'cuadrado', anillos: 4, tamano: 0.78, segundos: 4.5, flotar: true, sonido: true }, S.animacion || {});
  const fig = document.querySelector('.hero-fig'), noz = $('nozzle'), trail = $('trail'), hit = $('hero-hit');
  if (!A.flotar) fig.classList.add('quieta');
  const C = [260, 160], EA = [50, -19], EB = [50, 19], PUNTA = [304, 142]; // centro y ejes de la cara superior (isométrica)
  const k = Math.min(0.9, Math.max(0.3, +A.tamano || 0.78)), R = Math.max(1, Math.min(8, A.anillos | 0 || 4));
  const aPantalla = ([u, v]) => [C[0] + u * EA[0] + v * EB[0], C[1] + u * EA[1] + v * EB[1]];

  // Puntos de la espiral en coordenadas de la cara (u, v)
  const uv = [];
  if (A.forma === 'circulo') {
    const n = R * 48;
    for (let i = 0; i <= n; i++) { const f = i / n, r = k * (1 - f), a = f * R * Math.PI * 2 - Math.PI / 2; uv.push([r * Math.cos(a), r * Math.sin(a)]); }
  } else {
    const d = k / R; // cuánto se cierra en cada vuelta
    let s = k; uv.push([-s, -s]);
    for (let r = 0; r < R; r++) {
      uv.push([s, -s], [s, s], [-s, s]);
      s -= d;
      uv.push([-s - d, -s]); // sube hasta el siguiente anillo
    }
    uv.push([0, 0]);
  }
  const pts = uv.map(aPantalla);
  const acum = [0];
  for (let i = 1; i < pts.length; i++) acum.push(acum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const largo = acum[acum.length - 1];
  const punto = t => { // posición a lo largo de la espiral, t en [0, 1]
    const L = t * largo; let i = 1;
    while (i < acum.length - 1 && acum[i] < L) i++;
    const f = (L - acum[i - 1]) / (acum[i] - acum[i - 1] || 1);
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f];
  };
  trail.setAttribute('d', 'M' + pts.map(p => p.map(x => x.toFixed(1)).join(' ')).join(' L'));

  const suave = x => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  const curva = x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
  const mover = ([x, y]) => noz.setAttribute('transform', `translate(${(x - PUNTA[0]).toFixed(2)} ${(y - PUNTA[1]).toFixed(2)})`);
  const entre = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

  let corriendo = false, ocultar = 0;
  const mostrarDatos = () => { clearTimeout(ocultar); fig.classList.add('ver'); };
  const esconderDatos = (ms = 1600) => { clearTimeout(ocultar); ocultar = setTimeout(() => { if (!corriendo) fig.classList.remove('ver'); }, ms); };

  const correr = () => {
    mostrarDatos();
    if (corriendo || sinMovimiento.matches) return;
    corriendo = true; fig.classList.add('activo');
    trail.classList.remove('seca'); trail.style.strokeDashoffset = 1;
    const ida = 450, vuelta = 550, total = Math.max(1.5, +A.segundos || 4.5) * 1000, t0 = performance.now();
    const inicio = punto(0), fin = punto(1);
    soplo(0.9, 0.03, 650);
    const paso = ahora => {
      const e = ahora - t0;
      if (e < ida) mover(entre(PUNTA, inicio, suave(e / ida)));
      else if (e < ida + total) {
        const t = curva((e - ida) / total);
        mover(punto(t)); trail.style.strokeDashoffset = 1 - t;
      } else if (e < ida + total + vuelta) mover(entre(fin, PUNTA, suave((e - ida - total) / vuelta)));
      else {
        noz.removeAttribute('transform'); fig.classList.remove('activo'); corriendo = false;
        soplo(0.7, 0.018, 500);
        esconderDatos(1200);
        setTimeout(() => { if (!corriendo) trail.classList.add('seca'); }, 1800);
        return;
      }
      requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };
  hit.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') correr(); });
  hit.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') esconderDatos(); });
  hit.addEventListener('pointerdown', correr);
  if (sinMovimiento.matches) hit.addEventListener('click', () => { mostrarDatos(); esconderDatos(4000); });
  // Pausa la flotación cuando no se ve (ahorra batería)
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
PRISMA.proyecto = p => {
  const m = document.currentScript && document.currentScript.src.match(/proyectos\/([^/]+)\/proyecto\.js/);
  proyectos.push({ ...p, slug: m ? decodeURIComponent(m[1]) : PRISMA._carpeta || actual });
};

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
  let msg = (S.mensajeCatalogo || 'Hola PRISMA Lab CR, me interesa: {producto}\n{link}').replace('{producto}', p.titulo);
  msg = msg.includes('{link}') ? msg.replace('{link}', link) : `${msg}\n${link}`;
  return `${base}?text=${encodeURIComponent(msg)}`;
};
// Una foto puede ser "archivo.jpg" o { foto: "archivo.jpg", texto: "qué se ve" }
const fArch = x => typeof x === 'string' ? x : (x && x.foto) || '';
// Las tarjetas usan la miniatura (fotos/mini/, 800 px); la foto grande se carga solo al abrir la ficha
const portada = p => {
  const f = fArch((p.fotos || [])[0]);
  if (f) return ruta(p, (/\.webp$/i.test(f) ? 'fotos/mini/' : 'fotos/') + f);
  const id = (p.videos || []).map(v => yt(video(v).url)).find(Boolean);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : '';
};

/* Filtros: "Todo" + categorías. Control segmentado con indicador deslizante. */
const FILTROS = [{ id: 'todo', nombre: 'Todo' }, ...CATS];
let tab = 'todo';
$('filtros').innerHTML = '<span class="ind" aria-hidden="true"></span>' + FILTROS.map(c =>
  `<button type="button" role="tab" data-c="${c.id}" data-tap aria-selected="${c.id === tab}">${c.nombre}</button>`).join('');
// Mide en el siguiente cuadro (no en medio de un cambio del DOM) para no forzar un cálculo de diseño extra
let indPend = 0;
const moverInd = () => {
  if (indPend) return;
  indPend = requestAnimationFrame(() => {
    indPend = 0;
    const b = $('filtros').querySelector('[aria-selected="true"]'), ind = $('filtros').querySelector('.ind');
    if (!b) return;
    const w = b.offsetWidth, x = b.offsetLeft;
    ind.style.width = w + 'px';
    ind.style.transform = `translateX(${x}px)`;
  });
};
const roFiltros = new ResizeObserver(moverInd); roFiltros.observe($('filtros'));

/* Subfiltros: por tipo en el Catálogo (campo "tipo") y por área en Universidad (campo "areas") */
const TIPOS = ['Llaveros', 'Figuras', 'Decoración', 'Soportes', 'Juegos'];
const AREAS = ['Impresión 3D', 'Electrónica', 'Programación', 'Biomecánica', 'Control automático'];
const areasDe = p => Array.isArray(p.areas) ? p.areas : p.tipo ? [p.tipo] : [];
const orden = lista => (a, b) => ((lista.indexOf(a) + 1) || 99) - ((lista.indexOf(b) + 1) || 99);
let tipo = '';
function pintarTipos() {
  const caja = $('subfiltros'), u = tab === 'universidad';
  const hay = tab === 'catalogo' ? [...new Set(proyectos.filter(p => esCatalogo(p) && p.tipo).map(p => p.tipo))].sort(orden(TIPOS))
    : u ? [...new Set(proyectos.filter(p => catDe(p) === 'universidad').flatMap(areasDe))].sort(orden(AREAS)) : [];
  caja.hidden = hay.length < 2;
  if (caja.hidden) { tipo = ''; caja.innerHTML = ''; return; }
  if (!hay.includes(tipo)) tipo = '';
  caja.setAttribute('aria-label', u ? 'Área' : 'Tipo de producto');
  caja.innerHTML = ['', ...hay].map(t => `<button type="button" data-t="${esc(t)}" data-tap aria-pressed="${t === tipo}">${t ? esc(t) : 'Todo'}</button>`).join('');
}
$('subfiltros').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.dataset.t === tipo) return;
  tipo = b.dataset.t; pintarLista();
});
/* Universidad va por año, de lo más reciente a lo más antiguo, y dentro de cada año por orden alfabético */
const anio = p => parseInt(String(p.fecha || '').match(/\d{4}/), 10) || 0;
const porFecha = ps => [...ps].sort((a, b) => anio(b) - anio(a) || a.titulo.localeCompare(b.titulo, 'es', { sensitivity: 'base' }));

/* Tarjetas: se muestran de a dos filas y el botón "Ver más" agrega las siguientes.
   Todas siguen enlazadas en el HTML de la página para Google. */
const tarjeta = (p, i) => {
    const n = proyectos.indexOf(p) + 1, img = portada(p), cg = esCatalogo(p), wa = cg && waItem(p);
    const nombreCat = CATS.find(c => c.id === catDe(p)).nombre;
    const etiqueta = p.borrador ? 'Borrador' : cg ? (p.precio || p.tipo || '') : tab === 'todo' ? nombreCat : tab === 'universidad' ? (areasDe(p)[0] || p.fecha || '') : (p.fecha || '');
    return `<article class="card" style="--i:${Math.min(i, 8)}">
      <a class="open" href="p/${esc(p.slug)}/" data-s="${esc(p.slug)}">
        <div class="ph">${img ? `<img src="${esc(img)}" alt="" width="800" height="600" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async">` : peak}</div>
        <div class="meta">
          <div class="row"><span>PRS-${String(n).padStart(3, '0')}</span><span class="${p.borrador ? 'draft' : cg && p.precio ? 'price' : ''}">${esc(etiqueta)}</span></div>
          <h3>${esc(p.titulo)}</h3><p>${esc(p.resumen)}</p>
          ${p.hechoPor ? `<p class="by">Hecho por ${esc(p.hechoPor)}</p>` : ''}
        </div>
      </a>
      ${wa ? `<a class="btn wa small" href="${esc(wa)}" target="_blank" rel="noopener">Consultar por WhatsApp</a>` : ''}
    </article>`;
  };
let vis = [], mostrar = 0;
// En Universidad se agrega el año antes de la primera tarjeta de cada año
const tarjetas = (desde, hasta) => vis.slice(desde, hasta).map((p, i) => {
  const j = desde + i, a = anio(p);
  const sep = tab === 'universidad' && a && (j === 0 || anio(vis[j - 1]) !== a) ? `<h3 class="anio">${a}</h3>` : '';
  return sep + tarjeta(p, desde ? i + 3 : j);
}).join('');
const porTanda = () => {
  const cols = getComputedStyle($('lista')).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
  return cols === 1 ? 6 : cols * 2;
};
const pintarMas = () => {
  const quedan = vis.length - mostrar;
  $('ver-mas').hidden = quedan <= 0;
  $('ver-mas').textContent = `Ver más · ${quedan}`;
};
function pintarLista() {
  for (const b of $('filtros').querySelectorAll('button')) b.setAttribute('aria-selected', b.dataset.c === tab);
  moverInd();
  pintarTipos();
  const u = tab === 'universidad';
  vis = proyectos.filter(p => (tab === 'todo' || catDe(p) === tab) && (!tipo || (u ? areasDe(p).includes(tipo) : p.tipo === tipo)));
  if (u) vis = porFecha(vis);
  mostrar = Math.min(vis.length, porTanda());
  const cat = FILTROS.find(c => c.id === tab);
  $('lista').innerHTML = vis.length ? tarjetas(0, mostrar) : `<p class="empty">${tab === 'todo' ? 'Todavía no hay trabajos publicados.' : `Todavía no hay nada en ${esc(cat.nombre)}. Muy pronto.`}</p>`;
  pintarMas();
}
$('ver-mas').addEventListener('click', () => {
  const desde = mostrar;
  mostrar = Math.min(vis.length, mostrar + porTanda());
  $('lista').insertAdjacentHTML('beforeend', tarjetas(desde, mostrar));
  pintarMas();
  const primera = $('lista').querySelectorAll('.card')[desde];
  if (primera) primera.querySelector('.open').focus({ preventScroll: true });
});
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
  const c = e.target.closest('.open'); if (c) { e.preventDefault(); location.hash = 'p-' + c.dataset.s; }
});

/* ---------- Ficha ---------- */
const dlg = $('ficha');
function abrir(slug) {
  const p = proyectos.find(x => x.slug === slug); if (!p) return;
  const n = proyectos.indexOf(p) + 1;
  document.title = `${p.titulo} · PRISMA Lab CR`;
  $('f-code').textContent = `PRS-${String(n).padStart(3, '0')} · ${p.fecha || ''}`;
  $('f-cat').textContent = p.borrador ? 'Borrador' : CATS.find(c => c.id === catDe(p)).nombre + (p.tipo && !esCatalogo(p) ? ` · ${p.tipo}` : '');
  $('f-titulo').textContent = p.titulo;
  $('f-resumen').textContent = p.resumen || '';

  const fotos = (p.fotos || []).filter(fArch).map((f, i) => `<div><img src="${esc(ruta(p, 'fotos/' + fArch(f)))}" alt="${esc(f.texto || p.titulo)}"${i ? ' loading="lazy"' : ''}></div>`);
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
  // Sin precio no se muestra ningún texto: solo el botón de WhatsApp
  $('f-precio').textContent = p.precio || '';
  $('f-precio').hidden = !p.precio;
  $('f-consulta').classList.toggle('solo', !p.precio && !p.hechoPor);
  $('f-by').textContent = p.hechoPor ? `Hecho por ${p.hechoPor}` : '';
  $('f-wa').hidden = !wa; if (wa) $('f-wa').href = wa;

  const sp = Object.entries(p.especificaciones || {});
  $('f-specs').innerHTML = sp.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  $('f-ctx-t').textContent = cg ? 'Descripción' : 'Contexto';
  $('f-contexto').innerHTML = (p.contexto || []).map(t => `<p>${esc(t)}</p>`).join('');
  $('f-contexto').closest('section').hidden = !(p.contexto || []).length;
  const comp = p.componentes || [];
  $('f-comp').innerHTML = comp.map(c => `<li>${c && typeof c === 'object' ? `<div><b>${esc(c.nombre)}</b>${c.funcion ? `<span>${esc(c.funcion)}</span>` : ''}</div>` : esc(c)}</li>`).join('');
  const rt = resTitulo(p);
  $('f-res-wrap').hidden = !rt; $('f-res-t').textContent = rt; $('f-res').innerHTML = rt ? resultadosHtml(p) : '';
  mostrarCodigo(p);
  $('f-comp-t').textContent = p.tituloComponentes || 'Componentes';
  $('f-comp-wrap').hidden = !comp.length;
  $('f-secciones').innerHTML = seccionesDe(p).map(s => `<section class="s-code"><h3>${esc(s.titulo)}</h3>${listaHtml(s.lista)}</section>`).join('');
  $('f-nota-enlaces').textContent = p.notaEnlaces || ''; $('f-nota-enlaces').hidden = !p.notaEnlaces;
  $('f-nota').textContent = p.nota || ''; $('f-nota-wrap').hidden = !p.nota;
  const fl = p.archivos || [], ln = (p.enlaces || []).filter(e => e && /^https:\/\//.test(e.url || ''));
  $('f-files-wrap').hidden = !fl.length && !p.makerworld && !ln.length;
  $('f-files-wrap').querySelector('h3').textContent = !fl.length ? 'Enlaces' : fl.every(a => !/\.(stl|3mf|step|stp|obj)$/i.test(a.nombre)) ? 'Descargas' : 'Archivos STL gratis';
  $('f-files').hidden = !fl.length && ln.length > 0;
  $('f-files').innerHTML = fl.length ? fl.map(a => `<li><a href="${esc(ruta(p, 'archivos/' + a.nombre))}" download>
      <span><b>${esc(a.nombre)}</b><br><span>${esc(a.descripcion || '')}</span></span><em>Descargar</em></a></li>`).join('')
    : '<li class="empty">Los archivos de este proyecto estarán disponibles pronto.</li>';
  $('f-mw').hidden = !p.makerworld; if (p.makerworld) $('f-mw').href = p.makerworld;
  $('f-links').innerHTML = ln.map(e => `<a class="btn ghost" href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.texto || 'Ver enlace')}</a>`).join('');

  if (!dlg.open) { dlg.showModal(); dlg.focus({ preventScroll: true }); }
  $('f-media').scrollLeft = 0; dlg.scrollTop = 0;
}
/* Código: se descarga solo al abrir la ficha y se guarda para la próxima vez */
const textos = new Map();
// MATLAB (.m) comenta con %; Arduino y C con // y /* */
const RX_C = /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(^[ \t]*#\w+)/gm;
const RX_M = /("[^"\n]*")|(%[^\n]*)/gm;
const resaltar = (t, a = '') => { let o = '', i = 0;
  t.replace(/\.m$/i.test(a) ? RX_M : RX_C, (m, str, com, dir, off) => {
    o += esc(t.slice(i, off)) + `<span class="${str ? 'k-s' : com ? 'k-c' : 'k-d'}">${esc(m)}</span>`; i = off + m.length; return m; });
  return o + esc(t.slice(i)); };
// Secciones propias del proyecto: { titulo, lista: ["punto 1", "punto 2"] }
const seccionesDe = p => (p.secciones || []).filter(s => s && s.titulo && (s.lista || []).length);
const listaHtml = l => `<ul class="logros">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
// Logros (lista) y comparación (tabla { titulo, columnas, filas, nota, destacar }); destacar = columna en negrita, por defecto la última
const resTitulo = p => { const l = (p.logros || []).filter(Boolean).length, c = ((p.comparacion || {}).filas || []).length; return l && c ? 'Logros y comparación' : l ? 'Logros' : c ? 'Comparación' : ''; };
const resultadosHtml = p => {
  const l = (p.logros || []).filter(Boolean), c = p.comparacion || {}, fl = (c.filas || []).filter(f => Array.isArray(f));
  const tabla = fl.length ? `<figure class="cmp">${c.titulo ? `<figcaption>${esc(c.titulo)}</figcaption>` : ''}<div class="cmp-s" tabindex="0"><table>${(c.columnas || []).length ? `<thead><tr>${c.columnas.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${fl.map(f => `<tr>${f.map((v, i) => i ? `<td${i === (Number.isInteger(c.destacar) ? c.destacar : f.length - 1) ? ' class="dest"' : ''}>${esc(v)}</td>` : `<th scope="row">${esc(v)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>${c.nota ? `<p class="code-nota">${esc(c.nota)}</p>` : ''}</figure>` : '';
  return l.length || tabla ? `<div class="res">${l.length ? `<ul class="logros">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${tabla}</div>` : ''; };
function mostrarCodigo(p) {
  const cs = (p.codigo || []).filter(c => c && c.archivo), box = $('f-src');
  $('f-src-wrap').hidden = !cs.length; box.innerHTML = '';
  if (!cs.length) return;
  box.dataset.s = p.slug;
  Promise.all(cs.map(c => {
    const u = ruta(p, 'codigo/' + c.archivo);
    if (!textos.has(u)) textos.set(u, fetch(u).then(r => r.ok ? r.text() : Promise.reject(r.status)).catch(() => { textos.delete(u); return null; }));
    return textos.get(u).then(t => [c, u, t]);
  })).then(rs => {
    if (box.dataset.s !== p.slug) return;
    box.innerHTML = rs.map(([c, u, t]) => {
      const txt = t == null ? null : t.replace(/\r\n?/g, '\n').replace(/\s+$/, '');
      return `${c.nota ? `<p class="code-nota">${esc(c.nota)}</p>` : ''}<figure class="code-b"><figcaption><span><b>${esc(c.archivo)}</b>${c.titulo ? ` · ${esc(c.titulo)}` : ''}${txt ? ` · ${txt.split('\n').length} líneas` : ''}</span><a href="${esc(u)}" download>Descargar</a></figcaption>` +
        (txt ? `<pre tabindex="0"><code>${resaltar(txt, c.archivo)}</code></pre>` : '<p class="code-nota">No se pudo cargar el código. Usa el botón Descargar.</p>') + '</figure>';
    }).join('');
  });
}
const volver = () => { if (location.hash.startsWith('#p-')) location.hash = tab || 'trabajos'; };
function cerrar() { if (dlg.open) dlg.close(); volver(); }
$('cerrar').addEventListener('click', cerrar);
dlg.addEventListener('close', () => { document.title = TITULO; $('f-videos').innerHTML = ''; volver(); });
dlg.addEventListener('click', e => { if (e.target === dlg) cerrar(); });

const slides = $('f-media');
const paso = d => slides.scrollBy({ left: d * slides.clientWidth, behavior: 'smooth' });
$('g-prev').addEventListener('click', () => paso(-1));
$('g-next').addEventListener('click', () => paso(1));
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') paso(-1); if (e.key === 'ArrowRight') paso(1); });
let contPend = 0;
slides.addEventListener('scroll', () => {
  if (contPend) return;
  contPend = requestAnimationFrame(() => {
    contPend = 0;
    const t = slides.children.length; if (t < 2) return;
    $('g-count').textContent = `${Math.round(slides.scrollLeft / slides.clientWidth) + 1} / ${t}`;
  });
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
  // GitHub junta todos los proyectos en proyectos/todos.js (un solo archivo, con versión para la caché).
  // Si todavía no existe o falla, se cargan uno por uno como antes.
  const v = (document.querySelector('meta[name="prisma-datos"]') || {}).content;
  if (v) await cargar(`proyectos/todos.js?v=${v}`);
  if (!proyectos.length) {
    proyectos.length = 0; delete PRISMA._carpeta;
    // ?t cambia cada minuto: así un proyecto nuevo aparece sin esperar la caché del navegador
    const t = Math.floor(Date.now() / 60000);
    await cargar(`proyectos/lista.js?t=${t}`);
    await Promise.all((PRISMA.lista || []).map(slug => cargar(`proyectos/${slug}/proyecto.js?t=${t}`)));   // todos a la vez
  }
  const orden = PRISMA.lista || [];
  proyectos.sort((a, b) => orden.indexOf(a.slug) - orden.indexOf(b.slug));
  pintarLista(); enrutar();
})();
}
