// Crear desde cero una lista cerrada de archivos, sin servidor, cookies ni bindings.
import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import assert from 'node:assert/strict';
import { guias, SITIO } from '../src/data/predial.ts';

const origen = 'dist/client';
const destino = 'dist/guias';
await mkdir(destino); // Falla si quedan archivos de otra compilación.
async function copiar(archivo, ruta = archivo) {
  await mkdir(dirname(destino + ruta), { recursive: true });
  await copyFile(origen + archivo, destino + ruta);
}

const rutas = ['/predial/', '/luz/'];
for (const { slug } of guias) {
  assert.match(slug, /^[a-z]+$/);
  rutas.push('/predial/' + slug + '/');
  await copiar('/predial/' + slug + '.ics');
}
for (const ruta of rutas) {
  const archivo = ruta + 'index.html';
  const pagina = await readFile(origen + archivo, 'utf8');
  assert(pagina.includes('rel="canonical" href="' + SITIO + ruta + '"'));
  const css = pagina.match(/href="(\/_astro\/[\w.-]+\.css)"/)?.[1];
  assert(css, 'Falta CSS en ' + ruta);
  await copiar(css, '/predial' + css);
  const html = pagina.replace(/<link [^>]*href="https:\/\/fonts\.googleapis\.com[^"]*"[^>]*>/g, '')
    .replaceAll(css, '/predial' + css)
    .replaceAll('/predial-og.jpg', '/predial/portada.jpg')
    .replaceAll('/favicon.svg', '/predial/favicon.svg');
  assert.doesNotMatch(html, /<(script|form|iframe|style)\b|pockethost|fonts\.googleapis|href="\/_astro\//i);
  await mkdir(destino + ruta, { recursive: true });
  await writeFile(destino + archivo, html);
}
await copiar('/predial-og.jpg', '/predial/portada.jpg');
await copiar('/favicon.svg', '/predial/favicon.svg');
await copyFile('guias/_headers', destino + '/_headers');
