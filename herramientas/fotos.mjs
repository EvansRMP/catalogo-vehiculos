// Genera las fotos del catálogo a partir de la carpeta original (una subcarpeta por placa).
// Uso: node herramientas/fotos.mjs ~/Downloads/carros
// - Quita metadatos (EXIF/GPS) de todas las fotos.
// - Crea fotos/<ID>/NN.webp (1600 px) y NN-t.webp (miniatura 520 px), y fotos.js con el índice.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.argv[2];
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'fotos');
if (!SRC) { console.error('Indica la carpeta de origen'); process.exit(1); }

// Ajustes por vehículo: carpeta de origen distinta, fotos a quitar/agregar y foto de portada.
const AJUSTES = {
  NSM192: { carpeta: 'LSM192' },
  GDK701: {
    quitar: ['A7ED5AC6-E33F-4066-9F39-8F0B6D34C5D0.jpg', 'B70F49DD-BA7D-417C-AC20-C723469A411D.jpg'],
    agregar: ['LLK294/081c55da-b841-4f75-b131-438cb7a474bd.jpg', 'LLK294/12e1b361-f490-45bb-841f-ab8d5c521764.jpg'],
    portada: '181386cd-fad5-4fbc-ad98-d6dbccb68aab.jpg',
  },
  LLK294: {
    quitar: ['081c55da-b841-4f75-b131-438cb7a474bd.jpg', '12e1b361-f490-45bb-841f-ab8d5c521764.jpg'],
    agregar: ['GDK701/A7ED5AC6-E33F-4066-9F39-8F0B6D34C5D0.jpg', 'GDK701/B70F49DD-BA7D-417C-AC20-C723469A411D.jpg'],
    portada: '5CA67F5A-3640-4566-92C3-C2A2958F5933.jpg',
  },
  NMP043: { quitar: ['IMG_9949.JPEG'] },
  GYQ554: { agregar: ['NMP043/IMG_9949.JPEG', 'IMG_9950.JPEG'] },
  LYU077: { carpeta: null, agregar: ['IMG_9953.JPEG'] },
  JZS207: { carpeta: null, agregar: ['IMG_9961.JPEG'] },
  PTR858: { carpeta: null, agregar: ['IMG_9962.JPEG'] },
  GYN776: { portada: 'IMG_9952.JPEG' },
  GYP245: { portada: 'IMG_9768.JPEG' },
  IYY168: { portada: 'IMG_9906.JPEG' },
  KNP696: { portada: 'IMG_9911.JPEG' },
  LLU766: { portada: 'IMG_9757.JPEG' },
  LSV945: { portada: 'IMG_9926.JPEG' },
  NXS987: { portada: 'IMG_9902.JPEG' },
  NXU351: { portada: 'IMG_9973.JPEG' },
  PTS692: { portada: 'IMG_9928.JPEG' },
  QRT220: { portada: 'IMG_9955.JPEG' },
  LKW002: { portada: 'IMG_9938.JPEG' },
};

const esImg = f => /\.(jpe?g|png|webp|heic)$/i.test(f);
const carpetas = fs.readdirSync(SRC, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);
const ids = [...new Set([...carpetas.filter(c => c !== 'LSM192'), ...Object.keys(AJUSTES)])].sort();

fs.rmSync(OUT, { recursive: true, force: true });
const indice = {};
for (const id of ids) {
  const a = AJUSTES[id] || {};
  const carpeta = a.carpeta === undefined ? id : a.carpeta;
  let lista = carpeta && fs.existsSync(path.join(SRC, carpeta))
    ? fs.readdirSync(path.join(SRC, carpeta)).filter(esImg).sort().filter(f => !(a.quitar || []).includes(f)).map(f => path.join(SRC, carpeta, f))
    : [];
  lista.push(...(a.agregar || []).map(f => path.join(SRC, f)));
  if (a.portada) {
    const i = lista.findIndex(f => path.basename(f) === a.portada);
    if (i > 0) lista.unshift(...lista.splice(i, 1));
  }
  if (!lista.length) continue;
  fs.mkdirSync(path.join(OUT, id), { recursive: true });
  indice[id] = [];
  for (const [i, f] of lista.entries()) {
    const n = String(i + 1).padStart(2, '0');
    const base = sharp(f).rotate(); // aplica orientación y descarta metadatos
    await base.clone().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(OUT, id, `${n}.webp`));
    await base.clone().resize(520, 390, { fit: 'cover' }).webp({ quality: 70 }).toFile(path.join(OUT, id, `${n}-t.webp`));
    indice[id].push(`fotos/${id}/${n}`);
  }
  console.log(id, lista.length);
}

// Imagen para la vista previa al compartir el enlace (WhatsApp, redes)
{ // Tarjeta de vista previa: fondo oscuro, texto a la izquierda y la foto del destacado a la derecha
  const foto = await sharp(path.join(SRC, 'PTS692/IMG_9928.JPEG')).rotate().resize(520, 630, { fit: 'cover', position: 'centre' }).toBuffer();
  const texto = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#131417"/><rect x="64" y="150" width="64" height="8" fill="#d7192a"/>
    <text x="64" y="240" font-family="Helvetica, Arial, sans-serif" font-weight="800" font-size="58" fill="#ffffff">Catálogo de</text>
    <text x="64" y="308" font-family="Helvetica, Arial, sans-serif" font-weight="800" font-size="58" fill="#ffffff">vehículos</text>
    <text x="64" y="380" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#c9ccd1">Lina Marcela Escobar</text>
    <text x="64" y="420" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#a3a7ae">Asesora comercial · Usados Almotores · Cali</text>
    <text x="64" y="520" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="24" fill="#1fa855">Fotos, fichas y contacto por WhatsApp</text></svg>`);
  await sharp(texto).composite([{ input: foto, left: 680, top: 0 }]).jpeg({ quality: 84 }).toFile(path.join(ROOT, 'og.jpg'));
}

fs.writeFileSync(path.join(ROOT, 'fotos.js'), '// Generado por herramientas/fotos.mjs — no editar a mano\nwindow.FOTOS = ' + JSON.stringify(indice, null, 1) + ';\n');
console.log('Listo:', Object.keys(indice).length, 'vehículos');
