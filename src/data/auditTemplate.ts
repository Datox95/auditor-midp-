import { AuditDocument, AuditItem } from '../types/audit';

export const TOTAL_GROSS_MAX_POINTS = 175;

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createBaseAuditItems(): AuditItem[] {
  return [
    // A) CONTROL ADMINISTRATIVO (70 pts brutos)
    { id: 'adm-1', sectionId: 'admin', label: 'Caja chica $1,000', maxPoints: 5, points: null },
    { id: 'adm-2', sectionId: 'admin', label: 'Fondo fijo $500', maxPoints: 5, points: null },
    { id: 'adm-3', sectionId: 'admin', label: 'Ingresos del día completo', maxPoints: 10, points: null },
    { id: 'adm-4', sectionId: 'admin', label: 'Ingresos por tarjeta c/voucher', maxPoints: 5, points: null },
    { id: 'adm-5', sectionId: 'admin', label: 'Depósito confirmado del corte día anterior', maxPoints: 5, points: null },
    { id: 'adm-6', sectionId: 'admin', label: 'Control de panamericano (papeleta)', maxPoints: 5, points: null },
    { id: 'adm-7', sectionId: 'admin', label: 'Traspasos sin grabar', maxPoints: 10, points: null },
    { id: 'adm-8', sectionId: 'admin', label: 'Traspasos de salida', maxPoints: 10, points: null },
    { id: 'adm-9', sectionId: 'admin', label: 'Notas de crédito', maxPoints: 10, points: null },
    {
      id: 'adm-10',
      sectionId: 'admin',
      label: 'Notas de venta consecutivo',
      maxPoints: 5,
      points: null,
      hasFolioField: true,
      folioText: '',
    },

    // B) CONTROL DE INVENTARIO (25 pts brutos)
    { id: 'inv-1', sectionId: 'inventory', label: 'Detectó más de 20 ajustes CT-CM', maxPoints: 5, points: null },
    { id: 'inv-2', sectionId: 'inventory', label: 'Detectó sobrantes < $500', maxPoints: 5, points: null },
    { id: 'inv-3', sectionId: 'inventory', label: 'Detectó faltantes > $850', maxPoints: 5, points: null },
    { id: 'inv-4', sectionId: 'inventory', label: 'Defectuosos', maxPoints: 5, points: null },
    { id: 'inv-5', sectionId: 'inventory', label: 'Acomodo de bodega', maxPoints: 5, points: null },

    // C) CALIDAD OPERATIVA (80 pts brutos — 5 pts cada concepto)
    // Piso de Venta
    { id: 'cal-1', sectionId: 'quality', subsection: 'Piso de Venta', label: 'Limpieza en piso de venta', maxPoints: 5, points: null },
    { id: 'cal-2', sectionId: 'quality', subsection: 'Piso de Venta', label: 'Ambientación de acuerdo a políticas', maxPoints: 5, points: null },
    { id: 'cal-3', sectionId: 'quality', subsection: 'Piso de Venta', label: 'Exhibición de tenis completa (Etiquetado)', maxPoints: 5, points: null },
    { id: 'cal-4', sectionId: 'quality', subsection: 'Piso de Venta', label: 'Exhibición de gorras completa', maxPoints: 5, points: null },
    { id: 'cal-5', sectionId: 'quality', subsection: 'Piso de Venta', label: 'Limpieza en exhibiciones', maxPoints: 5, points: null },
    { id: 'cal-6', sectionId: 'quality', subsection: 'Piso de Venta', label: 'Publicidad del mes exhibida', maxPoints: 5, points: null },
    // Personal
    { id: 'cal-7', sectionId: 'quality', subsection: 'Personal', label: 'Portan uniforme de acuerdo a política', maxPoints: 5, points: null },
    { id: 'cal-8', sectionId: 'quality', subsection: 'Personal', label: 'Gafete de acuerdo a política', maxPoints: 5, points: null },
    // Exteriores (Limpieza y funcionamiento)
    { id: 'cal-9', sectionId: 'quality', subsection: 'Exteriores (Limpieza y funcionamiento)', label: 'Cristales', maxPoints: 5, points: null },
    { id: 'cal-10', sectionId: 'quality', subsection: 'Exteriores (Limpieza y funcionamiento)', label: 'Puerta', maxPoints: 5, points: null },
    { id: 'cal-11', sectionId: 'quality', subsection: 'Exteriores (Limpieza y funcionamiento)', label: 'Cortina', maxPoints: 5, points: null },
    { id: 'cal-12', sectionId: 'quality', subsection: 'Exteriores (Limpieza y funcionamiento)', label: 'Anuncio luminoso', maxPoints: 5, points: null },
    { id: 'cal-13', sectionId: 'quality', subsection: 'Exteriores (Limpieza y funcionamiento)', label: 'Torre de alarmas', maxPoints: 5, points: null },
    { id: 'cal-14', sectionId: 'quality', subsection: 'Exteriores (Limpieza y funcionamiento)', label: 'Alarma general', maxPoints: 5, points: null },
    // Bodega
    { id: 'cal-15', sectionId: 'quality', subsection: 'Bodega', label: 'Limpieza', maxPoints: 5, points: null },
    { id: 'cal-16', sectionId: 'quality', subsection: 'Bodega', label: 'Sin pendientes operativos', maxPoints: 5, points: null },
  ];
}

export function createEmptyAudit(): AuditDocument {
  return {
    header: {
      sucursal: '',
      plazaTienda: '',
      fechaElaboracion: getTodayIsoDate(),
      plantilla: '',
      vacantes: '',
      faltantePiezas: '',
      costoFaltante: '',
      managerNombre: '',
      auditorNombre: '',
    },
    items: createBaseAuditItems(),
    adjustments: {
      entradaPiezas: '',
      entradaCosto: '',
      salidaPiezas: '',
      salidaCosto: '',
    },
    pendings: [
      { id: 'pend-1', asunto: '' },
      { id: 'pend-2', asunto: '' },
      { id: 'pend-3', asunto: '' },
      { id: 'pend-4', asunto: '' },
    ],
    signatures: {
      managerFirma: null,
      auditorFirma: null,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function createExampleAudit2294(): AuditDocument {
  const baseItems = createBaseAuditItems();
  const exampleScores: Record<string, { points: number; folioText?: string }> = {
    'adm-1': { points: 5 },
    'adm-2': { points: 5 },
    'adm-3': { points: 10 },
    'adm-4': { points: 5 },
    'adm-5': { points: 5 },
    'adm-6': { points: 5 },
    'adm-7': { points: 10 },
    'adm-8': { points: 5 },
    'adm-9': { points: 10 },
    'adm-10': { points: 5, folioText: '919 registrada' },
    'inv-1': { points: 5 },
    'inv-2': { points: 5 },
    'inv-3': { points: 0 },
    'inv-4': { points: 5 },
    'inv-5': { points: 5 },
    'cal-1': { points: 5 },
    'cal-2': { points: 5 },
    'cal-3': { points: 5 },
    'cal-4': { points: 5 },
    'cal-5': { points: 5 },
    'cal-6': { points: 5 },
    'cal-7': { points: 5 },
    'cal-8': { points: 5 },
    'cal-9': { points: 5 },
    'cal-10': { points: 5 },
    'cal-11': { points: 5 },
    'cal-12': { points: 0 },
    'cal-13': { points: 5 },
    'cal-14': { points: 5 },
    'cal-15': { points: 5 },
    'cal-16': { points: 5 },
  };

  return {
    header: {
      sucursal: '2294',
      plazaTienda: 'Morelos - Los Cabos',
      fechaElaboracion: getTodayIsoDate(),
      plantilla: 9,
      vacantes: 1,
      faltantePiezas: 4,
      costoFaltante: 3420,
      managerNombre: 'Carlos Eduardo Mendoza Ríos',
      auditorNombre: 'Alejandro Villarreal Duarte',
    },
    items: baseItems.map((item) => {
      const override = exampleScores[item.id];
      if (!override) return item;
      return {
        ...item,
        points: override.points,
        ...(override.folioText !== undefined ? { folioText: override.folioText } : {}),
      };
    }),
    adjustments: {
      entradaPiezas: 6,
      entradaCosto: 4850,
      salidaPiezas: 10,
      salidaCosto: 8270,
    },
    pendings: [
      { id: 'pend-1', asunto: 'Dar seguimiento a traspaso de salida pendiente de confirmación en sistema (folio TS-408).' },
      { id: 'pend-2', asunto: 'Solicitar revisión técnica de iluminación en anuncio luminoso exterior.' },
      { id: 'pend-3', asunto: 'Aclarar diferencia de 4 piezas detectadas en conteo cíclico de calzado deportivo.' },
      { id: 'pend-4', asunto: 'Completar cobertura de 1 vacante de asesor de piso de venta con RH regional.' },
    ],
    signatures: {
      managerFirma: null,
      auditorFirma: null,
    },
    updatedAt: new Date().toISOString(),
  };
}
