import React from 'react';
import { AuditHeaderInfo, ScoreSummary } from '../types/audit';
import { DportenisLogo } from './DportenisLogo';
import { formatMxnCurrency } from '../utils/auditCalculations';

interface HeaderFormSectionProps {
  header: AuditHeaderInfo;
  summary: ScoreSummary;
  customLogoUrl: string | null;
  onChangeLogo: (url: string | null) => void;
  onChangeHeader: <K extends keyof AuditHeaderInfo>(field: K, value: AuditHeaderInfo[K]) => void;
}

export const HeaderFormSection: React.FC<HeaderFormSectionProps> = ({
  header,
  summary,
  customLogoUrl,
  onChangeLogo,
  onChangeHeader,
}) => {
  const handleNumberChange = (
    field: 'plantilla' | 'vacantes' | 'faltantePiezas' | 'costoFaltante',
    raw: string
  ) => {
    if (raw.trim() === '') {
      onChangeHeader(field, '');
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      onChangeHeader(field, parsed);
    }
  };

  const scoreAccentClass = {
    excelente: 'text-[#10B981] border-[#10B981]/30 bg-emerald-50',
    observacion: 'text-[#B45309] border-[#F59E0B]/40 bg-amber-50',
    critico: 'text-[#EA0029] border-[#EA0029]/30 bg-red-50',
  }[summary.statusLevel];

  return (
    <section
      aria-labelledby="titulo-oficial-bitacora"
      className="bg-white border border-slate-200 rounded-lg overflow-hidden"
    >
      {/* Top Institutional Brand & Title Bar */}
      <div className="px-5 py-5 sm:px-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <DportenisLogo customLogoUrl={customLogoUrl} onChangeLogo={onChangeLogo} />

        <div className="md:text-right">
          <h1
            id="titulo-oficial-bitacora"
            className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#000F9F] uppercase"
          >
            Bitácora de Auditoría Tiendas — Evaluación de Tienda
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            (Para ser llenado por el auditor de plaza)
          </p>
        </div>
      </div>

      {/* Store & Audit Metadata Form Grid */}
      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Sucursal */}
        <div className="md:col-span-2">
          <label htmlFor="field-sucursal" className="block text-xs font-semibold text-slate-700 mb-1">
            Sucursal
          </label>
          <input
            id="field-sucursal"
            type="text"
            value={header.sucursal}
            onChange={(e) => onChangeHeader('sucursal', e.target.value)}
            placeholder="Ej. 2294"
            className="w-full h-10 px-3 rounded border border-slate-300 bg-white text-sm font-mono-nums font-semibold text-slate-900 focus:outline-none focus:border-[#000F9F] focus:ring-2 focus:ring-[#000F9F]/15"
          />
        </div>

        {/* Plaza / Tienda */}
        <div className="md:col-span-4">
          <label htmlFor="field-plaza" className="block text-xs font-semibold text-slate-700 mb-1">
            Plaza / Tienda
          </label>
          <input
            id="field-plaza"
            type="text"
            value={header.plazaTienda}
            onChange={(e) => onChangeHeader('plazaTienda', e.target.value)}
            placeholder="Ej. Morelos - Los Cabos"
            className="w-full h-10 px-3 rounded border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#000F9F] focus:ring-2 focus:ring-[#000F9F]/15"
          />
        </div>

        {/* Fecha de elaboración */}
        <div className="md:col-span-3">
          <label htmlFor="field-fecha" className="block text-xs font-semibold text-slate-700 mb-1">
            Fecha de elaboración
          </label>
          <input
            id="field-fecha"
            type="date"
            value={header.fechaElaboracion}
            onChange={(e) => onChangeHeader('fechaElaboracion', e.target.value)}
            className="w-full h-10 px-3 rounded border border-slate-300 bg-white text-sm font-mono-nums text-slate-900 focus:outline-none focus:border-[#000F9F] focus:ring-2 focus:ring-[#000F9F]/15"
          />
        </div>

        {/* Plantilla & Vacantes */}
        <div className="md:col-span-3 grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="field-plantilla" className="block text-xs font-semibold text-slate-700 mb-1">
              Plantilla
            </label>
            <input
              id="field-plantilla"
              type="number"
              min={0}
              inputMode="numeric"
              value={header.plantilla}
              onChange={(e) => handleNumberChange('plantilla', e.target.value)}
              placeholder="0"
              className="w-full h-10 px-3 rounded border border-slate-300 bg-white text-sm font-mono-nums text-slate-900 focus:outline-none focus:border-[#000F9F] focus:ring-2 focus:ring-[#000F9F]/15"
            />
          </div>
          <div>
            <label htmlFor="field-vacantes" className="block text-xs font-semibold text-slate-700 mb-1">
              Vacantes
            </label>
            <input
              id="field-vacantes"
              type="number"
              min={0}
              inputMode="numeric"
              value={header.vacantes}
              onChange={(e) => handleNumberChange('vacantes', e.target.value)}
              placeholder="0"
              className="w-full h-10 px-3 rounded border border-slate-300 bg-white text-sm font-mono-nums text-slate-900 focus:outline-none focus:border-[#000F9F] focus:ring-2 focus:ring-[#000F9F]/15"
            />
          </div>
        </div>

        {/* Manager de Plaza / Tienda */}
        <div className="md:col-span-6">
          <label htmlFor="field-manager" className="block text-xs font-semibold text-slate-700 mb-1">
            Manager de Plaza / Tienda
          </label>
          <input
            id="field-manager"
            type="text"
            value={header.managerNombre}
            onChange={(e) => onChangeHeader('managerNombre', e.target.value)}
            placeholder="Nombre completo del Manager"
            className="w-full h-10 px-3 rounded border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#000F9F] focus:ring-2 focus:ring-[#000F9F]/15"
          />
        </div>

        {/* Auditor de Plaza */}
        <div className="md:col-span-6">
          <label htmlFor="field-auditor" className="block text-xs font-semibold text-slate-700 mb-1">
            Auditor de Plaza
          </label>
          <input
            id="field-auditor"
            type="text"
            value={header.auditorNombre}
            onChange={(e) => onChangeHeader('auditorNombre', e.target.value)}
            placeholder="Nombre completo del Auditor de Plaza"
            className="w-full h-10 px-3 rounded border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#000F9F] focus:ring-2 focus:ring-[#000F9F]/15"
          />
        </div>
      </div>

      {/* Resultado de la Auditoría (Totales finales + Puntaje Obtenido) */}
      <div className="bg-[#F4F6FA] border-t border-slate-200 px-5 py-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#000F9F]">
              Resultado de la Auditoría (Totales Finales)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Evaluados {summary.evaluatedCount} de {summary.totalCount} conceptos · {summary.grossObtained} / {summary.grossMax} pts brutos
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[0.9fr_1.1fr_1.6fr] gap-3 lg:w-auto">
            <div>
              <label htmlFor="field-faltante-piezas" className="block text-[11px] font-semibold text-slate-700 mb-1">
                Faltante de Piezas
              </label>
              <input
                id="field-faltante-piezas"
                type="number"
                min={0}
                inputMode="numeric"
                value={header.faltantePiezas}
                onChange={(e) => handleNumberChange('faltantePiezas', e.target.value)}
                placeholder="0"
                className="w-full h-10 px-3 rounded border border-slate-300 bg-white text-sm font-mono-nums font-semibold text-slate-900 focus:outline-none focus:border-[#000F9F]"
              />
            </div>

            <div>
              <label htmlFor="field-costo-faltante" className="block text-[11px] font-semibold text-slate-700 mb-1">
                Costo de Faltante ($ MXN)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono-nums text-slate-500">
                  $
                </span>
                <input
                  id="field-costo-faltante"
                  type="number"
                  min={0}
                  step="0.01"
                  inputMode="decimal"
                  value={header.costoFaltante}
                  onChange={(e) => handleNumberChange('costoFaltante', e.target.value)}
                  placeholder="0.00"
                  className="w-full h-10 pl-7 pr-3 rounded border border-slate-300 bg-white text-sm font-mono-nums font-semibold text-slate-900 focus:outline-none focus:border-[#000F9F]"
                />
              </div>
              <span className="sr-only">{formatMxnCurrency(header.costoFaltante)}</span>
            </div>

            <div className={`rounded border px-3.5 py-2 flex flex-col justify-center ${scoreAccentClass}`}>
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-700 whitespace-nowrap">
                Puntaje Obtenido
              </span>
              <div className="flex items-baseline gap-2 whitespace-nowrap">
                <span data-testid="summary-score" className="font-mono-nums text-xl font-bold whitespace-nowrap">
                  {summary.normalizedScore} / 100
                </span>
                <span className="text-xs font-semibold whitespace-nowrap">{summary.statusLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
