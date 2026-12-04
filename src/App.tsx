/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AdjustmentsSection } from './components/AdjustmentsSection';
import { ConfirmDialog } from './components/ConfirmDialog';
import { EvaluationSection } from './components/EvaluationSection';
import { HeaderFormSection } from './components/HeaderFormSection';
import { PendingAndSignaturesSection } from './components/PendingAndSignaturesSection';
import { PrintDocumentView } from './components/PrintDocumentView';
import { StickyHeader } from './components/StickyHeader';
import { createEmptyAudit, createExampleAudit2294 } from './data/auditTemplate';
import { AdjustmentsData, AuditDocument, AuditHeaderInfo, SectionId } from './types/audit';
import { calculateAdjustmentsSummary, calculateScoreSummary } from './utils/auditCalculations';

const AUDIT_STORAGE_KEY = 'dp_bitacora_auditoria_v1';
const LOGO_STORAGE_KEY = 'dp_custom_logo_v1';

function loadSavedAudit(): AuditDocument {
  try {
    const raw = localStorage.getItem(AUDIT_STORAGE_KEY);
    if (!raw) return createEmptyAudit();
    const parsed = JSON.parse(raw) as AuditDocument;
    if (!parsed || !parsed.header || !Array.isArray(parsed.items)) {
      return createEmptyAudit();
    }
    return parsed;
  } catch {
    return createEmptyAudit();
  }
}

function loadSavedLogo(): string | null {
  try {
    return localStorage.getItem(LOGO_STORAGE_KEY);
  } catch {
    return null;
  }
}

export default function App() {
  const [audit, setAudit] = useState<AuditDocument>(() => loadSavedAudit());
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(() => loadSavedLogo());
  const [isNewAuditModalOpen, setIsNewAuditModalOpen] = useState(false);

  // Continuous localStorage autosave
  useEffect(() => {
    try {
      localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(audit));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [audit]);

  const handleChangeLogo = (dataUrl: string | null) => {
    setCustomLogoUrl(dataUrl);
    try {
      if (dataUrl) {
        localStorage.setItem(LOGO_STORAGE_KEY, dataUrl);
      } else {
        localStorage.removeItem(LOGO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors silently
    }
  };

  const summary = useMemo(() => calculateScoreSummary(audit.items), [audit.items]);
  const adjustmentsSummary = useMemo(
    () => calculateAdjustmentsSummary(audit.adjustments),
    [audit.adjustments]
  );

  const handleHeaderChange = <K extends keyof AuditHeaderInfo>(
    field: K,
    value: AuditHeaderInfo[K]
  ) => {
    setAudit((prev) => ({
      ...prev,
      header: { ...prev.header, [field]: value },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleSetPoints = (itemId: string, points: number | null) => {
    setAudit((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === itemId ? { ...item, points } : item)),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleSetFolioText = (itemId: string, folioText: string) => {
    setAudit((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === itemId ? { ...item, folioText } : item)),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleSetSectionAllCumple = (sectionId: SectionId) => {
    setAudit((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.sectionId === sectionId ? { ...item, points: item.maxPoints } : item
      ),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleAdjustmentChange = (field: keyof AdjustmentsData, value: number | '') => {
    setAudit((prev) => ({
      ...prev,
      adjustments: { ...prev.adjustments, [field]: value },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handlePendingChange = (id: string, asunto: string) => {
    setAudit((prev) => ({
      ...prev,
      pendings: prev.pendings.map((p) => (p.id === id ? { ...p, asunto } : p)),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleAddPending = () => {
    setAudit((prev) => ({
      ...prev,
      pendings: [
        ...prev.pendings,
        { id: `pend-${Date.now()}-${prev.pendings.length + 1}`, asunto: '' },
      ],
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleRemovePending = (id: string) => {
    setAudit((prev) => {
      if (prev.pendings.length <= 4) return prev;
      return {
        ...prev,
        pendings: prev.pendings.filter((p) => p.id !== id),
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleSignatureChange = (
    role: 'managerFirma' | 'auditorFirma',
    dataUrl: string | null
  ) => {
    setAudit((prev) => ({
      ...prev,
      signatures: { ...prev.signatures, [role]: dataUrl },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleLoadExample = () => {
    setAudit(createExampleAudit2294());
  };

  const handleConfirmNewAudit = () => {
    setAudit(createEmptyAudit());
    setIsNewAuditModalOpen(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA] print:bg-white">
      {/* Interactive On-Screen Workspace */}
      <div className="print-hide">
        <StickyHeader
          summary={summary}
          faltantePiezas={audit.header.faltantePiezas}
          costoFaltante={audit.header.costoFaltante}
          sucursal={audit.header.sucursal}
          onPrint={handlePrint}
          onLoadExample={handleLoadExample}
          onRequestNewAudit={() => setIsNewAuditModalOpen(true)}
        />

        <main className="max-w-6xl mx-auto px-3 sm:px-6 py-6 space-y-6">
          <HeaderFormSection
            header={audit.header}
            summary={summary}
            customLogoUrl={customLogoUrl}
            onChangeLogo={handleChangeLogo}
            onChangeHeader={handleHeaderChange}
          />

          <EvaluationSection
            items={audit.items}
            summary={summary}
            onSetPoints={handleSetPoints}
            onSetFolioText={handleSetFolioText}
            onSetSectionAllCumple={handleSetSectionAllCumple}
          />

          <AdjustmentsSection
            adjustments={audit.adjustments}
            summary={adjustmentsSummary}
            onChangeAdjustment={handleAdjustmentChange}
          />

          <PendingAndSignaturesSection
            pendings={audit.pendings}
            signatures={audit.signatures}
            managerNombre={audit.header.managerNombre}
            auditorNombre={audit.header.auditorNombre}
            onChangePending={handlePendingChange}
            onAddPending={handleAddPending}
            onRemovePending={handleRemovePending}
            onChangeSignature={handleSignatureChange}
          />

          <footer className="pt-2 pb-6 text-center text-xs text-slate-500">
            Comercial D&apos;portenis, S.A. de C.V. · Formato Oficial de Bitácora de Auditoría de Tiendas · Guardado automático local
          </footer>
        </main>
      </div>

      {/* Official 1-Page Letter Printable Sheet */}
      <PrintDocumentView
        audit={audit}
        summary={summary}
        adjustmentsSummary={adjustmentsSummary}
        customLogoUrl={customLogoUrl}
      />

      {/* Confirmation Dialog for Resetting Audit */}
      <ConfirmDialog
        isOpen={isNewAuditModalOpen}
        title="Iniciar Nueva Bitácora"
        description="Se limpiarán todos los datos, puntajes, ajustes, pendientes y firmas de la auditoría actual para iniciar una nueva captura en blanco."
        confirmLabel="Sí, iniciar nueva bitácora"
        cancelLabel="Cancelar"
        onConfirm={handleConfirmNewAudit}
        onCancel={() => setIsNewAuditModalOpen(false)}
      />
    </div>
  );
}
