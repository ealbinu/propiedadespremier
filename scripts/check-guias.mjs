// node scripts/check-guias.mjs — datos y calendarios de las guías
import assert from 'node:assert/strict';
import { guias, calendario, VERIFICA } from '../src/data/predial.ts';

for (const g of guias) {
  assert(g.fuentes.length && g.avisos.length && g.pasos.length, g.slug);
  for (const f of g.fuentes) assert.match(new URL(f.url).hostname, /\.gob\.mx$/, `${g.slug}: fuente no oficial`);
  for (const d of g.descuentos)
    assert(d.confirmado || `${d.beneficio} ${d.condicion}`.includes(VERIFICA), `${g.slug}: cifra sin advertencia`);
  const ics = calendario(g);
  for (const l of ics.split('\r\n')) assert(Buffer.byteLength(l) <= 75, `${g.slug}: línea larga`);
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, g.avisos.length);
  assert(!/(?<!\r)\n/.test(ics), 'saltos CRLF');
}
assert(calendario({ ...guias[0], avisos: [{ fecha: '2027-02-28', texto: 'a, b' }] }).includes('DTEND;VALUE=DATE:20270301'));
console.log('ok', guias.length, 'guías');
