export type SectionId = 'admin' | 'inventory' | 'quality';

export interface AuditItem {
  id: string;
  sectionId: SectionId;
  subsection?: string;
  label: string;
  maxPoints: number;
  points: number | null;
  hasFolioField?: boolean;
  folioText?: string;
}

export interface AuditHeaderInfo {
  sucursal: string;
  plazaTienda: string;
  fechaElaboracion: string;
  plantilla: number | '';
  vacantes: number | '';
  faltantePiezas: number | '';
  costoFaltante: number | '';
  managerNombre: string;
  auditorNombre: string;
}

export interface AdjustmentsData {
  entradaPiezas: number | '';
  entradaCosto: number | '';
  salidaPiezas: number | '';
  salidaCosto: number | '';
}

export interface PendingItem {
  id: string;
  asunto: string;
}

export interface SignaturesData {
  managerFirma: string | null;
  auditorFirma: string | null;
}

export interface AuditDocument {
  header: AuditHeaderInfo;
  items: AuditItem[];
  adjustments: AdjustmentsData;
  pendings: PendingItem[];
  signatures: SignaturesData;
  updatedAt: string;
}

export type ScoreStatusLevel = 'excelente' | 'observacion' | 'critico';

export interface ScoreSummary {
  adminObtained: number;
  adminMax: number;
  inventoryObtained: number;
  inventoryMax: number;
  qualityObtained: number;
  qualityMax: number;
  grossObtained: number;
  grossMax: number;
  normalizedScore: number;
  evaluatedCount: number;
  totalCount: number;
  statusLevel: ScoreStatusLevel;
  statusLabel: string;
}

export interface AdjustmentsSummary {
  entradaPiezas: number;
  entradaCosto: number;
  salidaPiezas: number;
  salidaCosto: number;
  netPiezas: number;
  netCosto: number;
}
