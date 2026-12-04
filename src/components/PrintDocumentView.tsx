import React from 'react';
import { AdjustmentsSummary, AuditDocument, ScoreSummary } from '../types/audit';
import { DportenisLogo } from './DportenisLogo';
import {
  formatMxnCurrency,
  formatSignedInteger,
  formatSignedMxnCurrency,
  toNumericValue,
} from '../utils/auditCalculations';

interface PrintDocumentViewProps {
  audit: AuditDocument;
  summary: ScoreSummary;
  adjustmentsSummary: AdjustmentsSummary;
  customLogoUrl: string | null;
}

export const PrintDocumentView: React.FC<PrintDocumentViewProps> = ({
  audit,
  summary,
  adjustmentsSummary,
  customLogoUrl,
}) => {
  const adminItems = audit.items.filter((i) => i.sectionId === 'admin');
  const inventoryItems = audit.items.filter((i) => i.sectionId === 'inventory');
  const qualityItems = audit.items.filter((i) => i.sectionId === 'quality');

  const statusBadgeColors = {
    excelente: 'bg-[#10B981] text-white',
    observacion: 'bg-[#F59E0B] text-slate-950',
    critico: 'bg-[#EA0029] text-white',
  }[summary.statusLevel];

  let lastSubsection: string | undefined;

  return (
    <div
      data-testid="print-document"
      className="hidden print-only text-slate-900 bg-white w-full"
    >
      {/* Top Header: Official Logo top-left + Institutional Title top-right */}
      <div className="flex items-start justify-between border-b-2 border-[#000F9F] pb-2 mb-2">
        <DportenisLogo
          customLogoUrl={customLogoUrl}
          compact
          showUploadControls={false}
        />

        <div className="text-right">
          <div className="font-display text-[11px] font-extrabold uppercase tracking-normal text-[#000F9F]">
            BITÁCORA DE AUDITORÍA TIENDAS — EVALUACIÓN DE TIENDA
          </div>
          <div className="text-[8.5px] text-slate-600">
            (Para ser llenado por el auditor de plaza)
          </div>
          <div className="mt-1 inline-flex items-center gap-2 border border-[#000F9F] rounded px-2 py-0.5">
            <span className="text-[8px] font-bold uppercase text-[#000F9F]">
              Puntaje Obtenido:
            </span>
            <span className="font-mono-nums text-[10px] font-extrabold text-[#000F9F]">
              {summary.normalizedScore} / 100
            </span>
            <span className={`px-1.5 py-0.5 rounded text-[7.5px] font-bold ${statusBadgeColors}`}>
              {summary.statusLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Store Metadata & Final Result Table */}
      <table className="w-full border-collapse border border-[#000F9F] text-[8.5px] mb-2">
        <tbody>
          <tr className="border-b border-slate-300">
            <td className="bg-[#F4F6FA] font-bold text-[#000F9F] px-1.5 py-1 border-r border-slate-300 w-[10%]">
              Sucursal:
            </td>
            <td className="px-1.5 py-1 border-r border-slate-300 font-mono-nums font-bold w-[12%]">
              {audit.header.sucursal || '—'}
            </td>
            <td className="bg-[#F4F6FA] font-bold text-[#000F9F] px-1.5 py-1 border-r border-slate-300 w-[13%]">
              Plaza / Tienda:
            </td>
            <td className="px-1.5 py-1 border-r border-slate-300 font-semibold w-[27%]">
              {audit.header.plazaTienda || '—'}
            </td>
            <td className="bg-[#F4F6FA] font-bold text-[#000F9F] px-1.5 py-1 border-r border-slate-300 w-[13%]">
              Fecha Elab.:
            </td>
            <td className="px-1.5 py-1 border-r border-slate-300 font-mono-nums w-[11%]">
              {audit.header.fechaElaboracion || '—'}
            </td>
            <td className="bg-[#F4F6FA] font-bold text-[#000F9F] px-1.5 py-1 border-r border-slate-300 w-[8%]">
              Plant./Vac.:
            </td>
            <td className="px-1.5 py-1 font-mono-nums text-center w-[6%]">
              {toNumericValue(audit.header.plantilla)}/{toNumericValue(audit.header.vacantes)}
            </td>
          </tr>
          <tr>
            <td className="bg-[#F4F6FA] font-bold text-[#000F9F] px-1.5 py-1 border-r border-slate-300">
              Manager:
            </td>
            <td colSpan={3} className="px-1.5 py-1 border-r border-slate-300 font-medium">
              {audit.header.managerNombre || '—'}
            </td>
            <td className="bg-[#F4F6FA] font-bold text-[#000F9F] px-1.5 py-1 border-r border-slate-300">
              Auditor de Plaza:
            </td>
            <td className="px-1.5 py-1 border-r border-slate-300 font-medium">
              {audit.header.auditorNombre || '—'}
            </td>
            <td className="bg-[#F4F6FA] font-bold text-[#EA0029] px-1.5 py-1 border-r border-slate-300">
              Faltante:
            </td>
            <td className="px-1.5 py-1 font-mono-nums font-bold text-[#EA0029] whitespace-nowrap">
              {toNumericValue(audit.header.faltantePiezas)} pz ·{' '}
              {formatMxnCurrency(audit.header.costoFaltante)}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Main 2-Column Evaluation Grid */}
      <div className="grid grid-cols-2 gap-2.5 mb-2">
        {/* Left Column: A) Control Administrativo + B) Control de Inventario + Score Summary */}
        <div className="flex flex-col gap-2">
          {/* A) Control Administrativo */}
          <table className="w-full border-collapse border border-[#000F9F] text-[8px]">
            <thead>
              <tr className="bg-[#000F9F] text-white">
                <th className="text-left px-1.5 py-1 font-bold uppercase">
                  A) Control Administrativo (70 pts)
                </th>
                <th className="text-center px-1 py-1 w-10">Máx</th>
                <th className="text-center px-1 py-1 w-12">Obt.</th>
              </tr>
            </thead>
            <tbody>
              {adminItems.map((item, idx) => (
                <tr
                  key={item.id}
                  className={`border-b border-slate-200 ${idx % 2 === 1 ? 'bg-[#F4F6FA]' : 'bg-white'}`}
                >
                  <td className="px-1.5 py-[2.5px]">
                    <span>{item.label}</span>
                    {item.hasFolioField && (
                      <span className="ml-1.5 font-mono-nums font-bold text-[#000F9F]">
                        [{item.folioText?.trim() || 'Sin folio'}]
                      </span>
                    )}
                  </td>
                  <td className="px-1 py-[2.5px] text-center font-mono-nums text-slate-600 border-l border-slate-200">
                    {item.maxPoints}
                  </td>
                  <td
                    className={`px-1 py-[2.5px] text-center font-mono-nums font-bold border-l border-slate-200 ${
                      item.points === 0 ? 'text-[#EA0029]' : 'text-slate-900'
                    }`}
                  >
                    {item.points === null ? '—' : item.points}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#F4F6FA] border-t border-[#000F9F] font-bold">
                <td className="px-1.5 py-1 text-[#000F9F]">Subtotal Control Administrativo</td>
                <td className="px-1 py-1 text-center font-mono-nums border-l border-slate-300">
                  {summary.adminMax}
                </td>
                <td className="px-1 py-1 text-center font-mono-nums text-[#000F9F] border-l border-slate-300">
                  {summary.adminObtained}
                </td>
              </tr>
            </tbody>
          </table>

          {/* B) Control de Inventario */}
          <table className="w-full border-collapse border border-[#000F9F] text-[8px]">
            <thead>
              <tr className="bg-[#000F9F] text-white">
                <th className="text-left px-1.5 py-1 font-bold uppercase">
                  B) Control de Inventario (25 pts)
                </th>
                <th className="text-center px-1 py-1 w-10">Máx</th>
                <th className="text-center px-1 py-1 w-12">Obt.</th>
              </tr>
            </thead>
            <tbody>
              {inventoryItems.map((item, idx) => (
                <tr
                  key={item.id}
                  className={`border-b border-slate-200 ${idx % 2 === 1 ? 'bg-[#F4F6FA]' : 'bg-white'}`}
                >
                  <td className="px-1.5 py-[2.5px]">{item.label}</td>
                  <td className="px-1 py-[2.5px] text-center font-mono-nums text-slate-600 border-l border-slate-200">
                    {item.maxPoints}
                  </td>
                  <td
                    className={`px-1 py-[2.5px] text-center font-mono-nums font-bold border-l border-slate-200 ${
                      item.points === 0 ? 'text-[#EA0029]' : 'text-slate-900'
                    }`}
                  >
                    {item.points === null ? '—' : item.points}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#F4F6FA] border-t border-[#000F9F] font-bold">
                <td className="px-1.5 py-1 text-[#000F9F]">Subtotal Control de Inventario</td>
                <td className="px-1 py-1 text-center font-mono-nums border-l border-slate-300">
                  {summary.inventoryMax}
                </td>
                <td className="px-1 py-1 text-center font-mono-nums text-[#000F9F] border-l border-slate-300">
                  {summary.inventoryObtained}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Consolidated Score Box */}
          <div className="border border-[#000F9F] bg-[#F4F6FA] px-2.5 py-1.5 flex items-center justify-between text-[8.5px]">
            <div>
              <div className="font-bold text-[#000F9F] uppercase">
                Cálculo Puntaje Final (Base 100)
              </div>
              <div className="text-slate-600 font-mono-nums">
                Brutos: {summary.grossObtained} / {summary.grossMax} pts
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono-nums text-sm font-extrabold text-[#000F9F]">
                {summary.normalizedScore} pts
              </div>
              <div className="text-[7.5px] font-bold text-slate-700">{summary.statusLabel}</div>
            </div>
          </div>
        </div>

        {/* Right Column: C) Calidad Operativa (80 pts) */}
        <div>
          <table className="w-full border-collapse border border-[#000F9F] text-[8px]">
            <thead>
              <tr className="bg-[#000F9F] text-white">
                <th className="text-left px-1.5 py-1 font-bold uppercase">
                  C) Calidad Operativa (80 pts)
                </th>
                <th className="text-center px-1 py-1 w-10">Máx</th>
                <th className="text-center px-1 py-1 w-12">Obt.</th>
              </tr>
            </thead>
            <tbody>
              {qualityItems.map((item, idx) => {
                const showSubsection = item.subsection && item.subsection !== lastSubsection;
                lastSubsection = item.subsection;

                return (
                  <React.Fragment key={item.id}>
                    {showSubsection && (
                      <tr className="bg-slate-200/75 border-b border-slate-300">
                        <td colSpan={3} className="px-1.5 py-[2px] font-bold text-[#000F9F] uppercase text-[7.5px]">
                          {item.subsection}
                        </td>
                      </tr>
                    )}
                    <tr
                      className={`border-b border-slate-200 ${idx % 2 === 1 ? 'bg-[#F4F6FA]' : 'bg-white'}`}
                    >
                      <td className="px-1.5 py-[2.2px]">{item.label}</td>
                      <td className="px-1 py-[2.2px] text-center font-mono-nums text-slate-600 border-l border-slate-200">
                        {item.maxPoints}
                      </td>
                      <td
                        className={`px-1 py-[2.2px] text-center font-mono-nums font-bold border-l border-slate-200 ${
                          item.points === 0 ? 'text-[#EA0029]' : 'text-slate-900'
                        }`}
                      >
                        {item.points === null ? '—' : item.points}
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })}
              <tr className="bg-[#F4F6FA] border-t border-[#000F9F] font-bold">
                <td className="px-1.5 py-1 text-[#000F9F]">Subtotal Calidad Operativa</td>
                <td className="px-1 py-1 text-center font-mono-nums border-l border-slate-300">
                  {summary.qualityMax}
                </td>
                <td className="px-1 py-1 text-center font-mono-nums text-[#000F9F] border-l border-slate-300">
                  {summary.qualityObtained}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Grid: Ajustes Realizados (40%) + Seguimiento Pendientes (60%) */}
      <div className="grid grid-cols-12 gap-2.5 mb-2.5">
        <div className="col-span-5">
          <table className="w-full border-collapse border border-[#000F9F] text-[8px]">
            <thead>
              <tr className="bg-[#000F9F] text-white">
                <th className="text-left px-1.5 py-1 uppercase font-bold">Ajustes Realizados</th>
                <th className="text-right px-1.5 py-1 w-14">Piezas</th>
                <th className="text-right px-1.5 py-1 w-22">Costo ($ MXN)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200 bg-white">
                <td className="px-1.5 py-1 font-semibold">ENTRADA</td>
                <td className="px-1.5 py-1 text-right font-mono-nums border-l border-slate-200">
                  {adjustmentsSummary.entradaPiezas}
                </td>
                <td className="px-1.5 py-1 text-right font-mono-nums border-l border-slate-200">
                  {formatMxnCurrency(adjustmentsSummary.entradaCosto)}
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-[#F4F6FA]">
                <td className="px-1.5 py-1 font-semibold">SALIDA</td>
                <td className="px-1.5 py-1 text-right font-mono-nums border-l border-slate-200">
                  {adjustmentsSummary.salidaPiezas}
                </td>
                <td className="px-1.5 py-1 text-right font-mono-nums border-l border-slate-200">
                  {formatMxnCurrency(adjustmentsSummary.salidaCosto)}
                </td>
              </tr>
              <tr className="bg-[#F4F6FA] border-t border-[#000F9F] font-bold">
                <td className="px-1.5 py-1 text-[#000F9F]">DIFERENCIA NETA</td>
                <td className="px-1.5 py-1 text-right font-mono-nums text-[#000F9F] border-l border-slate-300">
                  {formatSignedInteger(adjustmentsSummary.netPiezas)}
                </td>
                <td className="px-1.5 py-1 text-right font-mono-nums text-[#000F9F] border-l border-slate-300">
                  {formatSignedMxnCurrency(adjustmentsSummary.netCosto)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="col-span-7">
          <table className="w-full border-collapse border border-[#000F9F] text-[8px]">
            <thead>
              <tr className="bg-[#000F9F] text-white">
                <th className="text-center px-1.5 py-1 w-7">#</th>
                <th className="text-left px-1.5 py-1 uppercase font-bold">
                  Seguimiento Pendientes — Asunto
                </th>
              </tr>
            </thead>
            <tbody>
              {audit.pendings.map((item, idx) => (
                <tr
                  key={item.id}
                  className={`border-b border-slate-200 ${idx % 2 === 1 ? 'bg-[#F4F6FA]' : 'bg-white'}`}
                >
                  <td className="px-1.5 py-[3px] text-center font-mono-nums font-bold text-[#000F9F]">
                    {idx + 1}
                  </td>
                  <td className="px-1.5 py-[3px] border-l border-slate-200 min-h-[16px]">
                    {item.asunto.trim() || '\u00A0'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Signatures Row */}
      <div className="border border-[#000F9F]">
        <div className="bg-[#000F9F] text-white px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider">
          Firmas
        </div>
        <div className="grid grid-cols-2 divide-x divide-slate-300">
          <div className="px-3 py-2 flex flex-col items-center justify-end h-[106px]">
            <div className="flex-1 w-full flex items-center justify-center overflow-hidden">
              {audit.signatures.managerFirma ? (
                <img
                  src={audit.signatures.managerFirma}
                  alt="Firma del Manager"
                  className="max-h-[66px] w-auto object-contain"
                />
              ) : (
                <span className="text-[7.5px] text-slate-300">&nbsp;</span>
              )}
            </div>
            <div className="w-full border-t border-slate-500 pt-1 text-center">
              <div className="text-[8px] font-bold text-slate-900">
                {audit.header.managerNombre.trim() || 'Nombre y Firma del Manager'}
              </div>
              <div className="text-[7px] text-slate-500 uppercase">
                Nombre y Firma del Manager de Plaza / Tienda
              </div>
            </div>
          </div>

          <div className="px-3 py-2 flex flex-col items-center justify-end h-[106px]">
            <div className="flex-1 w-full flex items-center justify-center overflow-hidden">
              {audit.signatures.auditorFirma ? (
                <img
                  src={audit.signatures.auditorFirma}
                  alt="Firma del Auditor"
                  className="max-h-[66px] w-auto object-contain"
                />
              ) : (
                <span className="text-[7.5px] text-slate-300">&nbsp;</span>
              )}
            </div>
            <div className="w-full border-t border-slate-500 pt-1 text-center">
              <div className="text-[8px] font-bold text-slate-900">
                {audit.header.auditorNombre.trim() || 'Nombre y Firma del Auditor'}
              </div>
              <div className="text-[7px] text-slate-500 uppercase">
                Nombre y Firma del Auditor de Plaza
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
