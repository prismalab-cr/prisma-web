#!/usr/bin/env node
// Convierte las fotos de cada proyecto a WEBP para que la web cargue rápido.
// Uso: node scripts/fotos-webp.js   (necesita ImageMagick: "magick" o "convert")
//
// Por cada proyectos/<carpeta>/fotos/:
//   foto.jpg / .jpeg / .png / .heic  ->  foto.webp      (máx. 1600 px, la que se ve en la ficha)
//                                    ->  mini/foto.webp (máx. 800 px, la de las tarjetas)
//   og.jpg  = copia JPG de la primera foto, solo para la vista previa de WhatsApp, LinkedIn y Facebook.
// Cambia los nombres dentro de proyecto.js ("1.jpg" pasa a "1.webp") y borra el original.
// Tú puedes seguir subiendo JPG o PNG: GitHub corre este script solo al publicar.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const raiz = path.join(__dirname, '..');
const im = (() => {
  for (const c of ['magick', 'convert']) {
    try { execFileSync(c, ['-version'], { stdio: 'ignore' }); return c; } catch (e) {}
  }
  console.error('Falta ImageMagick (magick o convert).'); process.exit(1);
})();
const run = (...a) => execFileSync(im, a, { stdio: 'inherit' });
const ORIG = /\.(jpe?g|png|heic|heif)$/i;
let cambios = 0;

for (const slug of fs.readdirSync(path.join(raiz, 'proyectos'))) {
  const dir = path.join(raiz, 'proyectos', slug);
  const fotos = path.join(dir, 'fotos');
  const js = path.join(dir, 'proyecto.js');
  if (!fs.existsSync(fotos) || !fs.existsSync(js)) continue;
  let texto = fs.readFileSync(js, 'utf8');
  const antes = texto;

  for (const f of fs.readdirSync(fotos)) {
    if (!ORIG.test(f) || f === 'og.jpg') continue;
    const nuevo = f.replace(ORIG, '.webp');
    run(path.join(fotos, f), '-auto-orient', '-resize', '1600x1600>', '-strip', '-quality', '80', path.join(fotos, nuevo));
    // El nombre puede estar entre comillas dobles, simples o con espacios codificados
    fs.rmSync(path.join(fotos, 'mini', nuevo), { force: true });
    for (const q of ['"', "'", '`']) texto = texto.split(q + f + q).join(q + nuevo + q);
    fs.unlinkSync(path.join(fotos, f));
    console.log(`${slug}: ${f} -> ${nuevo}`);
    if (fs.existsSync(path.join(fotos, 'mini', '.og'))) fs.unlinkSync(path.join(fotos, 'mini', '.og'));
    cambios++;
  }

  // Miniaturas para las tarjetas
  fs.mkdirSync(path.join(fotos, 'mini'), { recursive: true });
  for (const f of fs.readdirSync(fotos)) {
    if (!/\.webp$/i.test(f)) continue;
    const src = path.join(fotos, f), mini = path.join(fotos, 'mini', f);
    if (fs.existsSync(mini)) continue;
    run(src, '-resize', '800x800>', '-strip', '-quality', '72', mini);
    cambios++;
  }
  for (const f of fs.readdirSync(path.join(fotos, 'mini'))) {
    if (/\.webp$/i.test(f) && !fs.existsSync(path.join(fotos, f))) { fs.unlinkSync(path.join(fotos, 'mini', f)); cambios++; }
  }

  // og.jpg desde la primera foto que aparece en proyecto.js
  const primera = (texto.match(/["'`]([^"'`]+\.webp)["'`]/) || [])[1];
  const og = path.join(fotos, 'og.jpg');
  if (primera && fs.existsSync(path.join(fotos, primera))) {
    const src = path.join(fotos, primera);
    const marca = path.join(fotos, 'mini', '.og');
    const viejo = !fs.existsSync(og) || !fs.existsSync(marca) || fs.readFileSync(marca, 'utf8') !== primera;
    if (viejo) {
      run(src, '-resize', '1200x1200>', '-background', 'white', '-flatten', '-strip', '-quality', '82', og);
      fs.writeFileSync(marca, primera);
      cambios++;
    }
  } else if (fs.existsSync(og)) { fs.unlinkSync(og); cambios++; }

  if (texto !== antes) fs.writeFileSync(js, texto);
}
console.log(cambios ? `Listo: ${cambios} cambios.` : 'Todo ya estaba en WEBP.');
