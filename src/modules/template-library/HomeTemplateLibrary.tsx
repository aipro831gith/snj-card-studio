import { Star, Trash2, Layers, Sparkles } from 'lucide-react';
import type { TemplateRecord } from '@/shared/contracts';

interface HomeTemplateLibraryProps {
  templates: TemplateRecord[];
  onOpenTemplate: (tpl: TemplateRecord) => void;
  onToggleDefault: (id: string) => void;
  onDeleteTemplate: (id: string) => void;
}

export function HomeTemplateLibrary({
  templates,
  onOpenTemplate,
  onToggleDefault,
  onDeleteTemplate,
}: HomeTemplateLibraryProps) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--accent-gold)' }}>
            Offline Template Vault
          </p>
          <h1 className="font-display text-3xl font-bold sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
            Template Library
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
            Tap any card to open its studio workspace. Star one template to auto-launch it on open.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          <Layers className="h-4 w-4" strokeWidth={1.5} style={{ color: 'var(--accent-gold)' }} />
          <span>{templates.length} {templates.length === 1 ? 'Template' : 'Templates'} Ready Offline</span>
        </div>
      </div>

      {templates.length === 0 ? (
        <div className="card-snj flex flex-col items-center justify-center p-12 text-center">
          <Sparkles className="mb-3 h-8 w-8" strokeWidth={1.5} style={{ color: 'var(--accent-gold)' }} />
          <p className="font-display text-2xl font-semibold">No templates yet</p>
          <p className="mt-1 max-w-sm text-sm" style={{ color: 'var(--text-muted)' }}>
            Tap the golden + button at the bottom right to import an HTML or SVG card template.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((tpl) => (
            <div
              key={tpl.id}
              className="card-snj group flex flex-col overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => onOpenTemplate(tpl)}
                className="relative block aspect-[85.6/54] w-full overflow-hidden text-left"
                style={{ backgroundColor: 'var(--bg-surface-subtle)' }}
                aria-label={`Open ${tpl.name}`}
              >
                {tpl.thumbnailDataUrl && tpl.kind !== 'BUILTIN_XRF' ? (
                  <img
                    src={tpl.thumbnailDataUrl}
                    alt={tpl.name}
                    className="h-full w-full object-cover"
                  />
                ) : tpl.kind === 'BUILTIN_XRF' || tpl.htmlSource ? (
                  <div className="relative h-full w-full overflow-hidden">
                    <iframe
                      title={`${tpl.name} preview`}
                      sandbox="allow-scripts"
                      src={tpl.kind === 'BUILTIN_XRF' ? './templates/snj_default_xrf_studio.html' : undefined}
                      srcDoc={
                        tpl.kind === 'BUILTIN_XRF'
                          ? undefined
                          : tpl.kind === 'IMPORTED_SVG'
                            ? `<!doctype html><html><body style="margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#FAF8F4;">${tpl.htmlSource ?? ''}</body></html>`
                            : tpl.htmlSource ?? ''
                      }
                      className="pointer-events-none h-[300%] w-[300%] origin-top-left border-0"
                      style={{ transform: 'scale(0.3333)' }}
                      tabIndex={-1}
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4">
                    <Layers className="h-8 w-8" strokeWidth={1.5} style={{ color: 'var(--accent-gold)' }} />
                    <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                      {tpl.kind === 'IMPORTED_SVG' ? 'SVG Template' : 'HTML / Canvas Template'}
                    </span>
                  </div>
                )}
                {tpl.isDefaultLaunch && (
                  <span
                    className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm"
                    style={{ backgroundColor: 'var(--accent-gold)', color: '#1C1714' }}
                  >
                    <Star className="h-3 w-3 fill-current" strokeWidth={1.5} />
                    Default
                  </span>
                )}
              </button>

              <div className="flex items-center justify-between gap-2 p-4">
                <button
                  type="button"
                  onClick={() => onOpenTemplate(tpl)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="truncate font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {tpl.name}
                  </p>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    {tpl.kind === 'BUILTIN_XRF' ? 'Built-in XRF 1200 DPI' : 'Sandboxed Custom Template'}
                  </p>
                </button>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onToggleDefault(tpl.id)}
                    aria-label={tpl.isDefaultLaunch ? `Remove default from ${tpl.name}` : `Set ${tpl.name} as default`}
                    title={tpl.isDefaultLaunch ? 'Default launch enabled' : 'Set as default launch'}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border transition-colors"
                    style={{
                      borderColor: tpl.isDefaultLaunch ? 'var(--accent-gold)' : 'var(--border-subtle)',
                      color: tpl.isDefaultLaunch ? 'var(--accent-gold)' : 'var(--text-muted)',
                    }}
                  >
                    <Star
                      className={`h-4 w-4 ${tpl.isDefaultLaunch ? 'fill-current' : ''}`}
                      strokeWidth={1.5}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteTemplate(tpl.id)}
                    aria-label={`Delete ${tpl.name}`}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border transition-colors"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--status-danger)',
                    }}
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
