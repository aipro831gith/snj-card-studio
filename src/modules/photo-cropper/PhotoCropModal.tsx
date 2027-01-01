import { useEffect, useRef, useState } from 'react';
import { RotateCcw, RotateCw, X, Check } from 'lucide-react';
import type { CropMode } from '@/shared/contracts';
import { computeAutoZoomCoverScale, EXTERIOR_FILL_HEX } from './cropMath';

interface PhotoCropModalProps {
  isOpen: boolean;
  imageSrc: string;
  onCancel: () => void;
  onApply: (croppedDataUrl: string) => void;
}

const CROP_W = 360;
const CROP_H = 420;

export function PhotoCropModal({ isOpen, imageSrc, onCancel, onApply }: PhotoCropModalProps) {
  const [mode, setMode] = useState<CropMode>('4-dot');
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const draggingRef = useRef<{ startX: number; startY: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    if (!isOpen || !imageSrc) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imgRef.current = img;
      draw();
    };
    img.src = imageSrc;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, imageSrc]);

  const draw = () => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Locked Custom Rule: Solid Matte Black (#000000) exterior fill before drawing rotated image
    ctx.fillStyle = EXTERIOR_FILL_HEX;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // WhatsApp-style full-image fit (contain) so large 16:9 photos open 100% visible — never pre-cropped
    const fitBase = Math.min(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
    const autoZoom = mode === '4-dot' ? computeAutoZoomCoverScale(rotation, canvas.width, canvas.height) : 1;
    const finalScale = fitBase * (rotation === 0 ? 1 : autoZoom) * zoom;

    ctx.save();
    ctx.translate(canvas.width / 2 + offsetX, canvas.height / 2 + offsetY);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(finalScale, finalScale);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    ctx.restore();
  };

  useEffect(() => {
    if (isOpen) draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, mode, rotation, zoom, offsetX, offsetY]);

  if (!isOpen) return null;

  const handleReset = () => {
    setRotation(0);
    setZoom(1);
    setOffsetX(0);
    setOffsetY(0);
  };

  const handleApply = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    onApply(canvas.toDataURL('image/jpeg', 0.94));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Crop and Rotate Jewellery Photo"
    >
      <div className="card-snj flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b px-5 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <h2 className="font-display text-2xl font-bold">Photo Crop & Tilt</h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {mode === '4-dot'
                ? '4-Dot Fixed: Auto-zoom keeps corners filled'
                : '6-Dot Master: Free tilt with solid #000000 exterior fill'}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close crop modal"
            className="flex h-10 w-10 items-center justify-center rounded-lg"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="overflow-y-auto p-5">
          {/* Mode Toggle */}
          <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl p-1" style={{ backgroundColor: 'var(--bg-surface-subtle)' }}>
            {(['4-dot', '6-dot'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className="min-h-[40px] rounded-lg text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: mode === m ? 'var(--bg-surface)' : 'transparent',
                  color: mode === m ? 'var(--text-primary)' : 'var(--text-muted)',
                  border: mode === m ? '1px solid var(--accent-gold)' : '1px solid transparent',
                }}
              >
                {m === '4-dot' ? '4-Dot Fixed (Auto-Zoom)' : '6-Dot Master (Free + #000000)'}
              </button>
            ))}
          </div>

          {/* Interactive Crop Canvas */}
          <div className="flex justify-center">
            <canvas
              ref={canvasRef}
              width={CROP_W}
              height={CROP_H}
              className="max-h-[42vh] w-auto cursor-grab touch-none rounded-xl border active:cursor-grabbing"
              style={{ borderColor: 'var(--accent-gold)', backgroundColor: EXTERIOR_FILL_HEX }}
              onPointerDown={(e) => {
                draggingRef.current = { startX: e.clientX, startY: e.clientY, ox: offsetX, oy: offsetY };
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

          {/* Controls */}
          <div className="mt-5 space-y-4">
            <div>
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span>Rotate (0°–360°)</span>
                <span className="font-mono-num">{rotation}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span>Zoom</span>
                <span className="font-mono-num">{zoom.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setRotation((r) => (r - 90 + 360) % 360)}
                className="btn-ghost-snj inline-flex flex-1 items-center justify-center gap-1.5 px-3 text-xs"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.5} /> -90°
              </button>
              <button
                type="button"
                onClick={() => setRotation((r) => (r + 90) % 360)}
                className="btn-ghost-snj inline-flex flex-1 items-center justify-center gap-1.5 px-3 text-xs"
              >
                <RotateCw className="h-4 w-4" strokeWidth={1.5} /> +90°
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="btn-ghost-snj flex-1 px-3 text-xs"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t px-5 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <button type="button" onClick={onCancel} className="btn-ghost-snj px-4 text-sm">
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="btn-primary-snj inline-flex items-center gap-1.5 px-5 text-sm"
          >
            <Check className="h-4 w-4" strokeWidth={2} /> Apply Crop
          </button>
        </div>
      </div>
    </div>
  );
}
