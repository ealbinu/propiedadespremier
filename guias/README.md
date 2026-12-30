# Guías estáticas

El Worker propiedadespremier-guias solo sirve /predial/* y /luz/* en propiedadespremier.com. La app conserva inicio, cuentas, API, robots y sitemap. Sin acceso al backend, no desplegar la app. Workers Builds está conectado a main. Usar [skip ci] en commits exclusivos de esta entrega y comprobar que la compilación automática se omite.

## Publicación

Desde la raíz con Node 26 y dependencias del lockfile, ejecutar en orden.

```sh
node scripts/check-guias.mjs
npm run build
node guias/empaquetar.mjs
npx wrangler dev --config guias/wrangler.jsonc --local --port 8816
```

En otra terminal, ejecutar `node guias/verificar.mjs`. Confirmar la cuenta ealbinu y la zona, guardar las rutas y versión anteriores y comprobar que no hay conflictos. Seleccionar la cuenta mediante CLOUDFLARE_ACCOUNT_ID fuera del repo. No editar DNS.

```sh
npx wrangler deploy --config guias/wrangler.jsonc --dry-run
npx wrangler deploy --config guias/wrangler.jsonc
node guias/verificar.mjs --produccion
```

El paquete solo incluye páginas, calendarios y recursos locales permitidos. El verificador compara bytes, cabeceras y respuesta 404. Revisar también inicio, login, redirecciones privadas y sitemap sin sesión. Para revertir el primer despliegue, retirar únicamente las dos rutas del Worker de guías y verificar que responde la app previa. En actualizaciones posteriores restaurar la versión anterior del Worker de guías.

## Criterio editorial

Revisar el ejercicio y la fuente municipal antes de cambiar porcentajes, fechas o avisos. El 29 de diciembre de 2026 se cotejaron CDMX, Zapopan y Monterrey con anuncios oficiales. Guadalajara y Querétaro quedan sin porcentajes confirmados. El acceso directo al cobro de Zapopan devolvió 500 durante la revisión, por lo que se enlaza la página municipal de predial con opciones alternativas. Los eventos son sugerencias locales sin sincronización ni envíos por correo.
