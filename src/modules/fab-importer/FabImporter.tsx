import { useState, type ChangeEvent } from 'react';
import { Copy, FileCode2, Plus, X } from 'lucide-react';
import { MASTER_AI_CARD_PROMPT } from './masterAiPrompt';

interface FabImporterProps {
  onImportTemplate: (input: {
    name: string;
    htmlSource: string;
    kind: 'IMPORTED_HTML' | 'IMPORTED_SVG';
  }) => Promise<void>;
  onToast: (message: string) => void;
}

export function FabImporter({ onImportTemplate, onToast }: FabImporterProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [tplName, setTplName] = useState('');
  const [tplSource, setTplSource] = useState('');
  const [tplKind, setTplKind] = useState<'IMPORTED_HTML' | 'IMPORTED_SVG'>('IMPORTED_HTML');

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(MASTER_AI_CARD_PROMPT);
      onToast('2-Step AI Card Prompt copied to clipboard.');
    } catch {
      onToast('Could not access clipboard. Please copy manually.');
    }
    setMenuOpen(false);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isSvg = file.name.toLowerCase().endsWith('.svg');
    setTplKind(isSvg ? 'IMPORTED_SVG' : 'IMPORTED_HTML');
    if (!tplName) {
      setTplName(file.name.replace(/\.(html|htm|svg)$/i, ''));
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setTplSource(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleSave = async () => {
    if (!tplSource.trim()) return;
    await onImportTemplate({
      name: tplName.trim() || 'Imported Card Template',
      htmlSource: tplSource,
      kind: tplKind,
    });
    setTplName('');
    setTplSource('');
    setImportModalOpen(false);
    onToast('Template imported into offline library.');
  };

  return (
    <>
      <div
        className="fixed right-6 z-40 flex flex-col items-end gap-3"
        style={{ bottom: 'calc(24px + env(safe-area-inset-bottom, 0px))' }}
      >
        {menuOpen && (
          <div className="animate-panel-in flex flex-col items-end gap-2">
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="card-snj inline-flex min-h-[44px] items-center gap-2.5 px-4 text-sm font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              <Copy className="h-4 w-4" strokeWidth={1.5} style={{ color: 'var(--accent-gold)' }} />
              <span>Copy AI Prompt for Designing</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setImportModalOpen(true);
              }}
              className="card-snj inline-flex min-h-[44px] items-center gap-2.5 px-4 text-sm font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              <FileCode2 className="h-4 w-4" strokeWidth={1.5} style={{ color: 'var(--accent-gold)' }} />
              <span>Import New Template</span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close action menu' : 'Open template actions'}
          className="flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform duration-150 hover:scale-105"
          style={{
            backgroundColor: 'var(--accent-gold)',
            color: '#1C1714',
          }}
        >
          {menuOpen ? (
            <X className="h-6 w-6" strokeWidth={2} />
          ) : (
            <Plus className="h-6 w-6" strokeWidth={2} />
          )}
        </button>
      </div>

      {importModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Import New Template"
        >
          <div className="card-snj w-full max-w-lg p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold">Import New Template</h2>
              <button
                type="button"
                onClick={() => setImportModalOpen(false)}
                aria-label="Close import dialog"
                className="flex h-10 w-10 items-center justify-center rounded-lg"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-semibold">
                Template Name
                <input
                  className="input-snj mt-1"
                  value={tplName}
                  onChange={(e) => setTplName(e.target.value)}
                  placeholder="e.g. Royal Wedding Gold Card"
                />
              </label>

              <div>
                <span className="block text-xs font-semibold">Upload .html or .svg file</span>
                <input
                  type="file"
                  accept=".html,.htm,.svg"
                  onChange={handleFileUpload}
                  className="mt-1.5 block w-full text-sm"
                />
              </div>

              <label className="block text-xs font-semibold">
                Or paste HTML / SVG code directly
                <textarea
                  rows={5}
                  value={tplSource}
                  onChange={(e) => setTplSource(e.target.value)}
                  placeholder="<!doctype html>..."
                  className="input-snj mt-1 py-2 font-mono-num text-xs"
                />
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setImportModalOpen(false)}
                className="btn-ghost-snj px-4 text-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={!tplSource.trim()}
                className="btn-primary-snj px-5 text-sm"
              >
                Save to Library
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
