# MANTTO · OT — Demo

App de Órdenes de Trabajo para mantenimiento de equipos: OT con fotos y firmas en un solo PDF y dashboard de KPIs (DM, MTTR, MTBF, % preventivo, Pareto de fallas, backlog).

- App: https://reportes-wtp.github.io/mantto-ot-demo/
- KPIs: misma app, pestaña 📊 KPIs (o https://reportes-wtp.github.io/mantto-ot-demo/#kpis)

Modo demo: las OT se guardan solo en el celular de quien la usa y el dashboard muestra datos de ejemplo.

## Base de datos real (Google Sheets)

1. Crear un Google Sheets, poner la zona horaria de Lima y pegar `CODIGO_APPS_SCRIPT.txt` en Extensiones → Apps Script.
2. Completar arriba del código: `CORREO_SUPERVISOR` (correo del resumen diario) y `APP_URL`.
3. Ejecutar una vez **CONFIGURAR** (crea las hojas y programa el correo de las 7:00).
4. Implementar como aplicación web (Ejecutar como: Yo · Acceso: Cualquier persona) y pegar la URL `/exec` en `config.js` → `backend: { tipo: 'google', url: '…' }`.

Hojas: **OT**, **MATERIALES**, **MASTER** (equipos), **PROGRAMA** (PM), **INDIRECTOS** (tiempo no productivo), **TURNOS** (turnos cerrados) y **TAREO** (pegar a diario: FECHA, TRABAJADOR, HORAS).

## Tareo y cierre de turno

- Cada técnico elige una vez **"Este celular es de"**.
- **⏱ Tiempo no productivo**: traslado, charla/ATS, esperas, sin intervención, capacitación, orden y limpieza.
- **🕔 Cerrar mi turno**: muestra la línea del día; los huecos se llenan con una OT o con tiempo no productivo. No se cierra hasta completar las horas del turno (10 o 12 h).
- Con un turno anterior sin cerrar, el técnico **no puede generar OT nuevas**.
- Todas las horas van en bloques de 30 minutos.
- Dashboard → **Tareo**: tiempo justificado, horas sin justificar, utilización de mano de obra y turnos sin cerrar.
- Correo diario 7:00 al supervisor con los turnos sin cerrar y las horas sin justificar del día anterior.
