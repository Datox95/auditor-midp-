import React, { useEffect, useRef } from 'react';
import { Eraser } from 'lucide-react';

interface SignaturePadProps {
  id: string;
  label: string;
  signerName: string;
  value: string | null;
  onChange: (dataUrl: string | null) => void;
  testId: string;
}

const CANVAS_WIDTH = 640;
const CANVAS_HEIGHT = 200;

export const SignaturePad: React.FC<SignaturePadProps> = ({
  id,
  label,
  signerName,
  value,
  onChange,
  testId,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const hasStrokeRef = useRef(false);

  // Sync external value (loaded from localStorage or cleared) onto the canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    if (!value) {
      hasStrokeRef.current = false;
      return;
    }

    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      ctx.drawImage(img, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      hasStrokeRef.current = true;
    };
    img.src = value;
  }, [value]);

  const getCoordinates = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_WIDTH / rect.width;
    const scaleY = CANVAS_HEIGHT / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic mouse events may not have an active pointer capture id
    }
    const { x, y } = getCoordinates(e);

    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.01, y + 0.01);
    ctx.stroke();

    isDrawingRef.current = true;
    hasStrokeRef.current = true;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const finishStroke = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (!canvas || !hasStrokeRef.current) return;
    onChange(canvas.toDataURL('image/png'));
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }
    hasStrokeRef.current = false;
    onChange(null);
  };

  return (
    <div className="border border-slate-200 rounded-lg p-4 bg-white flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-bold uppercase tracking-wide text-[#000F9F]">
          {label}
        </label>
        <button
          type="button"
          onClick={handleClear}
          aria-label={`Borrar firma: ${label}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Borrar firma</span>
        </button>
      </div>

      <div className="relative rounded border border-dashed border-slate-300 bg-[#F4F6FA]/60 overflow-hidden">
        <canvas
          id={id}
          data-testid={testId}
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          className="w-full h-36 touch-none cursor-crosshair block"
          aria-label={`Área para firmar: ${label}`}
        />
        {!value && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="text-xs text-slate-400 select-none">
              Firme aquí con dedo, stylus o mouse
            </span>
          </div>
        )}
      </div>

      <div className="pt-1 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
        <span className="truncate font-medium text-slate-800">
          {signerName.trim() ? signerName.trim() : 'Nombre completo pendiente'}
        </span>
        <span className="text-[11px] text-slate-500 whitespace-nowrap shrink-0">
          {value ? 'Firma capturada' : 'Sin firma'}
        </span>
      </div>
    </div>
  );
};
