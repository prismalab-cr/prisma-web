/* Genera, a partir de sitio.js y /proyectos, las páginas que Google lee:
   - /p/<carpeta>/            una página completa por proyecto o producto (fotos, medidas, archivos, WhatsApp)
   - /catalogo/               todo el catálogo, y /catalogo/<tipo>/ (llaveros, figuras, decoración…)
   - /proyectos/              proyectos personales y de la universidad (solo crea proyectos/index.html, no toca tus carpetas)
   - /contacto/               cómo cotizar y todos los canales
   - el texto y la lista de trabajos dentro de index.html (para Google y las IA, que no siempre ejecutan JavaScript)
   - sitemap.xml y llms.txt
   Se ejecuta solo en GitHub (ver .github/workflows). Para probarlo en tu compu: node scripts/generar-paginas.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.join(__dirname, '..');
const leer = f => fs.readFileSync(path.join(raiz, f), 'utf8');

const PRISMA = { proyectos: [] };
let actual = '';
PRISMA.proyecto = p => PRISMA.proyectos.push({ ...p, slug: actual });
const ctx = vm.createContext({ window: { PRISMA }, PRISMA });
vm.runInContext(leer('sitio.js'), ctx);
vm.runInContext(leer('js/iconos.js'), ctx);
vm.runInContext(leer('proyectos/lista.js'), ctx);
for (const slug of PRISMA.lista || []) {
  actual = slug;
  try { vm.runInContext(leer(`proyectos/${slug}/proyecto.js`), ctx); }
  catch (e) { console.warn(`No se pudo leer proyectos/${slug}/proyecto.js: ${e.message}`); }
}

const dominio = (fs.existsSync(path.join(raiz, 'CNAME')) ? leer('CNAME').trim() : '') || 'prismalabcr.com';
const base = (PRISMA.sitio && PRISMA.sitio.url) || `https://${dominio}`;
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const yt = u => { try { const x = new URL(String(u)); if (!/youtu/.test(x.hostname)) return null;
  return x.searchParams.get('v') || x.pathname.split('/').find(s => /^[\w-]{11}$/.test(s)) || null; } catch { return null; } };
const S = PRISMA.sitio || {};
const U = S.ubicacion || {};
const fArch = x => typeof x === 'string' ? x : (x && x.foto) || '';
const fTexto = (x, p) => (x && x.texto) || p.titulo;
const sinTilde = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const slugDe = t => sinTilde(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const esCatalogo = p => ['catalogo', 'impresion', 'producto', 'tienda'].includes(sinTilde(p.categoria));
const esU = p => ['universidad', 'u'].includes(sinTilde(p.categoria));
const catNombre = p => esCatalogo(p) ? 'Catálogo' : esU(p) ? 'Universidad' : 'Personales';
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const redes = [S.instagram, S.linkedin, S.makerworld].filter(Boolean);
const WA = S.whatsapp && S.mensajeWhatsApp ? `${S.whatsapp}?text=${encodeURIComponent(S.mensajeWhatsApp)}` : S.whatsapp;
const icono = n => PRISMA.icono ? PRISMA.icono(n) : '';
const V = (leer('index.html').match(/style\.css\?v=(\d+)/) || [])[1] || '1';

// Fotos: la grande (fotos/x.webp), la miniatura (fotos/mini/x.webp) y la de vista previa (fotos/og.jpg)
const fotoRel = (p, f) => `/proyectos/${p.slug}/fotos/${encodeURIComponent(f)}`;
const miniRel = (p, f) => /\.webp$/i.test(f) && fs.existsSync(path.join(raiz, 'proyectos', p.slug, 'fotos', 'mini', f))
  ? `/proyectos/${p.slug}/fotos/mini/${encodeURIComponent(f)}` : fotoRel(p, f);
const abs = r => /^https?:/.test(r) ? r : base + r;
// Componentes: texto simple o { nombre, funcion }
const compHtml = c => c && typeof c === 'object' ? `<div><b>${esc(c.nombre)}</b>${c.funcion ? `<span>${esc(c.funcion)}</span>` : ''}</div>` : esc(c);
// Código: se lee de proyectos/<carpeta>/codigo/ y se colorean comentarios, textos y #include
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
const bloquesCodigo = p => (p.codigo || []).filter(c => c && c.archivo).map(c => {
  const f = path.join(raiz, 'proyectos', p.slug, 'codigo', c.archivo);
  if (!fs.existsSync(f)) { console.warn(`Falta proyectos/${p.slug}/codigo/${c.archivo}`); return ''; }
  const txt = fs.readFileSync(f, 'utf8').replace(/\r\n?/g, '\n').replace(/\s+$/, '');
  return `${c.nota ? `<p class="code-nota">${esc(c.nota)}</p>` : ''}<figure class="code-b"><figcaption><span><b>${esc(c.archivo)}</b>${c.titulo ? ` · ${esc(c.titulo)}` : ''} · ${txt.split('\n').length} líneas</span><a href="/proyectos/${p.slug}/codigo/${encodeURIComponent(c.archivo)}" download>Descargar</a></figcaption><pre tabindex="0"><code>${resaltar(txt, c.archivo)}</code></pre></figure>`;
}).join('');

// Tamaño de una foto JPG, PNG o WEBP (para que el navegador reserve el espacio y LinkedIn/WhatsApp sepan mostrarla)
const medidas = archivo => { try {
  const b = fs.readFileSync(archivo);
  if (b[0] === 0x89 && b[1] === 0x50) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), tipo: 'image/png' };
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const k = b.toString('ascii', 12, 16);
    if (k === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3), tipo: 'image/webp' };
    if (k === 'VP8L') { const n = b.readUInt32LE(21); return { w: (n & 0x3FFF) + 1, h: ((n >> 14) & 0x3FFF) + 1, tipo: 'image/webp' }; }
    if (k === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3FFF, h: b.readUInt16LE(28) & 0x3FFF, tipo: 'image/webp' };
  }
  for (let i = 2; i < b.length - 9;) {
    if (b[i] !== 0xFF) { i++; continue; }
    const m = b[i + 1], largo = b.readUInt16BE(i + 2);
    if (m >= 0xC0 && m <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(m)) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5), tipo: 'image/jpeg' };
    i += 2 + largo;
  }
} catch {} return null; };
const medidasRel = r => r && r.startsWith('/') ? medidas(path.join(raiz, decodeURIComponent(r))) : null;
const wh = r => { const m = medidasRel(r); return m ? ` width="${m.w}" height="${m.h}"` : ''; };

const negocio = {
  '@type': U.ciudad ? ['Organization', 'LocalBusiness'] : 'Organization', '@id': `${base}/#prisma`,
  name: 'PRISMA Lab CR', alternateName: ['Prismalab CR', 'PRISMA Lab', 'Prismalab', 'Prisma Lab Costa Rica'],
  url: `${base}/`, logo: `${base}/assets/logo.png`, image: `${base}/assets/og.png`,
  description: 'Impresión 3D, piezas a medida y proyectos de ingeniería biomédica en Costa Rica. Archivos STL gratis.',
  slogan: S.frase || undefined,
  founder: { '@type': 'Person', name: 'Luis Fernández', jobTitle: 'Estudiante de Ingeniería Biomédica' },
  email: S.correoPrisma || undefined,
  telephone: (S.whatsapp || '').match(/\d{8,}/) ? '+' + S.whatsapp.match(/\d{8,}/)[0] : undefined,
  address: U.ciudad ? { '@type': 'PostalAddress', addressLocality: U.ciudad, addressRegion: U.provincia || undefined, addressCountry: U.pais || 'CR' } : undefined,
  areaServed: { '@type': 'Country', name: 'Costa Rica' },
  knowsAbout: ['Impresión 3D', 'Fabricación aditiva', 'Diseño CAD', 'Ingeniería biomédica', 'Prototipado'],
  sameAs: redes.length ? redes : undefined
};

/* Tipos del catálogo: cada uno tiene su propia página con un texto propio para Google */
const TIPOS = {
  'Llaveros': { h1: 'Llaveros impresos en 3D', desc: 'Llaveros impresos en 3D en Costa Rica: figuras, placas personalizadas, diseños de carreras y personajes pixelados. Consulta por WhatsApp.', intro: 'Llaveros livianos y resistentes, impresos capa por capa: figuras, placas con tu nombre, diseños de carreras y personajes pixelados. Muchos se pueden personalizar en color o texto.' },
  'Figuras': { h1: 'Figuras impresas en 3D', desc: 'Figuras impresas en 3D en Costa Rica: animales articulados y flexibles, cráneos, bustos y piezas de colección. Consulta por WhatsApp.', intro: 'Animales articulados y flexibles, cráneos, bustos y figuras de colección. Piezas que se mueven, se ponen en el escritorio o se regalan.' },
  'Decoración': { h1: 'Decoración impresa en 3D', desc: 'Decoración impresa en 3D en Costa Rica: maceteros, trofeos, mapas, máscaras y piezas para el escritorio o la pared. Consulta por WhatsApp.', intro: 'Maceteros, trofeos, mapas, máscaras y piezas para el escritorio o la pared, pensadas para verse bien y durar.' },
  'Soportes': { h1: 'Soportes y organizadores impresos en 3D', desc: 'Soportes impresos en 3D en Costa Rica: bases para Echo Dot, soportes de celular y audífonos, portalápices y organizadores de pared.', intro: 'Bases para Echo Dot, soportes de celular y audífonos, portalápices y organizadores de pared. Piezas útiles que ordenan el escritorio.' },
  'Juegos': { h1: 'Juegos impresos en 3D', desc: 'Juegos impresos en 3D en Costa Rica: tic tac toe, gonggi, sets de llaves y piezas para jugar en familia. Consulta por WhatsApp.', intro: 'Juegos de mesa y de destreza impresos en 3D, listos para jugar en familia o regalar.' }
};
const ORDEN_TIPOS = Object.keys(TIPOS);
const tipoUrl = t => `/catalogo/${slugDe(t)}/`;

/* ---------- Partes comunes de cada página ---------- */
const lista = PRISMA.proyectos.filter(p => /^[\w-]+$/.test(p.slug));
for (const p of PRISMA.proyectos) if (!lista.includes(p)) console.warn(`Carpeta con caracteres raros, se omite: ${p.slug}`);
const catalogo = lista.filter(esCatalogo);
const proyectosTodos = lista.filter(p => !esCatalogo(p));
const tiposHay = ORDEN_TIPOS.filter(t => catalogo.some(p => p.tipo === t))
  .concat([...new Set(catalogo.map(p => p.tipo).filter(t => t && !TIPOS[t]))]);
const codigo = p => `PRS-${String(lista.indexOf(p) + 1).padStart(3, '0')}`;

const flecha = '<svg class="arr" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const waIcon = `<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${(PRISMA.iconos && PRISMA.iconos.whatsapp || [])[1] || ''}"/></svg>`;
const waProducto = p => {
  const b = p.whatsapp ? `https://wa.me/${String(p.whatsapp).replace(/\D/g, '')}` : S.whatsapp;
  if (!b) return '';
  let msg = (S.mensajeCatalogo || 'Hola PRISMA Lab CR, me interesa: {producto}\n{link}').replace('{producto}', p.titulo);
  const link = `${base}/p/${p.slug}/`;
  msg = msg.includes('{link}') ? msg.replace('{link}', link) : `${msg}\n${link}`;
  return `${b}?text=${encodeURIComponent(msg)}`;
};

const AREAS = ['Impresión 3D', 'Electrónica', 'Programación', 'Biomecánica', 'Control automático'];
const areasDe = p => Array.isArray(p.areas) ? p.areas : p.tipo ? [p.tipo] : [];
const anio = p => parseInt(String(p.fecha || '').match(/\d{4}/), 10) || 0;
const porFecha = ps => [...ps].sort((a, b) => anio(b) - anio(a) || a.titulo.localeCompare(b.titulo, 'es', { sensitivity: 'base' }));
const tarjeta = (p, i = 9, u = false) => {
  const f0 = (p.fotos || []).filter(fArch)[0], f = fArch(f0);
  const vid = (p.videos || []).map(v => yt(typeof v === 'string' ? v : v && v.url)).find(Boolean);
  const src = f ? miniRel(p, f) : vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : '';
  const etiqueta = esCatalogo(p) ? (p.tipo || 'Catálogo') : u ? (areasDe(p)[0] || p.fecha || '') : catNombre(p);
  return `<article class="card"${u ? ` data-areas="${esc(areasDe(p).join('|'))}"` : ''}><a class="open" href="/p/${p.slug}/">` +
    `<div class="ph">${src ? `<img src="${src}" alt="${esc(f ? fTexto(f0, p) : p.titulo)}" width="800" height="600" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async">` : ''}</div>` +
    `<div class="meta"><div class="row"><span>${codigo(p)}</span><span>${esc(etiqueta)}</span></div>` +
    `<h3>${esc(p.titulo)}</h3><p>${esc(p.resumen || '')}</p></div></a></article>`;
};
const rejilla = (ps, mas) => `<div class="grid-p"${mas && ps.length > mas ? ` data-mas="${mas}"` : ''}>${ps.map(tarjeta).join('\n')}</div>`;
// "Ver más": muestra de a 12 tarjetas. Sin JavaScript (y para Google) se ven todas.
const verMas = `<script>for(const g of document.querySelectorAll('.grid-p[data-mas]')){const c=[...g.children],n=+g.dataset.mas,w=document.createElement('div'),b=document.createElement('button');c.slice(n).forEach(x=>x.hidden=true);b.type='button';b.className='btn ghost';w.className='mas';w.append(b);g.after(w);const up=()=>{const q=c.filter(x=>x.hidden).length;b.textContent='Ver más · '+q;if(!q)w.remove()};up();b.onclick=()=>{const h=c.filter(x=>x.hidden);h.slice(0,n).forEach(x=>x.hidden=false);if(h[0])h[0].querySelector('a').focus({preventScroll:true});up()}}</script>`;

const migas = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(u) })) });
const migasHtml = items => `<nav class="crumbs" aria-label="Estás en">${items.map(([n, u], i) =>
  i < items.length - 1 ? `<a href="${u}">${esc(n)}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(n)}</span>`).join('')}</nav>`;

const canales = [
  ['WhatsApp', 'Respuesta rápida', WA, 'whatsapp'],
  ['Instagram', 'Trabajos recientes', S.instagram, 'instagram'],
  ['LinkedIn', 'Perfil profesional', S.linkedin, 'linkedin'],
  ['MakerWorld', 'Modelos 3D', S.makerworld, 'makerworld'],
  ['Correo PRISMA', S.correoPrisma, S.correoPrisma && 'mailto:' + S.correoPrisma, 'gmail'],
  ['Correo personal', S.correoPersonal, S.correoPersonal && 'mailto:' + S.correoPersonal, 'gmail']
].filter(([, , h]) => h);
const listaCanales = `<ul class="clist">${canales.map(([t, sub, h, i]) => `<li><a href="${esc(h)}"${h.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>${icono(i)}<span class="c-t">${esc(t)}</span><span class="c-s">${esc(sub)}</span>${flecha}</a></li>`).join('')}</ul>`;

const logo = '<img class="wm wm-l" src="/assets/logo-header.png" width="446" height="52" alt="PRISMA Lab CR" draggable="false"><img class="wm wm-d" src="/assets/logo-header-dark.png" width="446" height="52" alt="" aria-hidden="true" draggable="false">';
const NAV = [['Catálogo', '/catalogo/'], ['Proyectos', '/proyectos/'], ['Contacto', '/contacto/']];
const enlacesPie = `<nav class="pf-links" aria-label="Páginas"><div><b>Catálogo</b>${['Todo el catálogo', ...tiposHay].map((t, i) => `<a href="${i ? tipoUrl(t) : '/catalogo/'}">${esc(t)}</a>`).join('')}</div><div><b>PRISMA Lab CR</b><a href="/proyectos/">Proyectos</a><a href="/#sobre-mi">Sobre mí</a><a href="/contacto/">Contacto</a></div></nav>`;
const pie = `<footer class="foot band pfoot">
  <div class="pf-top"><a class="brand" href="/" aria-label="PRISMA Lab CR, inicio">${logo}</a>${enlacesPie}</div>
  <span>© ${new Date().getFullYear()} PRISMA Lab CR · Impresión 3D hecha en Costa Rica</span>
</footer>`;

const pagina = ({ ruta, titulo, desc, imagen, imagenAlt, tipoOg = 'website', datos = [], cuerpo, actual = '' }) => {
  const url = base + ruta;
  const im = imagen || '/assets/og.png';
  const m = medidasRel(im);
  return `<!DOCTYPE html>
<html lang="es-CR" prefix="og: https://ogp.me/ns#">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="${tipoOg}">
<meta property="og:locale" content="es_CR">
<meta property="og:site_name" content="PRISMA Lab CR">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(abs(im))}">
${m ? `<meta property="og:image:secure_url" content="${esc(abs(im))}">\n<meta property="og:image:type" content="${m.tipo}">\n<meta property="og:image:width" content="${m.w}">\n<meta property="og:image:height" content="${m.h}">\n` : ''}<meta property="og:image:alt" content="${esc(imagenAlt || titulo)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(abs(im))}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-96.png" type="image/png" sizes="96x96">
<link rel="icon" href="/assets/favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" sizes="180x180">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0e0f10" media="(prefers-color-scheme: dark)">
<link rel="preload" href="/assets/fuentes/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/style.css?v=${V}">
<link rel="stylesheet" href="/css/paginas.css?v=${V}">
${datos.filter(Boolean).map(ld).join('\n')}
</head>
<body class="pg">
<header class="nav">
  <a class="brand" href="/" aria-label="PRISMA Lab CR, inicio">${logo}</a>
  <nav class="pnav" aria-label="Secciones">${NAV.map(([n, u]) => `<a href="${u}"${u === actual ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
</header>
<main>
${cuerpo}
</main>
${pie}
${cuerpo.includes('data-mas=') ? verMas + '\n' : ''}${WA ? `<a class="fab" href="${esc(WA)}" target="_blank" rel="noopener" aria-label="Cotizar por WhatsApp">${waIcon}<span>Cotizar por WhatsApp</span></a>` : ''}
</body>
</html>
`;
};

const escribir = (ruta, html) => {
  const dir = path.join(raiz, ruta);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
};
const urls = [`${base}/`];
// Borra solo lo que este script genera. La carpeta proyectos/ es tuya: de ahí solo se reemplaza proyectos/index.html
for (const d of ['p', 'catalogo', 'contacto']) fs.rmSync(path.join(raiz, d), { recursive: true, force: true });
fs.rmSync(path.join(raiz, 'proyectos', 'index.html'), { force: true });
fs.mkdirSync(path.join(raiz, 'p'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'p', '.gitkeep'), '');

/* ---------- Una página por proyecto o producto ---------- */
for (const p of lista) {
  const cg = esCatalogo(p);
  const fotos = (p.fotos || []).filter(fArch);
  const f0 = fArch(fotos[0]);
  const vids = (p.videos || []).map(v => typeof v === 'string' ? { url: v } : v || {}).map(v => ({ ...v, id: yt(v.url) })).filter(v => v.id);
  const og = fs.existsSync(path.join(raiz, 'proyectos', p.slug, 'fotos', 'og.jpg')) ? `/proyectos/${p.slug}/fotos/og.jpg` : '';
  const imagen = og || (f0 ? fotoRel(p, f0) : vids[0] ? `https://i.ytimg.com/vi/${vids[0].id}/hqdefault.jpg` : '/assets/og.png');
  const ruta = `/p/${p.slug}/`;
  const specs = Object.entries(p.especificaciones || {});
  const tipo = cg && p.tipo;
  const titulo = cg ? `${p.titulo} · Impresión 3D en Costa Rica | PRISMA Lab CR` : `${p.titulo} · ${esU(p) ? 'Proyecto universitario' : 'Proyecto'} | PRISMA Lab CR`;
  const desc = cg
    ? `${p.resumen || p.titulo} Impreso en 3D en Costa Rica por PRISMA Lab CR. Consulta el precio por WhatsApp.`
    : `${p.resumen || p.titulo} Proyecto de PRISMA Lab CR, Costa Rica.${(p.archivos || []).length ? ' Archivos gratis para descargar.' : ''}`;
  const camino = [['Inicio', '/'], cg ? ['Catálogo', '/catalogo/'] : ['Proyectos', '/proyectos/'], ...(tipo ? [[tipo, tipoUrl(tipo)]] : []), [p.titulo, ruta]];
  const precio = Number(String(p.precio || '').replace(/[^\d]/g, ''));
  // Google solo acepta "Product" con precio u opiniones; sin precio público se marca como obra creativa
  const datos = {
    '@context': 'https://schema.org',
    '@type': cg && precio ? 'Product' : 'CreativeWork',
    '@id': `${base}${ruta}#item`,
    name: p.titulo, description: p.resumen || undefined, url: base + ruta,
    image: fotos.length ? fotos.slice(0, 6).map(f => abs(fotoRel(p, fArch(f)))) : abs(imagen),
    inLanguage: 'es-CR',
    ...(cg ? { brand: { '@type': 'Brand', name: 'PRISMA Lab CR' }, category: tipo ? `Impresión 3D · ${tipo}` : 'Impresión 3D', creator: { '@id': `${base}/#prisma` } }
           : { creator: { '@id': `${base}/#prisma` }, dateCreated: p.fecha || undefined, genre: catNombre(p) }),
    ...(cg && precio ? { offers: { '@type': 'Offer', price: precio, priceCurrency: 'CRC', availability: 'https://schema.org/InStock', url: base + ruta } } : {}),
    additionalProperty: specs.length ? specs.map(([k, v]) => ({ '@type': 'PropertyValue', name: k, value: String(v) })) : undefined
  };
  const principal = f0 ? (() => { const r = fotoRel(p, f0); return `<figure class="pm-main"><img src="${r}" alt="${esc(fTexto(fotos[0], p))}"${wh(r)} fetchpriority="high" decoding="async"></figure>`; })()
    : vids[0] ? `<figure class="pm-main"><img src="https://i.ytimg.com/vi/${vids[0].id}/hqdefault.jpg" alt="${esc(p.titulo)}" width="480" height="360"></figure>` : '';
  const resto = fotos.slice(1).map(f => { const r = miniRel(p, fArch(f)); return `<figure><img src="${r}" alt="${esc(fTexto(f, p))}"${wh(r)} loading="lazy" decoding="async"></figure>`; }).join('');
  const wa = cg ? waProducto(p) : WA;
  const archivos = (p.archivos || []).filter(a => a && a.nombre);
  const relacion = cg ? catalogo.filter(q => q !== p && (!tipo || q.tipo === tipo)) : proyectosTodos.filter(q => q !== p);
  const porTipo = cg && tipo && relacion.length >= 2;
  const relacionados = (relacion.length >= 2 ? relacion : (cg ? catalogo : lista).filter(q => q !== p)).slice(0, 4);
  const codigoHtml = bloquesCodigo(p);
  const enlaces = `${p.makerworld ? `<a class="btn ghost" href="${esc(p.makerworld)}" target="_blank" rel="noopener">Ver en MakerWorld</a>` : ''}${(p.enlaces || []).filter(e => e && /^https:\/\//.test(e.url || '')).map(e => `<a class="btn ghost" href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.texto || 'Ver enlace')}</a>`).join('')}`;
  const cuerpo = `<div class="band pg-top">${migasHtml(camino)}</div>
<article class="band prod">
  <div class="pm">${principal}${resto ? `<div class="pm-more">${resto}</div>` : ''}</div>
  <div class="pi">
    <p class="kicker"><span>${codigo(p)}</span><span>${esc(cg ? 'Catálogo' : catNombre(p))}</span>${tipo ? `<span>${esc(tipo)}</span>` : `${p.tipo ? `<span>${esc(p.tipo)}</span>` : ''}${p.fecha ? `<span>${esc(p.fecha)}</span>` : ''}`}</p>
    <h1>${esc(p.titulo)}</h1>
    ${p.resumen ? `<p class="lead">${esc(p.resumen)}</p>` : ''}
    ${cg ? `<div class="consulta${p.precio || p.hechoPor ? '' : ' solo'}">${p.precio ? `<strong>${esc(p.precio)}</strong>` : ''}${p.hechoPor ? `<span>Hecho por ${esc(p.hechoPor)}</span>` : ''}${wa ? `<a class="btn wa" href="${esc(wa)}" target="_blank" rel="noopener">Consultar por WhatsApp</a>` : ''}</div>`
          : wa ? `<div class="cta"><a class="btn" href="${esc(wa)}" target="_blank" rel="noopener">Cotizar algo similar</a></div>` : ''}
    ${specs.length ? `<h2 class="h-sec">Especificaciones</h2><dl class="specs">${specs.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}
    ${archivos.length || enlaces ? `<h2 class="h-sec">${archivos.length ? (archivos.some(a => /\.(stl|3mf|step|stp|obj)$/i.test(a.nombre)) ? 'Archivos gratis' : 'Descargas') : 'Enlaces'}</h2>${archivos.length ? `<ul class="files">${archivos.map(a => `<li><a href="/proyectos/${p.slug}/archivos/${encodeURIComponent(a.nombre)}" download><span><b>${esc(a.nombre)}</b><br><span>${esc(a.descripcion || '')}</span></span><em>Descargar</em></a></li>`).join('')}</ul>` : ''}${enlaces ? `<div class="cta">${enlaces}</div>${p.notaEnlaces ? `<p class="code-nota nota-enlaces">${esc(p.notaEnlaces)}</p>` : ''}` : ''}` : ''}
  </div>
</article>
${(p.contexto || []).length || (p.componentes || []).length ? `<section class="band pg-cols">
  ${(p.contexto || []).length ? `<div><h2 class="h-sec">${cg ? 'Detalles' : 'Contexto'}</h2><div class="prose">${p.contexto.map(t => `<p>${esc(t)}</p>`).join('')}</div></div>` : ''}
  ${(p.componentes || []).length ? `<div><h2 class="h-sec">${esc(p.tituloComponentes || 'Componentes')}</h2><ol class="bom">${p.componentes.map(c => `<li>${compHtml(c)}</li>`).join('')}</ol></div>` : ''}
</section>` : ''}
${seccionesDe(p).length || p.nota ? `<section class="band pg-sec">${seccionesDe(p).map(s => `<h2 class="h-sec">${esc(s.titulo)}</h2>${listaHtml(s.lista)}`).join('')}${p.nota ? `<p class="code-nota nota-enlaces">${esc(p.nota)}</p>` : ''}</section>` : ''}
${resTitulo(p) ? `<section class="band pg-sec"><h2 class="h-sec">${resTitulo(p)}</h2>${resultadosHtml(p)}</section>` : ''}
${codigoHtml ? `<section class="band pg-sec"><h2 class="h-sec">Código</h2><div class="codigo">${codigoHtml}</div></section>` : ''}
${vids.length ? `<section class="band pg-sec"><h2 class="h-sec">Videos</h2><div class="videos">${vids.map(v => `<figure class="vid"><a class="frame play" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener" aria-label="Ver ${esc(v.titulo || 'el video')} en YouTube"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span class="pbtn" aria-hidden="true"></span></a>${v.titulo || v.descripcion ? `<figcaption>${v.titulo ? `<b>${esc(v.titulo)}</b>` : ''}${v.descripcion ? `<span>${esc(v.descripcion)}</span>` : ''}</figcaption>` : ''}</figure>`).join('')}</div></section>` : ''}
${relacionados.length ? `<section class="band pg-sec tint"><div class="sec-head"><h2>${cg ? (porTipo ? `Más ${esc(tipo.toLowerCase())}` : 'Más del catálogo') : 'Otros proyectos'}</h2><a class="more" href="${cg ? (porTipo ? tipoUrl(tipo) : '/catalogo/') : '/proyectos/'}">Ver todo${flecha}</a></div>${rejilla(relacionados)}</section>` : ''}`;
  escribir(ruta, pagina({ ruta, titulo, desc, imagen, imagenAlt: f0 ? fTexto(fotos[0], p) : p.titulo, tipoOg: cg ? 'product' : 'article', datos: [datos, migas(camino)], cuerpo, actual: cg ? '/catalogo/' : '/proyectos/' }));
  urls.push(base + ruta);
  console.log(`p/${p.slug}/  →  ${imagen}`);
}

/* ---------- Páginas de listado ---------- */
const coleccion = (ruta, nombre, desc, ps) => ({ '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${base}${ruta}#pagina`, url: base + ruta, name: nombre, description: desc, inLanguage: 'es-CR',
  isPartOf: { '@id': `${base}/#web` }, publisher: { '@id': `${base}/#prisma` },
  mainEntity: { '@type': 'ItemList', numberOfItems: ps.length, itemListElement: ps.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${base}/p/${p.slug}/`, name: p.titulo })) } });
const tiposNav = sel => tiposHay.length > 1 ? `<nav class="subfiltros tipos" aria-label="Tipos de producto">${[['Todo', '/catalogo/'], ...tiposHay.map(t => [t, tipoUrl(t)])].map(([n, u]) => `<a href="${u}"${u === sel ? ' aria-current="page"' : ''}>${esc(n)}</a>`).join('')}</nav>` : '';
const portadaDe = ps => { const p = ps.find(q => fs.existsSync(path.join(raiz, 'proyectos', q.slug, 'fotos', 'og.jpg'))); return p ? `/proyectos/${p.slug}/fotos/og.jpg` : ''; };

if (catalogo.length) {
  const ruta = '/catalogo/';
  const titulo = 'Catálogo de impresión 3D en Costa Rica | PRISMA Lab CR';
  const desc = `Piezas impresas en 3D en Costa Rica: ${tiposHay.map(t => t.toLowerCase()).join(', ')}. ${catalogo.length} productos hechos a pedido. Consulta el precio por WhatsApp.`;
  const camino = [['Inicio', '/'], ['Catálogo', ruta]];
  escribir(ruta, pagina({ ruta, titulo, desc, imagen: portadaDe(catalogo), actual: ruta, datos: [coleccion(ruta, 'Catálogo de impresión 3D', desc, catalogo), migas(camino)], cuerpo:
`<div class="band pg-top">${migasHtml(camino)}
  <h1>Catálogo de impresión 3D</h1>
  <p class="lead">Piezas impresas en 3D a pedido en Costa Rica: llaveros, figuras, decoración, soportes y juegos. Cada producto se hace cuando lo pides, así que puedes consultar colores y medidas por WhatsApp.</p>
</div>
<section class="band pg-list">${tiposNav(ruta)}${rejilla(catalogo, 12)}</section>` }));
  urls.push(base + ruta);

  for (const t of tiposHay) {
    const ps = catalogo.filter(p => p.tipo === t);
    const info = TIPOS[t] || { h1: `${t} impresos en 3D`, desc: `${t} impresos en 3D en Costa Rica por PRISMA Lab CR. Consulta por WhatsApp.`, intro: '' };
    const rt = tipoUrl(t);
    const camino = [['Inicio', '/'], ['Catálogo', '/catalogo/'], [t, rt]];
    escribir(rt, pagina({ ruta: rt, titulo: `${info.h1} en Costa Rica | PRISMA Lab CR`, desc: info.desc, imagen: portadaDe(ps), actual: '/catalogo/', datos: [coleccion(rt, info.h1, info.desc, ps), migas(camino)], cuerpo:
`<div class="band pg-top">${migasHtml(camino)}
  <h1>${esc(info.h1)}</h1>
  ${info.intro ? `<p class="lead">${esc(info.intro)}</p>` : ''}
</div>
<section class="band pg-list">${tiposNav(rt)}${rejilla(ps, 12)}</section>` }));
    urls.push(base + rt);
  }
}

// Universidad: por año (lo más reciente primero), en orden alfabético dentro de cada año y con filtro por área
const universidadHtml = ps => {
  const orden = porFecha(ps), hay = AREAS.filter(a => orden.some(p => areasDe(p).includes(a)));
  const filtro = hay.length > 1 ? `<div class="subfiltros" role="group" aria-label="Área" id="u-areas">${['', ...hay].map(a => `<button type="button" data-t="${esc(a)}" aria-pressed="${!a}">${a ? esc(a) : 'Todo'}</button>`).join('')}</div>` : '';
  const cards = orden.map((p, i) => `${anio(p) && (!i || anio(orden[i - 1]) !== anio(p)) ? `<h3 class="anio">${anio(p)}</h3>` : ''}${tarjeta(p, i, true)}`).join('\n');
  const js = filtro ? `<script>{const f=document.getElementById('u-areas'),g=document.getElementById('u-lista');f.onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;for(const x of f.children)x.setAttribute('aria-pressed',x===b);let h=null,n=0;const fin=()=>{if(h)h.hidden=!n};for(const c of g.children){if(c.classList.contains('anio')){fin();h=c;n=0;continue}const v=!t||c.dataset.areas.split('|').includes(t);c.hidden=!v;if(v)n++}fin()}}</script>` : '';
  return `<section class="band pg-list" id="universidad"><h2 class="h-sec">Universidad</h2>${filtro}<div class="grid-p" id="u-lista">${cards}</div></section>${js}`;
};

if (proyectosTodos.length) {
  const ruta = '/proyectos/';
  const titulo = 'Proyectos de ingeniería biomédica e impresión 3D | PRISMA Lab CR';
  const desc = 'Proyectos personales y universitarios de PRISMA Lab CR: dispositivos biomédicos, piezas de reemplazo y diseño CAD con impresión 3D en Costa Rica. Archivos gratis.';
  const camino = [['Inicio', '/'], ['Proyectos', ruta]];
  const grupos = [['Personales', proyectosTodos.filter(p => !esU(p))], ['Universidad', proyectosTodos.filter(esU)]].filter(([, ps]) => ps.length);
  escribir(ruta, pagina({ ruta, titulo, desc, imagen: portadaDe(proyectosTodos), actual: ruta, datos: [coleccion(ruta, 'Proyectos', desc, proyectosTodos), migas(camino)], cuerpo:
`<div class="band pg-top">${migasHtml(camino)}
  <h1>Proyectos de ingeniería e impresión 3D</h1>
  <p class="lead">Lo que diseño y fabrico fuera del catálogo: dispositivos de ingeniería biomédica de la universidad y piezas propias. Cuando se puede, dejo los archivos gratis para que los imprimas.</p>
</div>
${grupos.map(([n, ps]) => n === 'Universidad' ? universidadHtml(ps) : `<section class="band pg-list"><h2 class="h-sec">${n}</h2>${rejilla(ps, 12)}</section>`).join('\n')}` }));
  urls.push(base + ruta);
}

{
  const ruta = '/contacto/';
  const titulo = 'Contacto · Cotiza tu impresión 3D en Costa Rica | PRISMA Lab CR';
  const desc = 'Cotiza tu pieza impresa en 3D en Costa Rica con PRISMA Lab CR. Escribe por WhatsApp o correo con una foto, las medidas o tu archivo STL.';
  const camino = [['Inicio', '/'], ['Contacto', ruta]];
  escribir(ruta, pagina({ ruta, titulo, desc, actual: ruta, datos: [{ '@context': 'https://schema.org', '@type': 'ContactPage', url: base + ruta, name: 'Contacto', inLanguage: 'es-CR', about: { '@id': `${base}/#prisma` } }, migas(camino)], cuerpo:
`<div class="band pg-top">${migasHtml(camino)}
  <h1>Cotiza tu impresión 3D</h1>
  <p class="lead">¿Una pieza, un repuesto, un regalo o una colaboración? Escríbeme y te respondo con precio y tiempo de entrega.</p>
</div>
<section class="band contact pg-contact">
  <div class="c-copy">
    <h2 class="h-sec">Para cotizar más rápido</h2>
    <ol class="pasos">
      <li><span><b>Cuéntame qué necesitas.</b> Una foto, un dibujo o el nombre del producto del catálogo.</span></li>
      <li><span><b>Pasa las medidas o el archivo.</b> Si tienes el STL o 3MF, mejor; si no, lo diseño.</span></li>
      <li><span><b>Elige color y material.</b> Te digo precio y tiempo antes de imprimir.</span></li>
    </ol>
    ${WA ? `<div class="cta"><a class="btn wa" href="${esc(WA)}" target="_blank" rel="noopener">Escríbeme por WhatsApp</a></div>` : ''}
  </div>
  ${listaCanales}
</section>` }));
  urls.push(base + ruta);
}

/* ---------- index.html: textos, lista de trabajos y datos del negocio ya escritos en el HTML ---------- */
const tarjetasInicio = lista.map((p, i) => tarjeta(p, i)
  .replace('<a class="open" href="/p/', `<a class="open" data-s="${p.slug}" href="p/`)
  .replace(/src="\/proyectos/g, 'src="proyectos')).join('\n');
const sitioLd = { '@context': 'https://schema.org', '@graph': [negocio,
  { '@type': 'WebSite', '@id': `${base}/#web`, url: `${base}/`, name: 'PRISMA Lab CR', alternateName: ['Prismalab CR', 'PRISMA Lab'], inLanguage: 'es-CR', publisher: { '@id': `${base}/#prisma` } },
  ...(lista.length ? [{ '@type': 'ItemList', name: 'Trabajos de PRISMA Lab CR', itemListElement: lista.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${base}/p/${p.slug}/`, name: p.titulo })) }] : [])
] };
const marca = (html, nombre, contenido) => html.replace(new RegExp(`(<!--${nombre}-->)[\\s\\S]*?(<!--/${nombre}-->)`), () => `<!--${nombre}-->${contenido}<!--/${nombre}-->`);
let index = leer('index.html');
index = marca(index, 'gen:ld', ld(sitioLd));
index = marca(index, 'gen:frase', esc(S.frase || ''));
index = marca(index, 'gen:intro', esc(S.intro || ''));
index = marca(index, 'gen:sobre', (S.sobreMi || []).map(t => `<p>${esc(t)}</p>`).join(''));
index = marca(index, 'gen:lista', tarjetasInicio || '<p class="empty">Todavía no hay trabajos publicados.</p>');
index = marca(index, 'gen:canales', listaCanales.replace(/^<ul class="clist">|<\/ul>$/g, ''));
index = marca(index, 'gen:pie', enlacesPie);
// Todos los proyectos en un solo archivo: la web hace 1 descarga en vez de una por proyecto
const todos = ['/* Generado por scripts/generar-paginas.js. No lo edites: cambia proyectos/<carpeta>/proyecto.js */', leer('proyectos/lista.js'),
  ...lista.map(p => `PRISMA._carpeta = ${JSON.stringify(p.slug)};\n${leer(`proyectos/${p.slug}/proyecto.js`)}`), 'delete PRISMA._carpeta;'].join('\n;\n');
fs.writeFileSync(path.join(raiz, 'proyectos', 'todos.js'), todos);
const hash = require('crypto').createHash('sha1').update(todos).digest('hex').slice(0, 10);
index = marca(index, 'gen:datos', `<meta name="prisma-datos" content="${hash}">`);
fs.writeFileSync(path.join(raiz, 'index.html'), index);

/* sitemap.xml */
fs.writeFileSync(path.join(raiz, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}
</urlset>
`);

/* llms.txt: resumen en texto simple para asistentes de IA */
const linea = p => `- [${p.titulo}](${base}/p/${p.slug}/): ${p.resumen || catNombre(p)}`;
fs.writeFileSync(path.join(raiz, 'llms.txt'), `# PRISMA Lab CR (Prismalab CR)

> PRISMA Lab CR es un laboratorio de impresión 3D en ${[U.ciudad, 'Costa Rica'].filter(Boolean).join(', ')} creado por Luis Fernández, estudiante de Ingeniería Biomédica. Hace piezas a medida, prototipos y proyectos de ingeniería biomédica, y publica archivos STL gratis.

- Web: ${base}/
- Catálogo: ${base}/catalogo/
- Proyectos: ${base}/proyectos/
- Contacto y cotizaciones: ${base}/contacto/
- WhatsApp: ${S.whatsapp || ''}
- Correo: ${S.correoPrisma || ''}
${redes.map(r => `- ${r}`).join('\n')}

## Catálogo
${tiposHay.map(t => `\n### ${t} (${base}${tipoUrl(t)})\n\n${catalogo.filter(p => p.tipo === t).map(linea).join('\n')}`).join('\n')}
${catalogo.some(p => !p.tipo) ? '\n' + catalogo.filter(p => !p.tipo).map(linea).join('\n') + '\n' : ''}
## Proyectos

${proyectosTodos.map(linea).join('\n') || '- Todavía no hay proyectos publicados.'}
`);
console.log(`index.html, ${urls.length} páginas en sitemap.xml y llms.txt actualizados`);
