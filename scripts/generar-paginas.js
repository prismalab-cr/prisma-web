/* Genera una página corta por cada proyecto/producto en /p/<carpeta>/
   con la foto y el nombre en las etiquetas que leen WhatsApp, Instagram y Facebook
   para mostrar la vista previa del enlace. Se ejecuta solo en GitHub (ver .github/workflows).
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
for (const p of PRISMA.proyectos) {
  if (!/^[\w-]+$/.test(p.slug)) { console.warn(`Carpeta con caracteres raros, se omite: ${p.slug}`); continue; }
  const f0 = (p.fotos || [])[0];
  const foto = typeof f0 === 'string' ? f0 : (f0 && f0.foto) || '';
  const vid = (p.videos || []).map(v => yt(typeof v === 'string' ? v : v && v.url)).find(Boolean);
  const imagen = foto ? `${base}/proyectos/${p.slug}/fotos/${encodeURIComponent(foto)}`
    : vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : `${base}/assets/og.png`;
  const url = `${base}/p/${p.slug}/`;
  const destino = `/#p-${p.slug}`;
  const titulo = `${p.titulo} · PRISMA Lab`;
  const desc = [p.precio, p.resumen].filter(Boolean).join(' · ') || 'PRISMA Lab · Impresión 3D en Costa Rica';
  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="PRISMA Lab">
<meta property="og:title" content="${esc(p.titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(imagen)}">
<meta property="og:image:alt" content="${esc(p.titulo)}">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0; url=${esc(destino)}">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:16px/1.5 Arial,sans-serif;color:#0f1b26}a{color:#0b5cad}</style>
</head>
<body>
<p>Abriendo <a href="${esc(destino)}">${esc(p.titulo)}</a>…</p>
<script>location.replace(${JSON.stringify(destino)})</script>
</body>
</html>
`;
  fs.mkdirSync(path.join(salida, p.slug), { recursive: true });
  fs.writeFileSync(path.join(salida, p.slug, 'index.html'), html);
  console.log(`p/${p.slug}/  →  ${imagen}`);
}
