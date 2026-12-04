import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { PendingItem, SignaturesData } from '../types/audit';
import { SignaturePad } from './SignaturePad';

interface PendingAndSignaturesSectionProps {
  pendings: PendingItem[];
  signatures: SignaturesData;
  managerNombre: string;
  auditorNombre: string;
  onChangePending: (id: string, asunto: string) => void;
  onAddPending: () => void;
  onRemovePending: (id: string) => void;
  onChangeSignature: (role: 'managerFirma' | 'auditorFirma', dataUrl: string | null) => void;
}

export const PendingAndSignaturesSection: React.FC<PendingAndSignaturesSectionProps> = ({
  pendings,
  signatures,
  managerNombre,
  auditorNombre,
  onChangePending,
  onAddPending,
  onRemovePending,
  onChangeSignature,
}) => {
  return (
    <div className="space-y-6">
      {/* SEGUIMIENTO PENDIENTES */}
      <section
        aria-labelledby="heading-seguimiento-pendientes"
        className="bg-white border border-slate-200 rounded-lg overflow-hidden"
      >
        <div className="bg-[#000F9F] text-white px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="heading-seguimiento-pendientes"
            className="font-display text-sm sm:text-base font-bold uppercase tracking-wide"
          >
            Seguimiento Pendientes
          </h2>
          <button
            type="button"
            onClick={onAddPending}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#EA0029] hover:bg-[#C90023] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Agregar pendiente</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F4F6FA] border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-[#000F9F]">
                <th className="py-2.5 px-4 sm:px-5 w-16 text-center">#</th>
                <th className="py-2.5 px-4 sm:px-5">Asunto</th>
                <th className="py-2.5 px-3 w-14 text-center">
                  <span className="sr-only">Eliminar</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {pendings.map((item, index) => (
                <tr
                  key={item.id}
                  className={index % 2 === 1 ? 'bg-[#F4F6FA]/55' : 'bg-white'}
                >
                  <td className="py-2.5 px-4 sm:px-5 text-center font-mono-nums text-xs font-bold text-[#000F9F]">
                    {index + 1}
                  </td>
                  <td className="py-2 px-4 sm:px-5">
                    <label htmlFor={`pending-${item.id}`} className="sr-only">
                      Pendiente {index + 1}
                    </label>
                    <input
                      id={`pending-${item.id}`}
                      type="text"
                      value={item.asunto}
                      onChange={(e) => onChangePending(item.id, e.target.value)}
                      placeholder={`Describa el asunto pendiente #${index + 1}...`}
                      className="w-full h-10 px-3 rounded border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#000F9F]"
                    />
                  </td>
                  <td className="py-2 px-3 text-center">
                    {pendings.length > 4 && (
                      <button
                        type="button"
                        onClick={() => onRemovePending(item.id)}
                        aria-label={`Eliminar pendiente ${index + 1}`}
                        className="p-2 rounded text-slate-400 hover:text-[#EA0029] hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FIRMAS DIGITALES */}
      <section
        aria-labelledby="heading-firmas"
        className="bg-white border border-slate-200 rounded-lg overflow-hidden"
      >
        <div className="bg-[#000F9F] text-white px-4 py-3 sm:px-5">
          <h2
            id="heading-firmas"
            className="font-display text-sm sm:text-base font-bold uppercase tracking-wide"
          >
            Firmas de Conformidad
          </h2>
        </div>

        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-5 bg-[#F4F6FA]/40">
          <SignaturePad
            id="canvas-firma-manager"
            testId="signature-pad-manager"
            label="Nombre y Firma del Manager"
            signerName={managerNombre}
            value={signatures.managerFirma}
            onChange={(url) => onChangeSignature('managerFirma', url)}
          />
          <SignaturePad
            id="canvas-firma-auditor"
            testId="signature-pad-auditor"
            label="Nombre y Firma del Auditor"
            signerName={auditorNombre}
            value={signatures.auditorFirma}
            onChange={(url) => onChangeSignature('auditorFirma', url)}
          />
        </div>
      </section>
    </div>
  );
};
