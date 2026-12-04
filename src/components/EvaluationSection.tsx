import React from 'react';
import { Check, X } from 'lucide-react';
import { AuditItem, ScoreSummary, SectionId } from '../types/audit';
import { clampPoints } from '../utils/auditCalculations';

interface EvaluationSectionProps {
  items: AuditItem[];
  summary: ScoreSummary;
  onSetPoints: (itemId: string, points: number | null) => void;
  onSetFolioText: (itemId: string, text: string) => void;
  onSetSectionAllCumple: (sectionId: SectionId) => void;
}

interface SectionConfig {
  id: SectionId;
  letter: string;
  title: string;
  maxPoints: number;
  obtainedPoints: number;
}

export const EvaluationSection: React.FC<EvaluationSectionProps> = ({
  items,
  summary,
  onSetPoints,
  onSetFolioText,
  onSetSectionAllCumple,
}) => {
  const sections: SectionConfig[] = [
    {
      id: 'admin',
      letter: 'A',
      title: 'Control Administrativo',
      maxPoints: summary.adminMax,
      obtainedPoints: summary.adminObtained,
    },
    {
      id: 'inventory',
      letter: 'B',
      title: 'Control de Inventario',
      maxPoints: summary.inventoryMax,
      obtainedPoints: summary.inventoryObtained,
    },
    {
      id: 'quality',
      letter: 'C',
      title: 'Calidad Operativa',
      maxPoints: summary.qualityMax,
      obtainedPoints: summary.qualityObtained,
    },
  ];

  const handleManualInput = (item: AuditItem, rawValue: string) => {
    if (rawValue.trim() === '') {
      onSetPoints(item.id, null);
      return;
    }
    const parsed = Number(rawValue);
    if (!Number.isNaN(parsed)) {
      onSetPoints(item.id, clampPoints(parsed, item.maxPoints));
    }
  };

  return (
    <div className="space-y-6">
      {sections.map((section) => {
        const sectionItems = items.filter((item) => item.sectionId === section.id);
        let lastSubsection: string | undefined;

        return (
          <section
            key={section.id}
            aria-labelledby={`section-heading-${section.id}`}
            className="bg-white border border-slate-200 rounded-lg overflow-hidden"
          >
            {/* Royal Blue Section Header */}
            <div className="bg-[#000F9F] text-white px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-baseline gap-2.5">
                <h2
                  id={`section-heading-${section.id}`}
                  className="font-display text-sm sm:text-base font-bold uppercase tracking-wide"
                >
                  {section.letter}) {section.title}
                </h2>
                <span className="text-xs text-blue-200 font-mono-nums">
                  ({section.maxPoints} pts brutos)
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSetSectionAllCumple(section.id)}
                  className="text-xs font-medium px-2.5 py-1 rounded bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Marcar todo Cumple
                </button>
                <div
                  data-testid={`subtotal-${section.id}`}
                  className="font-mono-nums text-xs sm:text-sm font-bold bg-white text-[#000F9F] px-2.5 py-1 rounded whitespace-nowrap shrink-0"
                >
                  {section.obtainedPoints} / {section.maxPoints} pts
                </div>
              </div>
            </div>

            {/* Responsive Table */}
            <div className="divide-y divide-slate-200">
              {sectionItems.map((item, idx) => {
                const showSubsectionHeader =
                  item.subsection && item.subsection !== lastSubsection;
                lastSubsection = item.subsection;

                const isCumple = item.points === item.maxPoints;
                const isNoCumple = item.points === 0;
                const isManual =
                  item.points !== null && item.points > 0 && item.points < item.maxPoints;

                return (
                  <React.Fragment key={item.id}>
                    {showSubsectionHeader && (
                      <div className="bg-[#F4F6FA] px-4 py-2 sm:px-5 border-b border-slate-200">
                        <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#000F9F]">
                          {item.subsection}
                        </h3>
                      </div>
                    )}

                    <div
                      className={`px-4 py-3 sm:px-5 flex flex-col md:flex-row md:items-center justify-between gap-3 transition-colors ${
                        idx % 2 === 1 ? 'bg-[#F4F6FA]/55' : 'bg-white'
                      }`}
                    >
                      {/* Concept Label + Optional Folio Field */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          <span className="text-sm font-medium text-slate-900">
                            {item.label}
                          </span>
                          <span className="text-xs font-mono-nums font-semibold text-slate-500">
                            Máx. {item.maxPoints} pts
                          </span>
                        </div>

                        {item.hasFolioField && (
                          <div className="mt-2 flex items-center gap-2 max-w-xs">
                            <label
                              htmlFor={`folio-${item.id}`}
                              className="text-xs font-semibold text-slate-600 whitespace-nowrap"
                            >
                              Folio registrado:
                            </label>
                            <input
                              id={`folio-${item.id}`}
                              type="text"
                              value={item.folioText ?? ''}
                              onChange={(e) => onSetFolioText(item.id, e.target.value)}
                              placeholder="Ej. 919 registrada"
                              className="flex-1 h-8 px-2.5 rounded border border-slate-300 bg-white text-xs font-mono-nums text-slate-900 focus:outline-none focus:border-[#000F9F]"
                            />
                          </div>
                        )}
                      </div>

                      {/* Tactile Quick Actions + Manual Adjustment */}
                      <div className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap">
                        <button
                          type="button"
                          onClick={() => onSetPoints(item.id, item.maxPoints)}
                          aria-pressed={isCumple}
                          aria-label={`Cumple: ${item.label}`}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            isCumple
                              ? 'bg-[#10B981] border-[#10B981] text-white'
                              : 'bg-white border-slate-300 text-slate-700 hover:border-[#10B981] hover:text-[#047857]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Cumple ({item.maxPoints})</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSetPoints(item.id, 0)}
                          aria-pressed={isNoCumple}
                          aria-label={`No Cumple: ${item.label}`}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            isNoCumple
                              ? 'bg-[#EA0029] border-[#EA0029] text-white'
                              : 'bg-white border-slate-300 text-slate-700 hover:border-[#EA0029] hover:text-[#EA0029]'
                          }`}
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>No Cumple (0)</span>
                        </button>

                        <div className="flex items-center gap-1.5 ml-1">
                          <label htmlFor={`pts-${item.id}`} className="sr-only">
                            Ajuste manual de puntos para {item.label}
                          </label>
                          <input
                            id={`pts-${item.id}`}
                            type="number"
                            min={0}
                            max={item.maxPoints}
                            inputMode="numeric"
                            value={item.points === null ? '' : item.points}
                            onChange={(e) => handleManualInput(item, e.target.value)}
                            placeholder="—"
                            title="Ajuste manual de puntos"
                            className={`w-14 h-10 px-2 text-center rounded border text-sm font-mono-nums font-bold focus:outline-none focus:border-[#000F9F] ${
                              isManual
                                ? 'border-[#F59E0B] bg-amber-50 text-amber-900'
                                : 'border-slate-300 bg-white text-slate-900'
                            }`}
                          />
                          <span className="text-xs font-mono-nums text-slate-500">pts</span>
                        </div>
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
