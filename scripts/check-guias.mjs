// node scripts/check-guias.mjs — datos y calendarios de las guías
import assert from 'node:assert/strict';
import { guias, calendario, enlaceGoogle, VERIFICA } from '../src/data/predial.ts';

assert.equal(new Set(guias.map(g => g.slug)).size, 5);
for (const g of guias) {
  assert(g.fuentes.length && g.avisos.length && g.pasos.length, g.slug);
  for (const url of [g.portal, ...g.fuentes.map(f => f.url)]) {
    assert.equal(new URL(url).protocol, 'https:');
    assert.match(new URL(url).hostname, /\.gob\.mx$/, g.slug);
  }
  for (const d of g.descuentos)
    assert(d.confirmado || `${d.beneficio} ${d.condicion}`.includes(VERIFICA), `${g.slug}: cifra sin advertencia`);
  const ics = calendario(g);
  const eventos = ics.replaceAll('\r\n ', '');
  assert.equal(new Set(g.avisos.map(a => a.fecha)).size, g.avisos.length);
  assert.equal(ics.match(/BEGIN:VALARM/g)?.length, g.avisos.length);
  for (const aviso of g.avisos) {
    const fecha = aviso.fecha.replaceAll('-', '');
    assert.equal(new Date(aviso.fecha).toISOString().slice(0, 10), aviso.fecha);
    assert(eventos.includes('DTSTART;VALUE=DATE:' + fecha));
    assert(!aviso.texto.includes('%') || g.descuentos.some(d => d.confirmado && aviso.texto.includes(d.beneficio)), g.slug);
    const url = new URL(enlaceGoogle(g, aviso));
    assert.equal(url.origin, 'https://calendar.google.com');
    assert.equal(url.searchParams.get('dates').split('/')[0], fecha);
    assert(url.searchParams.get('details').includes(g.portal));
  }
  for (const l of ics.split('\r\n')) assert(Buffer.byteLength(l) <= 75, `${g.slug}: línea larga`);
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, g.avisos.length);
  assert(!/(?<!\r)\n/.test(ics), 'saltos CRLF');
}
assert(calendario({ ...guias[0], avisos: [{ fecha: '2027-02-28', texto: 'a, b' }] }).includes('DTEND;VALUE=DATE:20270301'));
console.log('ok', guias.length, 'guías');
