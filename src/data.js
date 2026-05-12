export const aircraftInfo = {
  aircraft: 'Douglas C-54 Skymaster',
  registration: 'XC-OMA-001',
  msn: 'C54-1944-701',
  client: 'Fuerza Aérea',
  workOrder: '002-19',
  inspectionDate: '09/12/2019',
  document: 'OMAC-N 701',
  maintenanceType: 'Correctivo estructural',
  referenceManual: 'DC-4 Structural Repair Manual (SRM)',
};

// severity: 1=Menor, 2=Moderada, 3=Mayor
// position: x/y percentage calibrated to DouglasC54.jpeg (lateral photo, nose left, tail right)
// Fine-tune values here if you replace the image or need to reposition markers
export const stations = [
  {
    id: 'ST-002',
    number: 2,
    zone: 'Fuselaje delantero LH',
    damageType: 'Corrosión superficial',
    severity: 'Menor',
    severityLevel: 1,
    position: { x: 19, y: 52 },  // forward fuselage, port skin
    item: 'ITEM 001',
    identification: {
      zone: 'Fuselaje delantero LH',
      frame: 'FS 120 – FS 135',
      stringer: 'STR 08 – STR 11',
      component: 'Skin panel',
      damageType: 'Corrosión superficial',
      dimensions: '3.2 in × 1.7 in',
      maxDepth: '0.008 in',
      material: 'Alclad Aluminum 2024-T3',
    },
    structuralEval:
      'La corrosión detectada se clasificó como superficial conforme a los límites permisibles indicados en SRM 53-10-01. No se identificó pérdida significativa de espesor estructural ni propagación intergranular.',
    srmRef: ['SRM 53-10-01', 'Corrosion Removal Procedure', 'Figure 201', 'Allowable Blend Limits'],
    correctiveAction: [
      'Remoción localizada de pintura.',
      'Limpieza química del área afectada.',
      'Blend manual con lija grado 320.',
      'Aplicación de Alodine y primer anticorrosivo.',
      'Inspección visual posterior a reparación.',
    ],
    finalStatus: {
      structuralCondition: 'Aeronavegable',
      repair: 'Permanente',
      finalInspection: 'Aprobada',
    },
    laborHours: 2.5,
  },
  {
    id: 'ST-003',
    number: 3,
    zone: 'Revestimiento superior',
    damageType: 'Remaches deteriorados',
    severity: 'Menor',
    severityLevel: 1,
    position: { x: 30, y: 44 },  // upper forward fuselage skin
    item: null,
    identification: {
      zone: 'Revestimiento superior',
      frame: '—',
      stringer: '—',
      component: 'Skin fasteners',
      damageType: 'Remaches deteriorados',
      dimensions: '—',
      maxDepth: '—',
      material: 'Alclad Aluminum 2024-T3',
    },
    structuralEval:
      'Remaches con deterioro superficial. Clasificados dentro de los límites permisibles del SRM para sustitución directa sin refuerzo estructural.',
    srmRef: ['SRM 53-30-01', 'Rivet Replacement Procedures'],
    correctiveAction: [
      'Remoción de remaches deteriorados.',
      'Sustitución por remaches AN470AD nuevos.',
      'Verificación de ajuste estructural.',
    ],
    finalStatus: {
      structuralCondition: 'Aeronavegable',
      repair: 'Permanente',
      finalInspection: 'Aprobada',
    },
    laborHours: null,
  },
  {
    id: 'ST-005',
    number: 5,
    zone: 'Encastre alar',
    damageType: 'Corrosión moderada',
    severity: 'Mayor',
    severityLevel: 3,
    position: { x: 41, y: 63 },  // wing root / lower fuselage junction
    item: 'ITEM 004',
    identification: {
      zone: 'Encastre alar',
      frame: '—',
      stringer: '—',
      component: 'Wing attachment fitting',
      damageType: 'Corrosión moderada',
      dimensions: '2.1 in × 1.2 in',
      maxDepth: '—',
      material: '—',
    },
    structuralEval:
      'Corrosión moderada localizada en el encastre alar. Se requirió desensamble parcial para evaluación dimensional e inspección NDT por líquidos penetrantes.',
    srmRef: ['SRM 57-10-01', 'Wing Attachment Inspection', 'NDT Penetrant Inspection Procedure'],
    correctiveAction: [
      'Desensamble parcial del encastre.',
      'Limpieza y remoción de corrosión.',
      'Inspección NDT por líquidos penetrantes.',
      'Sustitución de remaches deteriorados.',
      'Torque e instalación conforme SRM.',
    ],
    finalStatus: {
      structuralCondition: 'Aeronavegable',
      repair: 'Permanente',
      finalInspection: 'Aprobada',
    },
    laborHours: 4.0,
  },
  {
    id: 'ST-008',
    number: 8,
    zone: 'Fuselaje central RH',
    damageType: 'Abolladura + corrosión',
    severity: 'Moderada',
    severityLevel: 2,
    position: { x: 57, y: 51 },  // central fuselage, starboard side
    item: 'ITEM 002',
    identification: {
      zone: 'Fuselaje central RH',
      frame: 'FS 420 – FS 438',
      stringer: 'STR 15 – STR 18',
      component: 'Skin panel',
      damageType: 'Abolladura y corrosión',
      dimensions: '5.4 in × 3.8 in',
      maxDepth: '0.21 in (dent)',
      material: '—',
    },
    structuralEval:
      'La deformación excedió los límites permisibles del SRM para operación continua. Se detectaron remaches con deformación plástica y pérdida parcial de ajuste estructural.',
    srmRef: ['SRM 51-40-02', 'Dent Damage Limits', 'SRM 53-30-01', 'Rivet Replacement Procedures'],
    correctiveAction: [
      'Remoción de remaches dañados.',
      'Corrección de deformación mediante presión controlada.',
      'Inspección dimensional posterior.',
      'Instalación de nuevos remaches sólidos AN470AD.',
      'Aplicación de sellador estructural.',
    ],
    finalStatus: {
      structuralCondition: 'Aeronavegable',
      repair: 'Permanente',
      finalInspection: 'Aprobada',
    },
    laborHours: 3.5,
  },
  {
    id: 'ST-011',
    number: 11,
    zone: 'Superficie de control vertical',
    damageType: 'Corrosión severa',
    severity: 'Mayor',
    severityLevel: 3,
    position: { x: 83, y: 37 },  // vertical stabilizer / rudder surface
    item: 'ITEM 003',
    identification: {
      zone: 'Estabilizador vertical',
      frame: '—',
      stringer: '—',
      component: 'Rudder skin',
      damageType: 'Corrosión severa',
      dimensions: '8.1 in × 4.6 in',
      maxDepth: '0.032 in',
      material: '—',
    },
    structuralEval:
      'Se detectó pérdida significativa de material excediendo los límites estructurales permisibles establecidos en el SRM. La superficie de control fue clasificada como NO aeronavegable previo a reparación.',
    srmRef: ['SRM 55-20-01', 'Control Surface Structural Repair', 'Replacement Limits'],
    correctiveAction: [
      'Remoción total del panel afectado.',
      'Fabricación de nuevo panel conforme a dimensiones OEM.',
      'Instalación mediante remachado estructural.',
      'Balanceo de superficie de control.',
      'Aplicación de protección anticorrosiva.',
    ],
    finalStatus: {
      structuralCondition: 'Aeronavegable',
      repair: 'Mayor / Permanente',
      finalInspection: 'Aprobada',
    },
    laborHours: 24.0,
  },
];

export const ndtMethods = [
  { method: 'Inspección visual (DVI)', application: 'Todas las estaciones' },
  { method: 'Líquidos penetrantes', application: 'Estación #5' },
  { method: 'Verificación dimensional', application: 'Estación #8' },
  { method: 'Medición de espesor', application: 'Estación #11' },
];

export const materialsUsed = [
  { material: 'Primer anticorrosivo', specification: 'MIL-PRF-23377' },
  { material: 'Remaches sólidos', specification: 'AN470AD' },
  { material: 'Sellador estructural', specification: 'PRC Desoto' },
  { material: 'Lámina aluminio', specification: '2024-T3 Alclad' },
];

export const conclusions =
  'Se efectuaron satisfactoriamente las reparaciones estructurales identificadas durante la inspección de mantenimiento correctivo de la aeronave Douglas C-54 Skymaster. Todas las acciones fueron realizadas conforme a los procedimientos establecidos en el Structural Repair Manual vigente y bajo criterios de aeronavegabilidad aplicables. Las áreas afectadas fueron restauradas estructuralmente, verificándose la integridad mecánica y operacional de los componentes intervenidos.';

export const severityConfig = {
  1: { label: 'Menor',    color: 'bg-yellow-400',  ring: 'ring-yellow-400',  text: 'text-yellow-400',  glow: '#facc15' },
  2: { label: 'Moderada', color: 'bg-orange-500',  ring: 'ring-orange-500',  text: 'text-orange-500',  glow: '#f97316' },
  3: { label: 'Mayor',    color: 'bg-red-600',     ring: 'ring-red-600',     text: 'text-red-600',     glow: '#dc2626' },
};
