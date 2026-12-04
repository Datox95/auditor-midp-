import React from 'react';
import { FilePlus2, Printer, Sparkles } from 'lucide-react';
import { ScoreSummary } from '../types/audit';
import { formatMxnCurrency, toNumericValue } from '../utils/auditCalculations';

interface StickyHeaderProps {
  summary: ScoreSummary;
  faltantePiezas: number | '';
  costoFaltante: number | '';
  sucursal: string;
  onPrint: () => void;
  onLoadExample: () => void;
  onRequestNewAudit: () => void;
}

export const StickyHeader: React.FC<StickyHeaderProps> = ({
  summary,
  faltantePiezas,
  costoFaltante,
  sucursal,
  onPrint,
  onLoadExample,
  onRequestNewAudit,
}) => {
  const semaphoreColors = {
    excelente: 'bg-[#10B981] text-white',
    observacion: 'bg-[#F59E0B] text-slate-950',
    critico: 'bg-[#EA0029] text-white',
  }[summary.statusLevel];

  const piezasNum = toNumericValue(faltantePiezas);

  return (
    <header className="sticky top-0 z-40 bg-[#000F9F] text-white border-b border-[#000A6E] shadow-sm print-hide">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
        {/* Left: Real-time Audit Indicators */}
        <div className="flex items-center justify-between lg:justify-start gap-2.5 sm:gap-4 min-w-0">
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-display font-extrabold tracking-tight text-sm sm:text-base whitespace-nowrap">
              dp auditoría
            </span>
            {sucursal.trim() && (
              <>
                <span className="text-white/40" aria-hidden="true">·</span>
                <span className="text-xs font-medium text-blue-100 whitespace-nowrap">
                  Suc. {sucursal.trim()}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 text-xs whitespace-nowrap shrink-0">
            {/* Puntaje Final 0-100 con semáforo visual + etiqueta textual */}
            <div className="flex items-center gap-1.5">
              <span className="text-blue-200 hidden xl:inline">Puntaje Final:</span>
              <span
                data-testid="header-score"
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono-nums font-bold text-xs whitespace-nowrap shrink-0 ${semaphoreColors}`}
              >
                <span>{summary.normalizedScore} pts</span>
                <span className="font-sans font-semibold text-[11px] opacity-95 hidden sm:inline">
                  · {summary.statusLabel}
                </span>
              </span>
            </div>

            <span className="text-white/30 hidden sm:inline" aria-hidden="true">|</span>

            {/* Faltante de Piezas y Costo */}
            <div className="flex items-center gap-1.5 text-xs whitespace-nowrap shrink-0">
              <span className="text-blue-200 hidden sm:inline">Faltante:</span>
              <strong data-testid="header-faltante-piezas" className="font-mono-nums text-white">
                {piezasNum} pz
              </strong>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span data-testid="header-costo-faltante" className="font-mono-nums font-semibold text-white">
                {formatMxnCurrency(costoFaltante)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Single-line Action Controls */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar shrink-0">
          <button
            type="button"
            onClick={onLoadExample}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Cargar Ejemplo (Suc. 2294)</span>
            <span className="sm:hidden">Ejemplo 2294</span>
          </button>

          <button
            type="button"
            onClick={onRequestNewAudit}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Nueva Bitácora</span>
            <span className="sm:hidden">Nueva</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#EA0029] hover:bg-[#C90023] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Imprimir / Guardar PDF Oficial</span>
            <span className="sm:hidden">Imprimir PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
};
