/* ============================================================
   CONFIGURACIÓN DE LA APP DE COMBUSTIBLE
   Para cada empresa o proyecto solo se cambia ESTE archivo
   (y el logo.png). No hace falta tocar index.html.
   ============================================================ */
window.CFG = {
  empresa: 'MANTTO · DEMO',            // sale en la app y en el PDF
  proyecto: 'PROYECTO DEMO',
  cliente: 'CLIENTE DEMO',
  // Encabezado del formato impreso (Registro de Combustible)
  formato: { codigo: 'REG-COMB-001', version: '001', fecha: '16 de marzo 2026' },
  turnoDia: ['06:00', '18:00'],         // de esta hora a esta hora es turno DÍA; el resto, NOCHE
  logo: 'logo.png',
  // 'demo'   : los datos quedan en el celular (para mostrar la app)
  // 'google' : Google Sheets + Drive. Pegar la URL de la aplicación web que termina en /exec
  backend: { tipo: 'demo', url: '' },

  moneda: 'S/',
  precioGalon: 18.5,                   // precio por galón (para costos)
  toleranciaRatio: 0.10,               // desviación permitida antes de marcar en rojo (10 %)
  alertaRatio: 0.20,                    // correo inmediato al supervisor si un despacho consume más de 20 % sobre el ratio esperado
  faltanteVarillaje: 20,                // correo inmediato si el varillaje da un faltante mayor a estos galones

  // Cisternas que despachan: código, nombre, capacidad (gal) y stock inicial
  cisternas: [
    { codigo: 'CC-01', nombre: 'CISTERNA DE COMBUSTIBLE CC-01', marca: 'VOLKSWAGEN', modelo: '17.210', capacidad: 2500, stockInicial: 1800 }
  ],
  // Operador de la cisterna y ayudantes
  // Operador de la cisterna: nombre y fotocheck / DNI
  despachadores: [['LUIS QUISPE', '45871236'], ['CARLOS RAMOS', '41236587']],
  areas: ['MANTENIMIENTO', 'MOVIMIENTO DE TIERRAS', 'OBRAS CIVILES'],
  // sugerencias para 'Ubicación exacta' (se puede escribir otra)
  frentes: ['CANTERA', 'TALLER', 'FRENTE NORTE', 'FRENTE SUR', 'PLANTA'],

  // Equipos: código, equipo, unidad (HR o KM), ratio esperado, capacidad del tanque (gal)
  // Ratio esperado: gal/h para equipos en HR · km/gal para equipos en KM
  equipos: [
    ['CF-01', 'CARGADOR FRONTAL', 'HR', 4.5, 76],
    ['EX-01', 'EXCAVADORA', 'HR', 5.0, 108],
    ['EX-02', 'EXCAVADORA', 'HR', 4.2, 105],
    ['EX-03', 'MINI EXCAVADORA', 'HR', 1.5, 30],
    ['MN-01', 'MOTONIVELADORA', 'HR', 4.0, 110],
    ['RT-01', 'RETROEXCAVADORA', 'HR', 2.0, 42],
    ['TR-01', 'TRACTOR DE ORUGAS', 'HR', 6.0, 115],
    ['MC-01', 'MINICARGADOR', 'HR', 1.8, 25],
    ['RD-01', 'RODILLO VIBRATORIO', 'HR', 3.0, 66],
    ['RD-02', 'RODILLO BERMERO', 'HR', 1.2, 20],
    ['VQ-01', 'CAMIÓN VOLQUETE', 'KM', 7.0, 105],
    ['VQ-02', 'CAMIÓN VOLQUETE', 'KM', 7.0, 105],
    ['VQ-03', 'CAMIÓN VOLQUETE', 'KM', 7.5, 105],
    ['CS-01', 'CISTERNA DE AGUA', 'KM', 8.0, 79],
    ['CL-01', 'CAMIÓN LUBRICADOR', 'KM', 8.0, 79],
    ['CB-01', 'CAMIÓN 3/4', 'KM', 15.0, 26],
    ['CR-01', 'CAMIÓN RAMPLA', 'KM', 7.0, 160],
    ['CG-01', 'CAMIÓN PLUMA ARTICULADO', 'KM', 9.0, 52],
    ['CM-01', 'CAMIONETA', 'KM', 30.0, 21],
    ['CM-02', 'CAMIONETA', 'KM', 30.0, 21],
    ['MB-01', 'MINIBÚS', 'KM', 28.0, 18],
    ['MT-01', 'MONTACARGA', 'HR', 1.5, 20],
    ['GT-01', 'MANIPULADOR TELESCÓPICO', 'HR', 2.0, 40],
    ['GH-01', 'GRÚA HIDRÁULICA TELESCÓPICA', 'HR', 4.5, 130],
    ['ML-01', 'MANLIFT', 'HR', 1.0, 25],
    ['GE-01', 'GRUPO ELECTRÓGENO', 'HR', 3.0, 80],
    ['TI-01', 'TORRE DE ILUMINACIÓN', 'HR', 0.6, 30],
    ['MS-01', 'MOTOSOLDADORA', 'HR', 1.8, 23],
    ['CP-01', 'COMPRESOR', 'HR', 2.2, 25]
  ]
};
