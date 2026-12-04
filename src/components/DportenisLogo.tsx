import React, { useRef } from 'react';
import { RotateCcw, Upload } from 'lucide-react';

interface DportenisLogoProps {
  customLogoUrl: string | null;
  onChangeLogo?: (dataUrl: string | null) => void;
  compact?: boolean;
  showUploadControls?: boolean;
}

export function DportenisMarkSvg({ className = 'w-12 h-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Interlocked geometric "d" and "p" in Corporate Royal Blue #000F9F */}
      {/* "d" vertical stem + lower-left bowl */}
      <path
        d="M32 7V43.5C32 45.4 30.6 47 28.5 47H18.5C10.5 47 5.5 41.6 5.5 34C5.5 26.4 10.5 21 18.5 21H25.5"
        stroke="#000F9F"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19" cy="34" r="7.5" fill="none" stroke="#000F9F" strokeWidth="6.5" />

      {/* "p" descending stem + upper-right bowl interlocking with "d" */}
      <path
        d="M40 53V16.5C40 14.6 41.4 13 43.5 13H53.5C61.5 13 66.5 18.4 66.5 26C66.5 33.6 61.5 39 53.5 39H46.5"
        stroke="#000F9F"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="53" cy="26" r="7.5" fill="none" stroke="#000F9F" strokeWidth="6.5" />

      {/* Dynamic Sport Red #EA0029 diagonal speed accent */}
      <path
        d="M27.5 48.5L44.5 11.5"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M28.5 47.5L43.5 12.5"
        stroke="#EA0029"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <circle cx="44.5" cy="11.5" r="2.6" fill="#EA0029" />
    </svg>
  );
}

export const DportenisLogo: React.FC<DportenisLogoProps> = ({
  customLogoUrl,
  onChangeLogo,
  compact = false,
  showUploadControls = true,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !onChangeLogo) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-3">
        {customLogoUrl ? (
          <img
            src={customLogoUrl}
            alt="Logotipo Grupo dportenis"
            referrerPolicy="no-referrer"
            className={`${compact ? 'h-9 max-w-[130px]' : 'h-12 max-w-[170px]'} w-auto object-contain shrink-0`}
          />
        ) : (
          <div className="flex items-center gap-2.5 shrink-0">
            <DportenisMarkSvg className={compact ? 'w-10 h-8' : 'w-12 h-10'} />
            <div className="flex flex-col leading-none">
              <span
                className={`font-display font-extrabold tracking-[-0.04em] text-[#000F9F] ${
                  compact ? 'text-xl' : 'text-[26px]'
                }`}
              >
                dportenis
              </span>
              <span
                className={`text-slate-600 font-medium tracking-tight ${
                  compact ? 'text-[9.5px] mt-0.5' : 'text-[11px] mt-1'
                }`}
              >
                Comercial D&apos;portenis, S.A. de C.V. • Auditoría de Tiendas
              </span>
            </div>
          </div>
        )}

        {customLogoUrl && (
          <div className="flex flex-col leading-none">
            <span
              className={`text-slate-600 font-medium tracking-tight ${
                compact ? 'text-[9.5px]' : 'text-[11px]'
              }`}
            >
              Comercial D&apos;portenis, S.A. de C.V. • Auditoría de Tiendas
            </span>
          </div>
        )}
      </div>

      {showUploadControls && onChangeLogo && (
        <div className="flex items-center gap-2 print-hide">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/svg+xml,image/webp"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Seleccionar archivo de logotipo PNG o SVG"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#000F9F] hover:text-[#EA0029] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Upload className="w-3 h-3" aria-hidden="true" />
            <span>Cambiar logo (PNG/SVG)</span>
          </button>
          {customLogoUrl && (
            <>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onChangeLogo(null)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Restaurar oficial</span>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};
