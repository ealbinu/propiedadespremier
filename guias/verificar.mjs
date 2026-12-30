import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';
import { guias, SITIO, calendario } from '../src/data/predial.ts';

const base = process.argv.includes('--produccion') ? SITIO : 'http://127.0.0.1:8816';
const directorio = 'dist/guias';
for (const archivo of await readdir(directorio, { recursive: true, withFileTypes: true })) {
  if (archivo.isDirectory() || archivo.name === '_headers') continue;
  const path = archivo.parentPath + '/' + archivo.name;
  const ruta = path.slice(directorio.length).replace(/index\.html$/, '');
  test(ruta, async () => {
    assert.match(ruta, /^\/(predial|luz)\//);
    const r = await fetch(base + ruta, { redirect: 'error', signal: AbortSignal.timeout(15000) });
    assert.equal(r.status, 200);
    assert.equal(r.headers.get('set-cookie'), null);
    assert.match(r.headers.get('content-security-policy') ?? '', /default-src 'none'/);
    assert.equal(r.headers.get('referrer-policy'), 'no-referrer');
    const bytes = Buffer.from(await r.arrayBuffer());
    assert(bytes.equals(await readFile(path)), ruta + ' no coincide con el artefacto local');
    if (ruta.endsWith('.ics')) {
      assert.match(r.headers.get('content-type'), /^text\/calendar/);
      const ciudad = guias.find(g => ruta === '/predial/' + g.slug + '.ics');
      assert.equal(bytes.toString(), calendario(ciudad));
    }
  });
}
test('Ruta inexistente sin redirección a la app', async () => {
  const r = await fetch(base + '/predial/no-existe/', { redirect: 'manual' });
  assert.equal(r.status, 404);
});
