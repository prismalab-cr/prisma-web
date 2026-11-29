/* Genera, a partir de sitio.js y /proyectos:
   - una página por proyecto en /p/<carpeta>/ (vista previa en WhatsApp/Instagram y texto para Google)
   - el texto y la lista de trabajos dentro de index.html (para Google y las IA, que no siempre ejecutan JavaScript)
   - sitemap.xml y llms.txt Se ejecuta solo en GitHub (ver .github/workflows).
   Para probarlo en tu compu: node scripts/generar-paginas.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.join(__dirname, '..');
const leer = f => fs.readFileSync(path.join(raiz, f), 'utf8');

const PRISMA = { proyectos: [] };
let actual = '';
PRISMA.proyecto = p => PRISMA.proyectos.push({ ...p, slug: actual });
const ctx = vm.createContext({ window: { PRISMA }, PRISMA });
vm.runInContext(leer('sitio.js'), ctx);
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

const salida = path.join(raiz, 'p');
fs.rmSync(salida, { recursive: true, force: true });
fs.mkdirSync(salida, { recursive: true });
fs.writeFileSync(path.join(salida, '.gitkeep'), ''); // la carpeta existe aunque no haya proyectos
const S = PRISMA.sitio || {};
const U = S.ubicacion || {};
const fArch = x => typeof x === 'string' ? x : (x && x.foto) || '';
const fTexto = (x, p) => (x && x.texto) || p.titulo;
const sinTilde = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const esCatalogo = p => ['catalogo', 'impresion', 'producto', 'tienda'].includes(sinTilde(p.categoria));
const catNombre = p => esCatalogo(p) ? 'Catálogo' : ['universidad', 'u'].includes(sinTilde(p.categoria)) ? 'Universidad' : 'Personales';
const fotoUrl = (p, f) => `${base}/proyectos/${p.slug}/fotos/${encodeURIComponent(f)}`;
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const redes = [S.instagram, S.linkedin, S.github, S.makerworld].filter(Boolean);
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

// Tamaño de una foto JPG o PNG (para que LinkedIn y WhatsApp sepan cómo mostrarla)
const medidas = archivo => { try {
  const b = fs.readFileSync(archivo);
  if (b[0] === 0x89 && b[1] === 0x50) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), tipo: 'image/png' };
  for (let i = 2; i < b.length - 9;) {
    if (b[i] !== 0xFF) { i++; continue; }
    const m = b[i + 1], largo = b.readUInt16BE(i + 2);
    if (m >= 0xC0 && m <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(m)) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5), tipo: 'image/jpeg' };
    i += 2 + largo;
  }
} catch {} return null; };
const urls = [`${base}/`];
for (const p of PRISMA.proyectos) {
  if (!/^[\w-]+$/.test(p.slug)) { console.warn(`Carpeta con caracteres raros, se omite: ${p.slug}`); continue; }
  const fotos = (p.fotos || []).filter(fArch);
  const foto = fArch(fotos[0]);
  const vid = (p.videos || []).map(v => yt(typeof v === 'string' ? v : v && v.url)).find(Boolean);
  const imagen = foto ? fotoUrl(p, foto) : vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : `${base}/assets/og.png`;
  const url = `${base}/p/${p.slug}/`;
  const destino = `/#p-${p.slug}`;
  const cg = esCatalogo(p);
  const titulo = `${p.titulo} · ${cg ? 'Impresión 3D' : 'Proyecto'} · PRISMA Lab CR`;
  const desc = [p.precio, p.resumen].filter(Boolean).join(' · ') || 'PRISMA Lab CR · Impresión 3D en Costa Rica';
  const specs = Object.entries(p.especificaciones || {});
  const datos = {
    '@context': 'https://schema.org',
    '@type': cg ? 'Product' : 'CreativeWork',
    name: p.titulo, description: p.resumen || undefined, url,
    image: fotos.length ? fotos.slice(0, 6).map(f => fotoUrl(p, fArch(f))) : imagen,
    inLanguage: 'es-CR',
    ...(cg ? { brand: { '@type': 'Brand', name: 'PRISMA Lab CR' }, category: 'Impresión 3D' }
           : { creator: { '@id': `${base}/#prisma` }, dateCreated: p.fecha || undefined, genre: catNombre(p) }),
    additionalProperty: specs.length ? specs.map(([k, v]) => ({ '@type': 'PropertyValue', name: k, value: String(v) })) : undefined
  };
  const html = `<!DOCTYPE html>
<html lang="es-CR" prefix="og: https://ogp.me/ns#">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="${cg ? 'product' : 'article'}">
<meta property="og:locale" content="es_CR">
<meta property="og:site_name" content="PRISMA Lab CR">
<meta property="og:title" content="${esc(p.titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(imagen)}">
${(() => { const m = foto && medidas(path.join(raiz, 'proyectos', p.slug, 'fotos', foto)); return m ? `<meta property="og:image:secure_url" content="${esc(imagen)}">\n<meta property="og:image:type" content="${m.tipo}">\n<meta property="og:image:width" content="${m.w}">\n<meta property="og:image:height" content="${m.h}">\n` : ''; })()}<meta property="og:image:alt" content="${esc(fTexto(fotos[0], p))}">
<meta name="twitter:image" content="${esc(imagen)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/logo-mark.svg" type="image/svg+xml">
${ld(datos)}
<style>body{margin:0 auto;max-width:760px;padding:32px 20px;font:16px/1.6 Arial,sans-serif;color:#0f1b26}img{max-width:100%;height:auto}a{color:#0b5cad}dt{color:#566573}dd{margin:0 0 8px}</style>
</head>
<body>
<p><a href="/">PRISMA Lab CR</a> · ${esc(catNombre(p))}</p>
<h1>${esc(p.titulo)}</h1>
${p.resumen ? `<p>${esc(p.resumen)}</p>` : ''}
${foto ? `<img src="${esc(fotoUrl(p, foto))}" alt="${esc(fTexto(fotos[0], p))}" width="760">` : ''}
${(p.contexto || []).map(t => `<p>${esc(t)}</p>`).join('\n')}
${specs.length ? `<dl>${specs.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}
<p><a href="${esc(destino)}">Ver ${esc(p.titulo)} en PRISMA Lab CR</a></p>
<script>location.replace(${JSON.stringify(destino)})</script>
</body>
</html>
`;
  fs.mkdirSync(path.join(salida, p.slug), { recursive: true });
  fs.writeFileSync(path.join(salida, p.slug, 'index.html'), html);
  urls.push(url);
  console.log(`p/${p.slug}/  →  ${imagen}`);
}

/* index.html: textos, lista de trabajos y datos del negocio ya escritos en el HTML */
const lista = PRISMA.proyectos.filter(p => /^[\w-]+$/.test(p.slug));
const tarjetas = lista.map((p, i) => {
  const f = (p.fotos || []).filter(fArch)[0];
  return `<article class="card"><a class="open" href="p/${p.slug}/" data-s="${p.slug}">` +
    `<div class="ph">${f ? `<img src="proyectos/${p.slug}/fotos/${encodeURIComponent(fArch(f))}" alt="${esc(fTexto(f, p))}" loading="lazy">` : ''}</div>` +
    `<div class="meta"><div class="row"><span>PRS-${String(i + 1).padStart(3, '0')}</span><span>${esc(catNombre(p))}</span></div>` +
    `<h3>${esc(p.titulo)}</h3><p>${esc(p.resumen || '')}</p></div></a></article>`;
}).join('\n');
const sitioLd = { '@context': 'https://schema.org', '@graph': [negocio,
  { '@type': 'WebSite', '@id': `${base}/#web`, url: `${base}/`, name: 'PRISMA Lab CR', alternateName: ['Prismalab CR', 'PRISMA Lab'], inLanguage: 'es-CR', publisher: { '@id': `${base}/#prisma` } },
  ...(lista.length ? [{ '@type': 'ItemList', name: 'Trabajos de PRISMA Lab CR', itemListElement: lista.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${base}/p/${p.slug}/`, name: p.titulo })) }] : [])
] };
const marca = (html, nombre, contenido) => html.replace(new RegExp(`(<!--${nombre}-->)[\\s\\S]*?(<!--/${nombre}-->)`), `$1${contenido}$2`);
let index = leer('index.html');
index = marca(index, 'gen:ld', ld(sitioLd));
index = marca(index, 'gen:frase', esc(S.frase || ''));
index = marca(index, 'gen:intro', esc(S.intro || ''));
index = marca(index, 'gen:sobre', (S.sobreMi || []).map(t => `<p>${esc(t)}</p>`).join(''));
index = marca(index, 'gen:lista', tarjetas || '<p class="empty">Todavía no hay trabajos publicados.</p>');
fs.writeFileSync(path.join(raiz, 'index.html'), index);

/* sitemap.xml */
fs.writeFileSync(path.join(raiz, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}
</urlset>
`);

/* llms.txt: resumen en texto simple para asistentes de IA */
fs.writeFileSync(path.join(raiz, 'llms.txt'), `# PRISMA Lab CR (Prismalab CR)

> PRISMA Lab CR es un laboratorio de impresión 3D en ${[U.ciudad, 'Costa Rica'].filter(Boolean).join(', ')} creado por Luis Fernández, estudiante de Ingeniería Biomédica. Hace piezas a medida, prototipos y proyectos de ingeniería biomédica, y publica archivos STL gratis.

- Web: ${base}/
- Cotizaciones por WhatsApp: ${S.whatsapp || ''}
- Correo: ${S.correoPrisma || ''}
${redes.map(r => `- ${r}`).join('\n')}

## Trabajos

${lista.map(p => `- [${p.titulo}](${base}/p/${p.slug}/): ${p.resumen || catNombre(p)}`).join('\n') || '- Todavía no hay trabajos publicados.'}
`);
console.log(`index.html, sitemap.xml (${urls.length} direcciones) y llms.txt actualizados`);
