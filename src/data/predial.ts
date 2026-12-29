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
      'Paga en línea, en la app Tesorería CDMX, en bancos o en tiendas autorizadas.',
      'Guarda tu comprobante. El sitio indica que el pago puede tardar dos días hábiles en verse reflejado.',
    ],
    notas: ['Hay beneficios para personas adultas mayores, pensionadas, jubiladas, madres solteras y personas con discapacidad. Verifica los requisitos con la Secretaría de Finanzas.'],
    avisos: [
      { fecha: '2027-01-25', texto: 'Última semana para pagar el año con 10% de descuento' },
      { fecha: '2027-02-22', texto: 'Última semana para pagar el año con 7% de descuento' },
    ],
    fuentes: [
      { nombre: 'Congreso CDMX, boletín 369: aprobación del Código Fiscal 2027', url: 'https://www.congresocdmx.gob.mx/media/documentos/26f9e66ea0fdded7e702235080da0f596ed4df5a.pdf' },
      { nombre: 'Secretaría de Finanzas: Paquete Económico 2027', url: 'https://www.finanzas.cdmx.gob.mx/comunicacion/noticias/proyecto-paquete-economico-2027' },
      { nombre: 'Secretaría de Finanzas: reimpresión de boleta predial', url: 'https://www.finanzas.cdmx.gob.mx/catastro/reimpresion-de-boleta-predial' },
      { nombre: 'Oficina Virtual del Catastro', url: 'https://ovica.finanzas.cdmx.gob.mx/' },
      { nombre: 'Secretaría de Finanzas: dónde se puede pagar', url: 'https://www.finanzas.cdmx.gob.mx/comunicacion/noticias/beneficios-fiscales-2026' },
    ],
  },
  {
    slug: 'guadalajara', ciudad: 'Guadalajara', estado: 'Jalisco',
    resumen: 'Cómo consultar y pagar. El descuento 2027 aún no aparece en una fuente oficial que hayamos podido confirmar.',
    clave: 'Número de cuenta predial', dondeClave: 'Viene en tu recibo de predial.',
    portal: 'https://pagos.guadalajara.gob.mx/#/consulta', portalNombre: 'Pagos Guadalajara',
    descuentos: [{ periodo: 'Ejercicio 2027', beneficio: VERIFICA, condicion: 'No encontramos porcentaje ni fechas oficiales para 2027', confirmado: false }],
    pasos: [
      'Busca tu número de cuenta predial en el recibo.',
      'Entra al portal de pagos de Guadalajara y consulta tu adeudo.',
      'Confirma si aplica un descuento por pronto pago y hasta qué fecha.',
      'Paga en línea, en una recaudadora o en un banco autorizado.',
      'Descarga y guarda tu comprobante.',
    ],
    notas: ['El municipio sí informó que estar al corriente permite acceder al descuento por pronto pago del predial 2027, sin publicar ahí el porcentaje.'],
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
    portal: 'https://pagos.zapopan.gob.mx/PagoEnLineaZap/', portalNombre: 'Pago en línea Zapopan',
    descuentos: [
      { periodo: '1 de enero al 28 de febrero de 2027', beneficio: '10%', condicion: 'Pago anual anticipado en una sola exhibición', confirmado: true },
      { periodo: '1 de enero al 28 de febrero de 2027', beneficio: '7%', condicion: 'Pago anual con tarjeta de crédito a meses sin intereses', confirmado: true },
    ],
    pasos: [
      'Busca tu cuenta predial o CURT en el recibo.',
      'Entra al portal oficial y busca tu predio. También puedes buscar por titular o domicilio.',
      'Elige el pago de los seis bimestres: pagar uno solo no da descuento.',
      'Verifica el descuento y paga.',
      'Descarga el recibo. Desde 2023 no se envía a domicilio.',
    ],
    notas: ['Hay descuentos por edad, discapacidad, pensión, jubilación o viudez. Verifica requisitos y topes con el municipio.'],
    avisos: [
      { fecha: '2027-01-11', texto: 'Ya puedes pagar el año con descuento de pronto pago' },
      { fecha: '2027-02-22', texto: 'Última semana: el descuento de pronto pago termina el 28 de febrero' },
    ],
    fuentes: [{ nombre: 'Gobierno de Zapopan: preguntas frecuentes de predial, Ley de Ingresos 2027', url: 'https://www.zapopan.gob.mx/v3/preguntas-frecuentes-predial' }],
  },
  {
    slug: 'monterrey', ciudad: 'Monterrey', estado: 'Nuevo León',
    resumen: '15% hasta el 5 de febrero y 10% hasta el 5 de marzo de 2027, más 7.5% por pagar en línea si estabas al corriente.',
    clave: 'Expediente catastral (8 dígitos)',
    dondeClave: 'El portal municipal pide los 8 números, por ejemplo 09009009. Si no lo tienes, verifica con tu municipio.',
    portal: 'https://predial.monterrey.gob.mx/predial/', portalNombre: 'Predial Monterrey',
    descuentos: [
      { periodo: '1 de enero al 5 de febrero de 2027', beneficio: '15%', condicion: 'Pago de la anualidad 2027', confirmado: true },
      { periodo: '6 de febrero al 5 de marzo de 2027', beneficio: '10%', condicion: 'Pago de la anualidad 2027', confirmado: true },
      { periodo: 'Adicional', beneficio: '+7.5%', condicion: 'Pagar en el portal oficial y haber estado al corriente al término de 2026', confirmado: true },
    ],
    pasos: [
      'Ten a la mano tu expediente catastral.',
      'Entra al portal oficial de predial y captura los 8 números.',
      'Revisa que aparezcan los descuentos que te corresponden.',
      'Paga en línea para poder recibir el 7.5% adicional.',
      'Guarda tu comprobante.',
    ],
    notas: [
      'Para llegar al máximo de 22.5%, el aviso municipal habla de pagar "antes del 31 de enero", aunque el 15% llega al 5 de febrero. Si puedes, paga antes del 31 de enero.',
      'El municipio anunció tarifas especiales para algunos grupos. Verifica los requisitos en su aviso.',
    ],
    avisos: [
      { fecha: '2027-01-25', texto: 'Paga antes del 31 de enero para buscar el descuento máximo de 22.5%' },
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
    resumen: 'El municipio anunció descuentos en enero y febrero de 2027. Confirma el tuyo antes de pagar.',
    clave: 'Clave catastral (15 dígitos)', dondeClave: 'Si no la tienes, verifica con tu municipio.',
    portal: 'https://www.municipiodequeretaro.gob.mx/pago-de-impuestos/', portalNombre: 'Pago de impuestos, Municipio de Querétaro',
    descuentos: [
      { periodo: 'Enero de 2027', beneficio: '20% anunciado', condicion: `Valor menor a 2.4 millones de pesos. ${VERIFICA}`, confirmado: false },
      { periodo: 'Enero de 2027', beneficio: '12% anunciado', condicion: `Valor superior a 2.4 millones de pesos. ${VERIFICA}`, confirmado: false },
      { periodo: 'Febrero de 2027', beneficio: '12% u 8% anunciado', condicion: `12% si vale menos de 2.4 millones; 8% si vale más. ${VERIFICA}`, confirmado: false },
    ],
    pasos: [
      'Ten a la mano tu clave catastral y una tarjeta.',
      'Entra a la sección de pago de impuestos del municipio y elige Predial.',
      'Captura tu clave y confirma el descuento que aparece.',
      'Paga en línea u obtén tu línea de captura.',
      'Descarga tu comprobante.',
    ],
    notas: ['Las cifras vienen del anteproyecto municipal. La Legislatura aprobó la Ley de Ingresos 2027 del municipio, pero no pudimos revisar el texto final publicado.'],
    avisos: [
      { fecha: '2027-01-08', texto: 'Confirma tu descuento de enero en el portal oficial' },
      { fecha: '2027-01-25', texto: 'Última semana de enero: verifica tu descuento y paga' },
    ],
    fuentes: [
      { nombre: 'Municipio de Querétaro: anteproyecto de Ley de Ingresos 2027', url: 'https://www.municipiodequeretaro.gob.mx/cero-incrementos-al-impuesto-predial-y-traslado-de-dominio-para-2027-felifer-macias/' },
      { nombre: 'Legislatura de Querétaro: aprobación de leyes de ingresos 2027', url: 'http://legislaturaqueretaro.gob.mx/aprueba-lxi-legislatura-presupuesto-de-egresos-y-ley-de-ingresos-del-estado-asi-como-la-miscelanea-fiscal-para-el-ejercicio-fiscal-2027/' },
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
