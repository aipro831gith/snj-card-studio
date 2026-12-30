import { useEffect, useRef } from 'react';
import {
  TemplateReadyPayloadSchema,
  type BusinessProfile,
  type TemplateRecord,
  type ThemeMode,
} from '@/shared/contracts';

interface SandboxedTemplateFrameProps {
  template: TemplateRecord;
  activeProfile: BusinessProfile;
  theme: ThemeMode;
}

/**
 * Renders imported AI HTML/SVG templates inside a strictly isolated opaque-origin iframe.
 * NEVER includes allow-same-origin so untrusted code cannot access host IndexedDB.
 */
export function SandboxedTemplateFrame({
  template,
  activeProfile,
  theme,
}: SandboxedTemplateFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const sendProfile = () => {
    iframeRef.current?.contentWindow?.postMessage(
      {
        type: 'SNJ_APPLY_BUSINESS_PROFILE',
        payload: {
          profileId: activeProfile.id,
          name: activeProfile.name,
          address: activeProfile.address,
          phone: activeProfile.phone,
          email: activeProfile.email,
          gst: activeProfile.gst,
          logoDataUrl: activeProfile.logoDataUrl,
          showLogo: activeProfile.showLogoByDefault && Boolean(activeProfile.logoDataUrl),
        },
      },
      '*'
    );
  };

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const parsed = TemplateReadyPayloadSchema.safeParse(event.data);
      if (parsed.success) {
        sendProfile();
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  });

  useEffect(() => {
    sendProfile();
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'SNJ_SET_THEME', payload: { theme } },
      '*'
    );
  }, [activeProfile, theme]);

  const srcDoc =
    template.kind === 'IMPORTED_SVG'
      ? `<!doctype html><html><body style="margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#FAF8F4;">${template.htmlSource ?? ''}</body></html>`
      : template.htmlSource ?? '';

  return (
    <div className="mx-auto flex h-full w-full max-w-4xl flex-col items-center justify-center p-4 sm:p-8">
      <div
        className="aspect-[85.6/54] w-full overflow-hidden rounded-2xl border"
        style={{
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-stage)',
          backgroundColor: '#FFFFFF',
        }}
      >
        <iframe
          ref={iframeRef}
          title={template.name}
          sandbox="allow-scripts allow-downloads"
          srcDoc={srcDoc}
          onLoad={sendProfile}
          className="h-full w-full border-0"
        />
      </div>
      <p className="mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
        Running in isolated sandbox (`allow-scripts allow-downloads`) — Business Profile updates live via postMessage.
      </p>
    </div>
  );
}
