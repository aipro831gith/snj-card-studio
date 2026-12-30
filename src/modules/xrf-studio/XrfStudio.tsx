import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import {
  Camera,
  Download,
  Eye,
  EyeOff,
  Printer,
  RefreshCw,
  CheckCircle2,
  X,
} from 'lucide-react';
import { DPI_SPECS, type BusinessProfile, type DpiSpec, type XrfCardData } from '@/shared/contracts';
import { calculateKaratSplit, parseKaratInput } from '@/shared/math/karatSplit';
import { issueNextCertId } from '@/db/dexieDb';
import { PhotoCropModal } from '@/modules/photo-cropper/PhotoCropModal';
import { exportXrfCardPng, renderXrfCardToCanvas } from './cardRenderer';

interface XrfStudioProps {
  activeProfile: BusinessProfile;
  onToast: (message: string) => void;
}

function todayFormatted(): string {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}

export function XrfStudio({ activeProfile, onToast }: XrfStudioProps) {
  const initialSplit = calculateKaratSplit(18.13);
  const [card, setCard] = useState<XrfCardData>({
    certId: '524287',
    date: todayFormatted(),
    customerName: '',
    customerPhone: '',
    itemName: 'Gold Jhumka',
    weightGrams: '12.45',
    karatInput: initialSplit.karatDisplay,
    metalNames: ['Gold', 'Silver', 'Copper', 'Other'],
    metalPcts: [
      initialSplit.goldPct,
      initialSplit.silverPct,
      initialSplit.copperPct,
      initialSplit.otherPct,
    ],
    showLogo: true,
    photoDataUrl: null,
  });

  const [selectedSpec, setSelectedSpec] = useState<DpiSpec>(DPI_SPECS[0]);
  const [exporting, setExporting] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const previewRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = previewRef.current;
    if (!canvas) return;
    renderXrfCardToCanvas(canvas, 1011, 638, card, activeProfile);
  }, [card, activeProfile]);

  const handleEnterNext = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const form = e.currentTarget.form;
    if (!form) return;
    const inputs = Array.from(form.querySelectorAll<HTMLInputElement>('input[data-flow="true"]'));
    const idx = inputs.indexOf(e.currentTarget);
    if (idx >= 0 && idx < inputs.length - 1) {
      inputs[idx + 1].focus();
    }
  };

  const handleKaratChange = (val: string) => {
    setCard((prev) => {
      const parsed = parseKaratInput(val);
      if (!parsed) return { ...prev, karatInput: val };
      const split = calculateKaratSplit(parsed);
      return {
        ...prev,
        karatInput: val.toUpperCase().endsWith('K') ? val.toUpperCase() : val,
        metalPcts: [split.goldPct, split.silverPct, split.copperPct, split.otherPct],
      };
    });
  };

  const handleNewCertId = async () => {
    const { certId } = await issueNextCertId();
    setCard((prev) => ({ ...prev, certId }));
    onToast(`Issued unique Cert. ID #${certId}`);
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCropSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportXrfCardPng(card, activeProfile, selectedSpec);
      onToast(`Exported ${selectedSpec.label} (${selectedSpec.widthPx}×${selectedSpec.heightPx} px)`);
    } catch {
      onToast('Export failed. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col lg:flex-row">
      {/* Live Card Preview Stage (Sticky on mobile top, Right flexible stage on desktop) */}
      <section className="stage-dots order-1 flex flex-col items-center justify-center p-4 lg:order-2 lg:flex-1 lg:p-10">
        <div className="w-full max-w-2xl">
          <canvas
            ref={previewRef}
            onClick={() => setCropSrc(card.photoDataUrl || './assets/default_jhumka_clean.jpg')}
            className="h-auto w-full cursor-pointer rounded-2xl border"
            style={{
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-stage)',
            }}
            title="Click to crop or rotate jewellery photo"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedSpec.id}
                onChange={(e) => {
                  const found = DPI_SPECS.find((s) => s.id === e.target.value);
                  if (found) setSelectedSpec(found);
                }}
                aria-label="Export DPI preset"
                className="input-snj w-auto min-w-[190px] text-xs font-medium"
              >
                {DPI_SPECS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleExport}
                disabled={exporting}
                className="btn-primary-snj inline-flex items-center gap-2 px-5 text-sm"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                <span>{exporting ? 'Exporting...' : `Export ${selectedSpec.shortLabel}`}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setChecklistOpen(true)}
              className="btn-ghost-snj inline-flex items-center gap-1.5 px-3 text-xs"
            >
              <Printer className="h-4 w-4" strokeWidth={1.5} />
              <span>Epson L8050 Checklist</span>
            </button>
          </div>
        </div>
      </section>

      {/* Left Editor Panel */}
      <aside
        className="order-2 w-full border-t p-4 sm:p-6 lg:order-1 lg:w-[390px] lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-t-0"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">XRF Certificate</h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Press Enter to jump to the next field.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCard((p) => ({ ...p, showLogo: !p.showLogo }))}
            className="btn-ghost-snj inline-flex items-center gap-1.5 px-3 text-xs"
            title="Toggle business logo on card"
          >
            {card.showLogo ? (
              <Eye className="h-4 w-4" strokeWidth={1.5} style={{ color: 'var(--accent-gold)' }} />
            ) : (
              <EyeOff className="h-4 w-4" strokeWidth={1.5} />
            )}
            <span>Logo</span>
          </button>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {/* Cert ID & Date */}
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-semibold">
              Cert. ID (6-Digit)
              <div className="mt-1 flex gap-1.5">
                <input
                  data-flow="true"
                  onKeyDown={handleEnterNext}
                  className="input-snj font-mono-num"
                  value={card.certId}
                  onChange={(e) => setCard({ ...card, certId: e.target.value })}
                />
                <button
                  type="button"
                  onClick={handleNewCertId}
                  aria-label="Generate next unique certificate ID"
                  className="btn-ghost-snj flex w-11 shrink-0 items-center justify-center p-0"
                >
                  <RefreshCw className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </label>
            <label className="block text-xs font-semibold">
              Date
              <input
                data-flow="true"
                onKeyDown={handleEnterNext}
                className="input-snj mt-1 font-mono-num"
                value={card.date}
                onChange={(e) => setCard({ ...card, date: e.target.value })}
              />
            </label>
          </div>

          {/* Optional Customer & Item */}
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-semibold">
              Customer Name
              <input
                data-flow="true"
                onKeyDown={handleEnterNext}
                className="input-snj mt-1"
                value={card.customerName}
                onChange={(e) => setCard({ ...card, customerName: e.target.value })}
                placeholder="Optional"
              />
            </label>
            <label className="block text-xs font-semibold">
              Phone
              <input
                data-flow="true"
                onKeyDown={handleEnterNext}
                className="input-snj mt-1 font-mono-num"
                value={card.customerPhone}
                onChange={(e) => setCard({ ...card, customerPhone: e.target.value })}
                placeholder="Optional"
              />
            </label>
          </div>

          <label className="block text-xs font-semibold">
            Item Description
            <input
              data-flow="true"
              onKeyDown={handleEnterNext}
              className="input-snj mt-1"
              value={card.itemName}
              onChange={(e) => setCard({ ...card, itemName: e.target.value })}
              placeholder="Gold Jhumka"
            />
          </label>

          {/* Weight & Karat Auto-Split */}
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-semibold">
              Weight (grams)
              <input
                data-flow="true"
                onKeyDown={handleEnterNext}
                className="input-snj mt-1 font-mono-num"
                value={card.weightGrams}
                onChange={(e) => setCard({ ...card, weightGrams: e.target.value })}
                placeholder="12.45"
              />
            </label>
            <label className="block text-xs font-semibold">
              Product Karat
              <input
                data-flow="true"
                onKeyDown={handleEnterNext}
                className="input-snj mt-1 font-mono-num font-semibold"
                value={card.karatInput}
                onChange={(e) => handleKaratChange(e.target.value)}
                placeholder="18.13K"
              />
            </label>
          </div>

          {/* 4 Metal Manual Overrides */}
          <div
            className="rounded-xl border p-3"
            style={{ backgroundColor: 'var(--bg-surface-subtle)', borderColor: 'var(--border-subtle)' }}
          >
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Metal Breakdown (100.00% Basis-Points)
            </p>
            <div className="space-y-2">
              {card.metalNames.map((name, i) => (
                <div key={i} className="grid grid-cols-[1fr_92px] gap-2">
                  <input
                    className="input-snj h-10 min-h-[40px] text-xs font-semibold"
                    value={name}
                    aria-label={`Metal ${i + 1} name`}
                    onChange={(e) => {
                      const next = [...card.metalNames] as [string, string, string, string];
                      next[i] = e.target.value;
                      setCard({ ...card, metalNames: next });
                    }}
                  />
                  <input
                    className="input-snj h-10 min-h-[40px] font-mono-num text-right text-xs"
                    value={card.metalPcts[i]}
                    aria-label={`${name} percentage`}
                    onChange={(e) => {
                      const next = [...card.metalPcts] as [string, string, string, string];
                      next[i] = e.target.value;
                      setCard({ ...card, metalPcts: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Photo Upload & Crop Trigger */}
          <div className="flex gap-2">
            <label className="btn-ghost-snj inline-flex flex-1 cursor-pointer items-center justify-center gap-2 text-xs">
              <Camera className="h-4 w-4" strokeWidth={1.5} />
              <span>Upload Photo</span>
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
            </label>
            <button
              type="button"
              onClick={() => setCropSrc(card.photoDataUrl || './assets/default_jhumka_clean.jpg')}
              className="btn-ghost-snj flex-1 text-xs"
            >
              Crop / Rotate
            </button>
          </div>
        </form>
      </aside>

      {/* S-05 Crop Modal */}
      <PhotoCropModal
        isOpen={Boolean(cropSrc)}
        imageSrc={cropSrc ?? ''}
        onCancel={() => setCropSrc(null)}
        onApply={(dataUrl) => {
          setCard((p) => ({ ...p, photoDataUrl: dataUrl }));
          setCropSrc(null);
          onToast('Cropped photo applied to card.');
        }}
      />

      {/* Epson Photo+ Print Checklist Drawer */}
      {checklistOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Epson L8050 Print Checklist"
        >
          <div className="card-snj w-full max-w-md p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold">Epson L8050 Checklist</h3>
              <button
                type="button"
                onClick={() => setChecklistOpen(false)}
                aria-label="Close checklist"
                className="flex h-10 w-10 items-center justify-center rounded-lg"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <ul className="space-y-3 text-sm">
              {[
                'Open exported PNG inside Epson Photo+ (v4.0.4.0)',
                'Select 2-Card PVC Tray (CR80: 85.60 × 53.98 mm)',
                'Set Scale to 100% (Do NOT fit to page)',
                'Enable Quiet Mode: ON for sharper ink laydown',
                'Set Color Density: -15% to -20% on glossy PVC',
              ].map((step) => (
                <li key={step} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    style={{ color: 'var(--status-success)' }}
                  />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setChecklistOpen(false)}
                className="btn-primary-snj px-5 text-sm"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
