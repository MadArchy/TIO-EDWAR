// Uso: node scripts/verificar.mjs  (sin dependencias; ejecutar desde la raíz del proyecto)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const BASE = 'https://serviciotecnicoinvertercolombia.com';
const errores = [];
const fallo = (f, m) => errores.push(`${f}: ${m}`);
const paginas = readdirSync('.').filter(f => f.endsWith('.html') && f !== 'DIGITAL_INVERTER.html');
const sitemap = readFileSync('sitemap.xml', 'utf8');
const ruta = f => (f === 'index.html' ? '/' : '/' + f.replace(/\.html$/, ''));
const existe = u => {
  const p = u.split(/[?#]/)[0];
  return p === '/' || existsSync('.' + p) || existsSync('.' + p + '.html');
};
const titulos = new Map();
for (const f of paginas) {
  const s = readFileSync(f, 'utf8');
  const es404 = f === '404.html';
  if ((s.match(/<h1[\s>]/g) || []).length !== 1) fallo(f, 'debe tener un solo H1');
  const t = s.match(/<title>(.*?)<\/title>/)?.[1];
  if (!t) fallo(f, 'falta el title');
  else if (titulos.has(t)) fallo(f, `title repetido con ${titulos.get(t)}`);
  else titulos.set(t, f);
  if (/(?:src|href)="(?:assets\/|style\.css|app\.js|site\.webmanifest)/.test(s)) fallo(f, 'hay rutas relativas; deben empezar con /');
  if (/(?:alt|aria-label)="Técnico de Digital Inverter/.test(s)) fallo(f, 'describe una imagen de IA como técnico real');
  for (const [, u] of s.matchAll(/(?:src|href)="(\/[^"/][^"]*|\/)"/g)) if (!existe(u)) fallo(f, `enlace roto: ${u}`);
  if (es404) continue;
  if (!/<meta name="description" content="[^"]{50,}"/.test(s)) fallo(f, 'falta la descripción o es muy corta');
  if (!s.includes(`<link rel="canonical" href="${BASE}${ruta(f)}">`)) fallo(f, 'canonical ausente o incorrecto');
  if (!sitemap.includes(`<loc>${BASE}${ruta(f)}</loc>`)) fallo(f, 'no está en sitemap.xml');
  if (!s.includes('href="tel:+573134969614"')) fallo(f, 'falta el enlace para llamar');
  if (!s.includes('wa.me/573134969614')) fallo(f, 'falta el enlace de WhatsApp');
  const bloques = [...s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!bloques.length) fallo(f, 'falta JSON-LD');
  for (const [, j] of bloques) {
    try { JSON.parse(j); } catch (e) { fallo(f, 'JSON-LD inválido: ' + e.message); }
    if (/AggregateRating|"Review"/.test(j)) fallo(f, 'no se permiten reseñas en JSON-LD');
  }
}
for (const [, u] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) if (!existe(u.replace(BASE, '') || '/')) fallo('sitemap.xml', `URL sin archivo: ${u}`);
if (readdirSync('assets/videos').some(v => v.endsWith('.webm'))) fallo('assets/videos', 'quedan archivos .webm por borrar');
const ignora = JSON.parse(readFileSync('firebase.json', 'utf8')).hosting.ignore;
for (const x of ['**/*.md', 'datos-negocio.json', 'scripts/**']) if (!ignora.includes(x)) fallo('firebase.json', `falta ignorar ${x}`);
JSON.parse(readFileSync('datos-negocio.json', 'utf8'));
if (errores.length) { console.error(`❌ ${errores.length} problema(s):\n- ` + errores.join('\n- ')); process.exit(1); }
console.log(`✅ ${paginas.length} páginas verificadas sin errores.`);
