import { TOTAL_GROSS_MAX_POINTS } from '../data/auditTemplate';
import {
  AdjustmentsData,
  AdjustmentsSummary,
  AuditItem,
  ScoreStatusLevel,
  ScoreSummary,
} from '../types/audit';

export function clampPoints(value: number, maxPoints: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value < 0) return 0;
  if (value > maxPoints) return maxPoints;
  return Math.round(value);
}

export function getScoreStatus(normalizedScore: number): {
  level: ScoreStatusLevel;
  label: string;
} {
  if (normalizedScore >= 90) {
    return { level: 'excelente', label: 'Cumple / Excelente' };
  }
  if (normalizedScore >= 75) {
    return { level: 'observacion', label: 'Observación' };
  }
  return { level: 'critico', label: 'Atención Prioritaria' };
}

export function calculateScoreSummary(items: AuditItem[]): ScoreSummary {
  let adminObtained = 0;
  let adminMax = 0;
  let inventoryObtained = 0;
  let inventoryMax = 0;
  let qualityObtained = 0;
  let qualityMax = 0;
  let evaluatedCount = 0;

  for (const item of items) {
    const pts = item.points === null ? 0 : clampPoints(item.points, item.maxPoints);
    if (item.points !== null) {
      evaluatedCount += 1;
    }

    if (item.sectionId === 'admin') {
      adminObtained += pts;
      adminMax += item.maxPoints;
    } else if (item.sectionId === 'inventory') {
      inventoryObtained += pts;
      inventoryMax += item.maxPoints;
    } else if (item.sectionId === 'quality') {
      qualityObtained += pts;
      qualityMax += item.maxPoints;
    }
  }

  const grossObtained = adminObtained + inventoryObtained + qualityObtained;
  const grossMax = adminMax + inventoryMax + qualityMax || TOTAL_GROSS_MAX_POINTS;
  const normalizedScore = Math.round((grossObtained / TOTAL_GROSS_MAX_POINTS) * 100);
  const { level, label } = getScoreStatus(normalizedScore);

  return {
    adminObtained,
    adminMax,
    inventoryObtained,
    inventoryMax,
    qualityObtained,
    qualityMax,
    grossObtained,
    grossMax,
    normalizedScore,
    evaluatedCount,
    totalCount: items.length,
    statusLevel: level,
    statusLabel: label,
  };
}

export function toNumericValue(val: number | ''): number {
  if (val === '' || val === null || val === undefined) return 0;
  const parsed = Number(val);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function calculateAdjustmentsSummary(adjustments: AdjustmentsData): AdjustmentsSummary {
  const entradaPiezas = toNumericValue(adjustments.entradaPiezas);
  const entradaCosto = toNumericValue(adjustments.entradaCosto);
  const salidaPiezas = toNumericValue(adjustments.salidaPiezas);
  const salidaCosto = toNumericValue(adjustments.salidaCosto);

  return {
    entradaPiezas,
    entradaCosto,
    salidaPiezas,
    salidaCosto,
    netPiezas: entradaPiezas - salidaPiezas,
    netCosto: entradaCosto - salidaCosto,
  };
}

export function formatMxnCurrency(amount: number | ''): string {
  const numeric = toNumericValue(amount);
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numeric);
}

export function formatSignedMxnCurrency(amount: number): string {
  const absFormatted = formatMxnCurrency(Math.abs(amount));
  if (amount > 0) return `+${absFormatted}`;
  if (amount < 0) return `-${absFormatted}`;
  return absFormatted;
}

export function formatSignedInteger(value: number): string {
  if (value > 0) return `+${value}`;
  return `${value}`;
}
