import React from 'react';
import { AdjustmentsData, AdjustmentsSummary } from '../types/audit';
import {
  formatMxnCurrency,
  formatSignedInteger,
  formatSignedMxnCurrency,
} from '../utils/auditCalculations';

interface AdjustmentsSectionProps {
  adjustments: AdjustmentsData;
  summary: AdjustmentsSummary;
  onChangeAdjustment: (field: keyof AdjustmentsData, value: number | '') => void;
}

export const AdjustmentsSection: React.FC<AdjustmentsSectionProps> = ({
  adjustments,
  summary,
  onChangeAdjustment,
}) => {
  const handleNumberInput = (field: keyof AdjustmentsData, raw: string) => {
    if (raw.trim() === '') {
      onChangeAdjustment(field, '');
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      onChangeAdjustment(field, parsed);
    }
  };

  return (
    <section
      aria-labelledby="heading-ajustes-realizados"
      className="bg-white border border-slate-200 rounded-lg overflow-hidden"
    >
      <div className="bg-[#000F9F] text-white px-4 py-3 sm:px-5 flex items-center justify-between gap-3">
        <h2
          id="heading-ajustes-realizados"
          className="font-display text-sm sm:text-base font-bold uppercase tracking-wide"
        >
          Ajustes Realizados
        </h2>
        <span className="text-xs text-blue-200">Solo totales finales</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F4F6FA] border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-[#000F9F]">
              <th className="py-2.5 px-4 sm:px-5">Tipo de Ajuste</th>
              <th className="py-2.5 px-4 sm:px-5 w-40">Piezas</th>
              <th className="py-2.5 px-4 sm:px-5 w-52">Costo ($ MXN)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {/* ENTRADA */}
            <tr className="bg-white">
              <td className="py-3 px-4 sm:px-5 font-semibold text-slate-900">ENTRADA</td>
              <td className="py-2.5 px-4 sm:px-5">
                <label htmlFor="adj-entrada-piezas" className="sr-only">
                  Entrada Piezas
                </label>
                <input
                  id="adj-entrada-piezas"
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={adjustments.entradaPiezas}
                  onChange={(e) => handleNumberInput('entradaPiezas', e.target.value)}
                  placeholder="0"
                  className="w-full h-10 px-3 rounded border border-slate-300 bg-white font-mono-nums text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#000F9F]"
                />
              </td>
              <td className="py-2.5 px-4 sm:px-5">
                <label htmlFor="adj-entrada-costo" className="sr-only">
                  Entrada Costo MXN
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono-nums text-slate-500">
                    $
                  </span>
                  <input
                    id="adj-entrada-costo"
                    type="number"
                    min={0}
                    step="0.01"
                    inputMode="decimal"
                    value={adjustments.entradaCosto}
                    onChange={(e) => handleNumberInput('entradaCosto', e.target.value)}
                    placeholder="0.00"
                    className="w-full h-10 pl-7 pr-3 rounded border border-slate-300 bg-white font-mono-nums text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#000F9F]"
                  />
                </div>
                <span className="sr-only">{formatMxnCurrency(adjustments.entradaCosto)}</span>
              </td>
            </tr>

            {/* SALIDA */}
            <tr className="bg-[#F4F6FA]/55">
              <td className="py-3 px-4 sm:px-5 font-semibold text-slate-900">SALIDA</td>
              <td className="py-2.5 px-4 sm:px-5">
                <label htmlFor="adj-salida-piezas" className="sr-only">
                  Salida Piezas
                </label>
                <input
                  id="adj-salida-piezas"
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={adjustments.salidaPiezas}
                  onChange={(e) => handleNumberInput('salidaPiezas', e.target.value)}
                  placeholder="0"
                  className="w-full h-10 px-3 rounded border border-slate-300 bg-white font-mono-nums text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#000F9F]"
                />
              </td>
              <td className="py-2.5 px-4 sm:px-5">
                <label htmlFor="adj-salida-costo" className="sr-only">
                  Salida Costo MXN
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono-nums text-slate-500">
                    $
                  </span>
                  <input
                    id="adj-salida-costo"
                    type="number"
                    min={0}
                    step="0.01"
                    inputMode="decimal"
                    value={adjustments.salidaCosto}
                    onChange={(e) => handleNumberInput('salidaCosto', e.target.value)}
                    placeholder="0.00"
                    className="w-full h-10 pl-7 pr-3 rounded border border-slate-300 bg-white font-mono-nums text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#000F9F]"
                  />
                </div>
              </td>
            </tr>

            {/* DIFERENCIA NETA */}
            <tr className="bg-[#F4F6FA] border-t-2 border-[#000F9F]/20">
              <td className="py-3 px-4 sm:px-5 font-bold text-[#000F9F]">
                Diferencia Neta (Entrada − Salida)
              </td>
              <td
                data-testid="adj-net-piezas"
                className={`py-3 px-4 sm:px-5 font-mono-nums font-bold ${
                  summary.netPiezas < 0
                    ? 'text-[#EA0029]'
                    : summary.netPiezas > 0
                    ? 'text-[#047857]'
                    : 'text-slate-900'
                }`}
              >
                {formatSignedInteger(summary.netPiezas)} pzas
              </td>
              <td
                data-testid="adj-net-costo"
                className={`py-3 px-4 sm:px-5 font-mono-nums font-bold ${
                  summary.netCosto < 0
                    ? 'text-[#EA0029]'
                    : summary.netCosto > 0
                    ? 'text-[#047857]'
                    : 'text-slate-900'
                }`}
              >
                {formatSignedMxnCurrency(summary.netCosto)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};
