// Única fuente de datos de las guías. Regla: `confirmado: true` solo con fuente oficial del ejercicio indicado.
export const SITIO = 'https://propiedadespremier.com';
export const VERIFICADO = '2026-12-29';
export const VERIFICA = 'Verifica con tu municipio';

export interface Descuento { periodo: string; beneficio: string; condicion: string; confirmado: boolean }
export interface Guia {
  slug: string; ciudad: string; estado: string; resumen: string;
  clave: string; dondeClave: string; portal: string; portalNombre: string;
  descuentos: Descuento[]; pasos: string[]; notas: string[];
  avisos: { fecha: string; texto: string }[]; // YYYY-MM-DD, día completo
  fuentes: { nombre: string; url: string }[];
}

export const guias: Guia[] = [
  {
    slug: 'cdmx', ciudad: 'Ciudad de México', estado: 'CDMX',
    resumen: '10% de descuento en enero y 7% en febrero si pagas el año completo y estás al corriente.',
    clave: 'Cuenta predial (12 dígitos)',
    dondeClave: 'Está en tu boleta predial. La Secretaría de Finanzas también ofrece la reimpresión de la boleta en su sitio.',
    portal: 'https://ovica.finanzas.cdmx.gob.mx/adeudos', portalNombre: 'Oficina Virtual del Catastro',
    descuentos: [
      { periodo: 'Enero de 2027', beneficio: '10%', condicion: 'Pago anual anticipado y estar al corriente', confirmado: true },
      { periodo: 'Febrero de 2027', beneficio: '7%', condicion: 'Pago anual anticipado y estar al corriente', confirmado: true },
      { periodo: 'Con adeudos anteriores', beneficio: VERIFICA, condicion: 'Consulta tu caso con la Tesorería', confirmado: false },
    ],
    pasos: [
      'Ten a la mano tu número de cuenta predial.',
      'Entra a la Oficina Virtual del Catastro y consulta tu adeudo.',
      'Revisa que el descuento aparezca antes de pagar y obtén el formato de pago.',
      'Usa uno de los medios de pago que muestre la Tesorería para tu cuenta.',
      'Guarda el comprobante y vuelve a consultar el saldo antes de repetir un pago.',
    ],
    notas: ['Hay beneficios para personas adultas mayores, pensionadas, jubiladas, madres solteras y personas con discapacidad. Verifica los requisitos con la Secretaría de Finanzas.'],
    avisos: [
      { fecha: '2027-01-25', texto: 'Revisa si te corresponde el 10% por pago anual de enero' },
      { fecha: '2027-02-22', texto: 'Revisa si te corresponde el 7% por pago anual de febrero' },
    ],
    fuentes: [
      { nombre: 'Congreso CDMX, boletín 369: aprobación del Código Fiscal 2027', url: 'https://www.congresocdmx.gob.mx/media/documentos/26f9e66ea0fdded7e702235080da0f596ed4df5a.pdf' },
      { nombre: 'Secretaría de Finanzas: Paquete Económico 2027', url: 'https://www.finanzas.cdmx.gob.mx/comunicacion/noticias/proyecto-paquete-economico-2027' },
      { nombre: 'Secretaría de Finanzas: reimpresión de boleta predial', url: 'https://www.finanzas.cdmx.gob.mx/catastro/reimpresion-de-boleta-predial' },
      { nombre: 'Oficina Virtual del Catastro', url: 'https://ovica.finanzas.cdmx.gob.mx/' },
    ],
  },
  {
    slug: 'guadalajara', ciudad: 'Guadalajara', estado: 'Jalisco',
    resumen: 'Consulta el saldo con tu cuenta predial. Falta confirmar el porcentaje y la vigencia del descuento de 2027.',
    clave: 'Número de cuenta predial', dondeClave: 'Viene en tu recibo de predial.',
    portal: 'https://pagos.guadalajara.gob.mx/#/consulta', portalNombre: 'Pagos Guadalajara',
    descuentos: [{ periodo: 'Ejercicio 2027', beneficio: VERIFICA, condicion: 'No encontramos porcentaje ni fechas oficiales para 2027', confirmado: false }],
    pasos: [
      'Busca tu número de cuenta predial en el recibo.',
      'Entra al portal de pagos de Guadalajara y consulta tu adeudo.',
      'Confirma si aplica un descuento por pronto pago y hasta qué fecha.',
      'Si pagas en ventanilla, confirma primero los puntos de cobro habilitados para 2027.',
      'Descarga y guarda tu comprobante.',
    ],
    notas: ['El municipio menciona estar al corriente para acceder al beneficio. La guía de 2026 sirve para ubicar la cuenta y el portal. Sus fechas y descuentos corresponden a otro año.'],
    avisos: [{ fecha: '2027-01-08', texto: 'Consulta el descuento de pronto pago 2027 y su fecha límite en el portal oficial' }],
    fuentes: [
      { nombre: 'Gobierno de Guadalajara: regularización y predial 2027', url: 'https://guadalajara.gob.mx/noticia/extiende-guadalajara-descuentos-en-multas-y-recargos' },
      { nombre: 'Gobierno de Guadalajara: página de predial (edición 2026)', url: 'https://guadalajara.gob.mx/predial-2026/' },
    ],
  },
  {
    slug: 'zapopan', ciudad: 'Zapopan', estado: 'Jalisco',
    resumen: '10% de descuento por pagar el año completo del 1 de enero al 28 de febrero de 2027.',
    clave: 'Cuenta predial (10 dígitos) o CURT (31 dígitos)',
    dondeClave: 'La cuenta predial está en la parte superior derecha del recibo y comienza con 1114, 1133, 2114 o 2133.',
    portal: 'https://www.zapopan.gob.mx/v3/predial', portalNombre: 'Pago en línea Zapopan',
    descuentos: [
      { periodo: '1 de enero al 28 de febrero de 2027', beneficio: '10%', condicion: 'Pago anual anticipado en una sola exhibición', confirmado: true },
      { periodo: '1 de enero al 28 de febrero de 2027', beneficio: '7%', condicion: 'Pago anual con tarjeta de crédito a meses sin intereses', confirmado: true },
    ],
    pasos: [
      'Busca tu cuenta predial o CURT en el recibo.',
      'En el sitio municipal elige “Ir al pago de predial en línea” y busca tu predio. Si el sistema no abre, consulta las recaudadoras y horarios en las preguntas frecuentes.',
      'Elige el pago de los seis bimestres: pagar uno solo no da descuento.',
      'Verifica el descuento y paga.',
      'Descarga el recibo. Desde 2023 no se envía a domicilio.',
    ],
    notas: ['Hay descuentos por edad, discapacidad, pensión, jubilación o viudez. Verifica requisitos y topes con el municipio.'],
    avisos: [
      { fecha: '2027-01-11', texto: 'Compara el descuento de contado con el de meses sin intereses' },
      { fecha: '2027-02-22', texto: 'Última semana: el descuento de pronto pago termina el 28 de febrero' },
    ],
    fuentes: [{ nombre: 'Gobierno de Zapopan: preguntas frecuentes de predial, Ley de Ingresos 2027', url: 'https://www.zapopan.gob.mx/v3/preguntas-frecuentes-predial' }],
  },
  {
    slug: 'monterrey', ciudad: 'Monterrey', estado: 'Nuevo León',
    resumen: 'El municipio anuncia 15% hasta el 5 de febrero y 10% del 6 de febrero al 5 de marzo. El subsidio adicional en línea tiene requisitos propios.',
    clave: 'Expediente catastral (8 dígitos)',
    dondeClave: 'El portal municipal pide los 8 números, por ejemplo 09009009. Si no lo tienes, verifica con tu municipio.',
    portal: 'https://predial.monterrey.gob.mx/predial/', portalNombre: 'Predial Monterrey',
    descuentos: [
      { periodo: '1 de enero al 5 de febrero de 2027', beneficio: '15%', condicion: 'Pago de la anualidad 2027', confirmado: true },
      { periodo: '6 de febrero al 5 de marzo de 2027', beneficio: '10%', condicion: 'Pago de la anualidad 2027', confirmado: true },
      { periodo: 'Adicional en línea', beneficio: '+7.5%', condicion: 'Al corriente al cierre de 2026. Confirma la vigencia y el total con Tesorería', confirmado: true },
    ],
    pasos: [
      'Ten a la mano tu expediente catastral.',
      'Entra al portal oficial de predial y captura los 8 números.',
      'Revisa que aparezcan los descuentos que te corresponden.',
      'Si esperas un subsidio adicional y el portal no lo muestra, consulta a Tesorería antes de pagar.',
      'Guarda tu comprobante.',
    ],
    notas: [
      'Para llegar al máximo de 22.5%, el aviso municipal habla de pagar "antes del 31 de enero", aunque el 15% llega al 5 de febrero. No des por hecho que los dos beneficios se suman durante todo febrero.',
      'El municipio anunció tarifas especiales para algunos grupos. Verifica los requisitos en su aviso.',
    ],
    avisos: [
      { fecha: '2027-01-25', texto: 'Confirma si calificas para el subsidio adicional en línea antes del 31 de enero' },
      { fecha: '2027-02-01', texto: 'El descuento de 15% termina el 5 de febrero' },
      { fecha: '2027-03-01', texto: 'El descuento de 10% termina el 5 de marzo' },
    ],
    fuentes: [
      { nombre: 'Gobierno de Monterrey: descuentos de predial 2027 (28 dic 2026)', url: 'https://www.monterrey.gob.mx/noticias/tendr%C3%A1-monterrey-descuentos-de-hasta-225-en-el-predial-por-pronto-pago-y-tr%C3%A1mite-en-l%C3%ADnea/' },
      { nombre: 'Portal de predial de Monterrey', url: 'https://predial.monterrey.gob.mx/predial/' },
    ],
  },
  {
    slug: 'queretaro', ciudad: 'Querétaro', estado: 'Querétaro',
    resumen: 'El municipio propuso descuentos para enero y febrero. Consulta el importe vigente con tu clave catastral.',
    clave: 'Clave catastral', dondeClave: 'Busca la clave en un recibo anterior. Si no la identificas, consulta al municipio antes de pagar.',
    portal: 'https://www.municipiodequeretaro.gob.mx/pago-de-impuestos/', portalNombre: 'Pago de impuestos, Municipio de Querétaro',
    descuentos: [{ periodo: 'Ejercicio 2027', beneficio: VERIFICA, condicion: 'Confirma el porcentaje, el valor catastral aplicable y la fecha límite en Finanzas municipales', confirmado: false }],
    pasos: [
      'Ten a la mano tu clave catastral y una tarjeta.',
      'Entra a la sección de pago de impuestos del municipio y elige Predial.',
      'Captura tu clave. Si pagas por bimestre, selecciona el periodo final.',
      'Verifica el predio, los periodos y el descuento antes de pagar en línea.',
      'Descarga tu comprobante.',
    ],
    notas: ['El anuncio municipal describe un anteproyecto. No pudimos verificar los porcentajes en el texto final publicado.'],
    avisos: [
      { fecha: '2027-01-08', texto: 'Confirma tu descuento de enero en el portal oficial' },
      { fecha: '2027-01-25', texto: 'Consulta qué periodos cubre tu pago y si hay descuento vigente' },
    ],
    fuentes: [
      { nombre: 'Municipio de Querétaro: anteproyecto de Ley de Ingresos 2027', url: 'https://www.municipiodequeretaro.gob.mx/cero-incrementos-al-impuesto-predial-y-traslado-de-dominio-para-2027-felifer-macias/' },
      { nombre: 'Municipio de Querétaro: trámite de pago en línea', url: 'https://tramitesqro.municipiodequeretaro.gob.mx/cedula.php?id=TR-150200-091' },
    ],
  },
];

const compacta = (f: string) => f.replaceAll('-', '');
const diaSiguiente = (f: string) => new Date(Date.parse(`${f}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);
const escapa = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');

// RFC 5545: máximo 75 octetos por línea; la continuación empieza con un espacio.
function dobla(linea: string) {
  const enc = new TextEncoder();
  let salida = '', n = 0;
  for (const c of linea) {
    const b = enc.encode(c).length;
    if (n + b > 74) { salida += '\r\n '; n = 1; }
    salida += c; n += b;
  }
  return salida;
}

export function calendario(g: Guia) {
  const sello = `${compacta(VERIFICADO)}T000000Z`;
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Propiedades Premier//Predial//ES', 'CALSCALE:GREGORIAN',
    ...g.avisos.flatMap((a) => [
      'BEGIN:VEVENT', `UID:predial-${g.slug}-${a.fecha}@propiedadespremier.com`, `DTSTAMP:${sello}`,
      `DTSTART;VALUE=DATE:${compacta(a.fecha)}`, `DTEND;VALUE=DATE:${compacta(diaSiguiente(a.fecha))}`,
      `SUMMARY:${escapa(`Predial ${g.ciudad}: ${a.texto}`)}`,
      `DESCRIPTION:${escapa(`Portal oficial: ${g.portal}\nGuía: ${SITIO}/predial/${g.slug}/`)}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Predial', 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT',
    ]),
    'END:VCALENDAR',
  ].map(dobla).join('\r\n') + '\r\n';
}

export function enlaceGoogle(g: Guia, a: Guia['avisos'][number]) {
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE', text: `Predial ${g.ciudad}: ${a.texto}`,
    dates: `${compacta(a.fecha)}/${compacta(diaSiguiente(a.fecha))}`,
    details: `Portal oficial: ${g.portal}\nGuía: ${SITIO}/predial/${g.slug}/`,
  });
}

export const fechaLarga = (f: string) =>
  new Date(`${f}T12:00:00Z`).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
