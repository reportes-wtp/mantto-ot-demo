# MANTTO · Combustible — Demo

App para el operador de la cisterna: despacho de combustible por equipo, stock de la cisterna, registro diario en PDF y KPIs de ratios.

- **⛽ Despacho:** equipo, horómetro/km, galones, operador y foto del horómetro (obligatoria). Valida lectura menor a la anterior, galones sobre la capacidad del tanque y stock insuficiente. Muestra el ratio de ese abastecimiento contra el esperado.
- **🛢 Stock:** stock teórico de la cisterna, ingresos (recargas con guía/vale) y medición por varillaje con su diferencia.
- **📄 Reporte:** registro diario de despacho en PDF (tabla, control de stock, firmas y fotos de horómetros).
- **📊 KPIs:** galones, costo, costo por consumo excesivo, ratio real vs esperado por equipo (gal/h y km/gal), consumo diario y diferencias de varillaje.

Todas las horas van en bloques de 30 minutos.

## Configuración
Todo se cambia en `config.js`: empresa, precio del galón, cisternas (capacidad y stock inicial), despachadores, frentes y equipos (unidad, ratio esperado y capacidad del tanque).

## Base de datos real (Google Sheets)
1. Crear un Google Sheets (zona horaria Lima) y pegar `CODIGO_APPS_SCRIPT.txt` en Extensiones → Apps Script.
2. Ejecutar una vez **CONFIGURAR**.
3. Implementar como aplicación web (Ejecutar como: Yo · Acceso: Cualquier persona) y pegar la URL `/exec` en `config.js` → `backend: { tipo: 'google', url: '…' }`.

Hojas: DESPACHOS, INGRESOS, MEDICIONES y MASTER (opcional; si tiene equipos, reemplaza a los de config.js). Fotos en Drive, carpeta COMBUSTIBLE_FOTOS. Sin señal, los registros quedan en cola y se envían solos.

## v1.4 · corrección con trazabilidad, alertas inmediatas y QR
- **Corregir despacho:** en "Despachos de hoy" → Corregir. Pide el motivo y quién corrige; guarda el valor anterior y el nuevo (hoja HISTORIAL). El despacho queda marcado "✎ corregido" y la corrección sale en el PDF y en KPIs → Correcciones.
- **Alertas inmediatas:** si un despacho consume más de `alertaRatio` (20 %) sobre el ratio esperado, o el varillaje da un faltante mayor a `faltanteVarillaje` (20 gal), se envía un correo a `CORREO_SUPERVISOR` (Apps Script) y queda en la hoja ALERTAS.
- **QR por equipo:** Reporte → Stickers QR (PDF A4, 12 por hoja). En el despacho, el botón 📷 QR lee el sticker y llena el código. Con la cámara del celular, el QR abre la app con el equipo ya elegido.
- Al actualizar el Apps Script: pegar el código nuevo, llenar `CORREO_SUPERVISOR`, ejecutar CONFIGURAR (crea HISTORIAL y ALERTAS) y publicar una nueva versión.
