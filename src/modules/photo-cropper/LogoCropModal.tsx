import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';

interface LogoCropModalProps {
  isOpen: boolean;
  imageSrc: string;
  onCancel: () => void;
  onApply: (croppedPngDataUrl: string) => void;
}

const SIZE = 320;
const EXPORT_SIZE = 512;

/**
 * Google Profile Photo style CIRCULAR logo cropper.
 * Supports drag-to-move, zoom in/out, and transparent PNG circular export with golden ring preview.
 */
export function LogoCropModal({ isOpen, imageSrc, onCancel, onApply }: LogoCropModalProps) {
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const draggingRef = useRef<{ startX: number; startY: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    if (!isOpen || !imageSrc) return;
    setZoom(1);
    setOffsetX(0);
    setOffsetY(0);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imgRef.current = img;
      drawPreview();
    };
    img.src = imageSrc;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, imageSrc]);

  const renderToCanvas = (
    canvas: HTMLCanvasElement,
    canvasSize: number,
    withRing: boolean
  ) => {
    const img = imgRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx || !img) return;

    ctx.clearRect(0, 0, canvasSize, canvasSize);
    const r = canvasSize / 2 - (withRing ? 6 : 0);
    const cx = canvasSize / 2;
    const cy = canvasSize / 2;
    const scaleFactor = canvasSize / SIZE;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    const fitScale = Math.max((r * 2) / img.naturalWidth, (r * 2) / img.naturalHeight);
    const finalScale = fitScale * zoom;
    ctx.translate(cx + offsetX * scaleFactor, cy + offsetY * scaleFactor);
    ctx.scale(finalScale, finalScale);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    ctx.restore();

    if (withRing) {
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const drawPreview = () => {
    if (canvasRef.current) {
      renderToCanvas(canvasRef.current, SIZE, true);
    }
  };

  useEffect(() => {
    if (isOpen) drawPreview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, zoom, offsetX, offsetY]);

  if (!isOpen) return null;

  const handleApply = () => {
    const out = document.createElement('canvas');
    out.width = EXPORT_SIZE;
    out.height = EXPORT_SIZE;
    renderToCanvas(out, EXPORT_SIZE, false);
    onApply(out.toDataURL('image/png'));
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Crop Logo in Circle"
    >
      <div className="card-snj flex w-full max-w-md flex-col overflow-hidden">
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <h2 className="font-display text-2xl font-bold">Circular Logo Crop</h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Drag to move inside the gold ring, zoom to fit.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close logo crop dialog"
            className="flex h-10 w-10 items-center justify-center rounded-lg"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-5">
          <div className="flex justify-center">
            <canvas
              ref={canvasRef}
              width={SIZE}
              height={SIZE}
              className="h-[260px] w-[260px] cursor-grab touch-none rounded-full active:cursor-grabbing"
              style={{
                background:
                  'repeating-conic-gradient(rgba(128,128,128,0.16) 0% 25%, transparent 0% 50%) 50% / 18px 18px',
              }}
              onPointerDown={(e) => {
                draggingRef.current = {
                  startX: e.clientX,
                  startY: e.clientY,
                  ox: offsetX,
                  oy: offsetY,
                };
                (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                setOffsetX(draggingRef.current.ox + (e.clientX - draggingRef.current.startX));
                setOffsetY(draggingRef.current.oy + (e.clientY - draggingRef.current.startY));
              }}
              onPointerUp={() => {
                draggingRef.current = null;
              }}
            />
          </div>

          <div className="mt-5 space-y-3">
            <div>
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span>Zoom / Size</span>
                <span className="font-mono-num">{zoom.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setOffsetX(0);
                setOffsetY(0);
              }}
              className="btn-ghost-snj inline-flex w-full items-center justify-center gap-1.5 text-xs"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.5} /> Reset Position & Zoom
            </button>
          </div>
        </div>

        <div
          className="flex justify-end gap-2 border-t px-5 py-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <button type="button" onClick={onCancel} className="btn-ghost-snj px-4 text-sm">
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="btn-primary-snj inline-flex items-center gap-1.5 px-5 text-sm"
          >
            <Check className="h-4 w-4" strokeWidth={2} /> Apply Logo
          </button>
        </div>
      </div>
    </div>
  );
}
