/* =====================================================================
   CONFIGURACIÓN DE LA APP DE ÓRDENES DE TRABAJO
   Para cada empresa o proyecto solo se cambia ESTE archivo
   (y el logo.png). No hace falta tocar index.html.
   ===================================================================== */
window.CFG = {
  // --- Identidad ---
  empresa: 'MANTTO · DEMO',            // sale en la app y en el PDF
  proyecto: 'PROYECTO DEMO',           // sale debajo del título
  logo: 'logo.png',                    // logo principal (izquierda del PDF). Vacío = sin logo
  logo2: '',                           // segundo logo opcional (derecha del PDF), ej. del cliente
  color: '#1f6f8b',                    // color principal de la app

  // --- Dónde se guardan las OT ---
  // 'demo'      : se guardan solo en el celular (para mostrar la app)
  // 'google'    : Google Sheets + Drive (Apps Script). Pegar la URL que termina en /exec
  // 'microsoft' : Excel en OneDrive/SharePoint vía Power Automate. Pegar la URL del flujo HTTP
  backend: { tipo: 'demo', url: '' },
  // App de pre-uso: la OT lista sus avisos de falla y los actualiza al guardarse.
  // En modo demo lee los avisos del demo de pre-uso abierto en este mismo celular.
  preuso: { url: '', clave: '' },

  // --- Para los KPIs ---
  horasTurno: 10,                      // horas de tareo por turno de cada trabajador (demo)
  turnos: [10, 12],                    // horas de turno que puede elegir el mecánico al cerrar su turno
  inicioTurno: '07:00',                // hora de inicio por defecto del turno
  horaRefrigerio: '12:00',             // hora en que empieza el refrigerio
  refrigerio: 1,                       // horas de refrigerio por turno (se descuentan solas del tareo)
  metaJustificado: 0.95,               // meta: (OT + tiempo no productivo + refrigerio) / tareo
  tiposIndirectos: ['TRASLADO', 'CHARLA / ATS / PERMISOS', 'ESPERA DE REPUESTO', 'ESPERA DE EQUIPO', 'SIN INTERVENCIÓN (DISPONIBLE)', 'CAPACITACIÓN', 'ORDEN Y LIMPIEZA'],
  horasDia: 10,                        // horas programadas por día de cada equipo (para DM y MTBF)
  metaDM: 0.85,                        // meta de disponibilidad mecánica
  tarifaHH: 35,                        // costo de 1 hora hombre (para el costo de mano de obra)
  hhSemana: 0,                         // HH disponibles por semana del taller (0 = técnicos × 48 h)
  ventanaPM: [-3, 7],                  // un PM se cuenta cumplido si se hace entre 3 días antes y 7 días después
  // Programa de preventivos: en la base va en la hoja PROGRAMA (CODIGO, PM, FECHA).
  // En modo demo se arma solo: un PM cada 'cadaDias' por equipo.
  programaDemo: { cadaDias: 30 },

  // --- Listas ---
  // Criterio para KPIs: PREVENTIVO/PREDICTIVO = parada programada (cambio de llanta por bajo remanente = PREDICTIVO);
  // CORRECTIVO no programado = falla (relleno por fuga = CORRECTIVO); DAÑO OPERACIONAL = mala operación o accidente.
  // ENGRASE, RELLENO, INSPECCION y LAVADO salen por defecto como "no paró en horas de operación" (no afectan la DM).
  tipos: ['PREVENTIVO', 'CORRECTIVO', 'DAÑO OPERACIONAL', 'PREDICTIVO', 'INSPECCION', 'ENGRASE', 'RELLENO DE NIVELES', 'LAVADO', 'OTRO'],
  frentes: ['TALLER', 'FRENTE NORTE', 'FRENTE SUR', 'CANTERA', 'PLANTA'],
  supervisores: ['CARLOS RAMIREZ – SUPERVISOR DE MANTENIMIENTO', 'LUIS TORRES – JEFE DE TALLER', 'ANA QUISPE – PLANNER'],
  tecnicos: [ // [nombre, cargo, código]
    ['JORGE MENDOZA', 'MECÁNICO', 'MEC-01'], ['PEDRO SALAZAR', 'MECÁNICO', 'MEC-02'], ['RAUL HUAMAN', 'AYUDANTE MECÁNICO', 'AYU-01'],
    ['MIGUEL CASTRO', 'ELECTRICISTA', 'ELE-01'], ['FREDDY LEON', 'SOLDADOR', 'SOL-01']
  ],
  sistemas: {
    'MOTOR': ['BOMBA DE AGUA', 'TURBO', 'INYECTORES', 'RADIADOR', 'ALTERNADOR', 'ARRANCADOR', 'FILTROS', 'FAJAS'],
    'TREN DE FUERZA / TRANSMISION': ['TRANSMISION', 'CONVERTIDOR', 'DIFERENCIAL', 'MANDOS FINALES', 'CARDAN'],
    'SISTEMA HIDRAULICO': ['BOMBA HIDRAULICA', 'CILINDRO', 'MANGUERA', 'VALVULA DE CONTROL', 'MOTOR HIDRAULICO'],
    'SISTEMA ELECTRICO': ['BATERIA', 'CABLEADO', 'LUCES', 'SENSOR', 'TABLERO', 'FUSIBLES'],
    'FRENOS': ['PASTILLAS / ZAPATAS', 'DISCO / TAMBOR', 'CAMARA DE AIRE', 'VALVULA DE FRENO'],
    'DIRECCION': ['BOMBA DE DIRECCION', 'CAJA DE DIRECCION', 'TERMINALES'],
    'TREN DE RODAJE / NEUMATICOS': ['NEUMATICO', 'ARO', 'ORUGA', 'RODILLOS', 'SPROCKET'],
    'ESTRUCTURA / CHASIS': ['CHASIS', 'PLUMA / BRAZO', 'LAMPON / CUCHARON', 'CABINA'],
    'AIRE ACONDICIONADO': ['COMPRESOR A/C', 'CONDENSADOR', 'EVAPORADOR'],
    'ACCESORIOS / SEGURIDAD': ['EXTINTOR', 'ALARMA DE RETROCESO', 'CIRCULINA', 'CINTURON', 'ESPEJOS'],
    'OTRO': []
  },
  modosFalla: ['DESGASTE', 'FUGA', 'ROTURA / FRACTURA', 'RECALENTAMIENTO', 'FALLA ELECTRICA', 'DESAJUSTE / AFLOJAMIENTO',
               'OBSTRUCCION / CONTAMINACION', 'CORROSION', 'RUIDO / VIBRACION', 'NO ENCIENDE / NO FUNCIONA', 'FALTANTE / INCOMPLETO', 'OTRO'],
  causasRaiz: ['DESGASTE NORMAL (FIN DE VIDA UTIL)', 'FALTA O DEFICIENCIA DE MANTENIMIENTO', 'OPERACION INCORRECTA',
               'CONDICIONES DE TRABAJO SEVERAS', 'DEFECTO DE FABRICA / MONTAJE', 'REPUESTO DE MALA CALIDAD',
               'ACCIDENTE / GOLPE', 'OTRO'],

  // --- Materiales: catálogo con precio para el costeo ---
  // [descripción, unidad, N° de parte, precio unitario]. Si un material no está aquí, igual se registra (sin costo).
  moneda: 'S/',
  unidades: ['UND', 'GLN', 'LT', 'KG', 'M', 'M2', 'PAR', 'JGO', 'KIT', 'CJA', 'RLL', 'BLS', 'PZA'],
  materiales: [
    ['ACEITE MOTOR 15W40', 'GLN', '', 85],
    ['ACEITE HIDRAULICO ISO 68', 'GLN', '', 70],
    ['ACEITE TRANSMISION 30W', 'GLN', '', 80],
    ['GRASA MULTIPROPOSITO EP2', 'KG', '', 22],
    ['REFRIGERANTE 50/50', 'GLN', '', 45],
    ['FILTRO DE ACEITE MOTOR', 'UND', '1R-0750', 95],
    ['FILTRO DE COMBUSTIBLE', 'UND', '1R-0762', 110],
    ['FILTRO DE AIRE PRIMARIO', 'UND', '6I-2501', 240],
    ['FILTRO HIDRAULICO', 'UND', '1G-8878', 180],
    ['TRAPO INDUSTRIAL', 'KG', '', 8],
    ['DESENGRASANTE', 'GLN', '', 35],
    ['BOMBA DE AGUA', 'UND', '', 1450],
    ['FAJA DEL ALTERNADOR', 'UND', '', 120],
    ['MANGUERA HIDRAULICA 1/2"', 'M', '', 65],
    ['PASTILLAS DE FRENO', 'JGO', '', 380]
  ],

  // --- Equipos (si la base no tiene hoja MASTER, se usa esta lista) ---
  // [equipo, N° de bien / código, placa, serie, marca, modelo]
  equipos: [   // los mismos equipos del demo de pre-uso, para que las dos apps conversen
    ['CARGADOR FRONTAL', 'CF-01', '', '', 'CATERPILLAR', '950'],
    ['EXCAVADORA', 'EX-01', '', '', 'CATERPILLAR', '326'],
    ['EXCAVADORA', 'EX-02', '', '', 'KOMATSU', 'PC210'],
    ['MINI EXCAVADORA', 'EX-03', '', '', 'KUBOTA', 'KX080'],
    ['MOTONIVELADORA', 'MN-01', '', '', 'CATERPILLAR', '140'],
    ['RETROEXCAVADORA', 'RT-01', '', '', 'CATERPILLAR', '420'],
    ['TRACTOR DE ORUGAS', 'TR-01', '', '', 'CATERPILLAR', 'D6'],
    ['MINICARGADOR', 'MC-01', '', '', 'BOBCAT', 'S650'],
    ['RODILLO VIBRATORIO', 'RD-01', '', '', 'CATERPILLAR', 'CS11'],
    ['RODILLO BERMERO', 'RD-02', '', '', 'DYNAPAC', 'CC1200'],
    ['CAMIÓN VOLQUETE', 'VQ-01', 'ABC-101', '', 'MERCEDES BENZ', 'AROCS'],
    ['CAMIÓN VOLQUETE', 'VQ-02', 'ABC-102', '', 'MERCEDES BENZ', 'AROCS'],
    ['CAMIÓN VOLQUETE', 'VQ-03', 'ABC-103', '', 'VOLVO', 'FMX'],
    ['CISTERNA DE AGUA', 'CS-01', 'ABC-201', '', 'MERCEDES BENZ', 'ATEGO'],
    ['CISTERNA DE COMBUSTIBLE', 'CC-01', 'ABC-301', '', 'VOLKSWAGEN', '17.210'],
    ['CAMIÓN LUBRICADOR', 'CL-01', 'ABC-302', '', 'VOLVO', 'FM'],
    ['CAMIÓN 3/4', 'CB-01', 'ABC-601', '', 'HINO', '300'],
    ['CAMIÓN RAMPLA', 'CR-01', 'ABC-701', '', 'VOLVO', 'FH'],
    ['CAMIÓN CAMA BAJA', 'CA-01', 'ABC-702', '', 'SCANIA', 'R500'],
    ['CAMIÓN PLUMA ARTICULADO', 'CG-01', 'ABC-801', '', 'HINO', '500 + PALFINGER'],
    ['CAMIÓN PLUMA RAMPLA', 'CG-02', 'ABC-802', '', 'VOLVO', 'FMX'],
    ['CAMIONETA', 'CM-01', 'ABC-401', '', 'TOYOTA', 'HILUX'],
    ['CAMIONETA', 'CM-02', 'ABC-402', '', 'TOYOTA', 'HILUX'],
    ['MINIBÚS', 'MB-01', 'ABC-501', '', 'TOYOTA', 'HIACE'],
    ['MONTACARGA', 'MT-01', '', '', 'TOYOTA', '8FD30'],
    ['MANIPULADOR TELESCÓPICO', 'GT-01', '', '', 'JCB', '535-125'],
    ['GRÚA HIDRÁULICA TELESCÓPICA', 'GH-01', '', '', 'LIEBHERR', 'LTM 1100'],
    ['GRÚA TORRE', 'GR-01', '', '', 'POTAIN', 'MDT 219'],
    ['MANLIFT', 'ML-01', '', '', 'GENIE', 'S-65'],
    ['PLATAFORMA TIJERA', 'PT-01', '', '', 'SKYJACK', 'SJ4632'],
    ['GRUPO ELECTRÓGENO', 'GE-01', '', '', 'CUMMINS', 'C150'],
    ['TORRE DE ILUMINACIÓN', 'TI-01', '', '', 'ATLAS COPCO', 'HILIGHT H6'],
    ['VACUUM LIFT', 'VL-01', '', '', 'VACUWORX', 'PH1'],
    ['MODULAR TRAILER', 'MD-01', '', '', 'GOLDHOFER', 'PST/SL-E'],
    ['MODULAR PPU', 'MD-02', '', '', 'GOLDHOFER', 'PPU 280'],
    ['WINCHE HIDRÁULICO', 'WH-01', '', '', 'TESMEC', 'AR400'],
    ['FRENO HIDRÁULICO', 'FH-01', '', '', 'TESMEC', 'FRS400'],
    ['PORTABOBINA', 'PB-01', '', '', 'TESMEC', 'PB-5'],
    ['MOTOSOLDADORA', 'MS-01', '', '', 'LINCOLN', 'VANTAGE 500'],
    ['COMPRESOR', 'CP-01', '', '', 'ATLAS COPCO', 'XAS 185']
  ]
};

/* Programa de PM de ejemplo (solo modo demo). No hace falta tocarlo. */
window.CFG_PROG_DEMO = function () {
  const C = window.CFG, out = [], hoy = new Date(), cada = (C.programaDemo && C.programaDemo.cadaDias) || 30;
  const ini = new Date(hoy.getFullYear(), hoy.getMonth() - 5, 1);
  (C.equipos || []).forEach((e, i) => {
    for (let d = new Date(ini.getTime() + (i * 2) * 864e5); d <= new Date(hoy.getTime() + 60 * 864e5); d = new Date(d.getTime() + cada * 864e5)) {
      const f = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      out.push({ id: 'PM-' + e[1] + '-' + f, bien: e[1], equipo: e[0], pm: 'PM ' + (cada * 10) + ' H', fecha: f });
    }
  });
  return out;
};
