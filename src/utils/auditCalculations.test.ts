import test from 'node:test';
import assert from 'node:assert/strict';
import { createEmptyAudit, createExampleAudit2294 } from '../data/auditTemplate';
import {
  calculateAdjustmentsSummary,
  calculateScoreSummary,
  clampPoints,
  formatMxnCurrency,
  formatSignedMxnCurrency,
  getScoreStatus,
} from './auditCalculations';

test('empty audit has exact gross max points: 70 admin + 25 inventory + 80 quality = 175', () => {
  const empty = createEmptyAudit();
  const summary = calculateScoreSummary(empty.items);

  assert.equal(summary.adminMax, 70);
  assert.equal(summary.inventoryMax, 25);
  assert.equal(summary.qualityMax, 80);
  assert.equal(summary.grossMax, 175);
  assert.equal(summary.grossObtained, 0);
  assert.equal(summary.normalizedScore, 0);
  assert.equal(summary.evaluatedCount, 0);
  assert.equal(summary.totalCount, 31);
});

test('full compliance yields 175/175 gross and 100 normalized score', () => {
  const audit = createEmptyAudit();
  const allCumple = audit.items.map((item) => ({ ...item, points: item.maxPoints }));
  const summary = calculateScoreSummary(allCumple);

  assert.equal(summary.grossObtained, 175);
  assert.equal(summary.normalizedScore, 100);
  assert.equal(summary.statusLevel, 'excelente');
  assert.equal(summary.statusLabel, 'Cumple / Excelente');
});

test('Sucursal 2294 example calculates normalized score accurately using Math.round((pts/175)*100)', () => {
  const example = createExampleAudit2294();
  const summary = calculateScoreSummary(example.items);

  // Admin: 70 - 5 (adm-8) = 65
  // Inventory: 25 - 5 (inv-3) = 20
  // Quality: 80 - 5 (cal-12) = 75
  // Total = 160 / 175 -> Math.round(91.4285...) = 91
  assert.equal(summary.adminObtained, 65);
  assert.equal(summary.inventoryObtained, 20);
  assert.equal(summary.qualityObtained, 75);
  assert.equal(summary.grossObtained, 160);
  assert.equal(summary.normalizedScore, 91);
  assert.equal(summary.evaluatedCount, 31);
  assert.equal(summary.statusLevel, 'excelente');
});

test('score status thresholds classify excelente (>=90), observacion (75-89), and critico (<75)', () => {
  assert.equal(getScoreStatus(90).level, 'excelente');
  assert.equal(getScoreStatus(89).level, 'observacion');
  assert.equal(getScoreStatus(75).level, 'observacion');
  assert.equal(getScoreStatus(74).level, 'critico');
});

test('clampPoints restricts values to [0, maxPoints]', () => {
  assert.equal(clampPoints(-4, 5), 0);
  assert.equal(clampPoints(12, 10), 10);
  assert.equal(clampPoints(3.6, 5), 4);
  assert.equal(clampPoints(Number.NaN, 5), 0);
});

test('calculateAdjustmentsSummary computes net difference (Entrada - Salida)', () => {
  const summary = calculateAdjustmentsSummary({
    entradaPiezas: 6,
    entradaCosto: 4850,
    salidaPiezas: 10,
    salidaCosto: 8270,
  });

  assert.equal(summary.netPiezas, -4);
  assert.equal(summary.netCosto, -3420);
});

test('currency formatters format MXN properly', () => {
  assert.match(formatMxnCurrency(3420), /\$3,420\.00/);
  assert.match(formatSignedMxnCurrency(-3420), /^-\$3,420\.00/);
  assert.match(formatSignedMxnCurrency(500), /^\+\$500\.00/);
});
