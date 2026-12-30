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
  srcUrl?: string;
}

/**
 * Renders the default exact HTML studio or any imported AI HTML/SVG template
 * FULL-VIEWPORT (like a real website) with no small card-box clipping.
 * Strictly sandboxed without allow-same-origin for host IndexedDB safety.
 */
export function SandboxedTemplateFrame({
  template,
  activeProfile,
  theme,
  srcUrl,
}: SandboxedTemplateFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const sendProfile = () => {
    const rawLogo = activeProfile.logoDataUrl;
    const resolvedLogo =
      rawLogo && !rawLogo.startsWith('data:') && !rawLogo.startsWith('http')
        ? new URL(rawLogo, window.location.href).href
        : rawLogo;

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
          logoDataUrl: resolvedLogo,
          showLogo: activeProfile.showLogoByDefault && Boolean(resolvedLogo),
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

  const srcDoc = srcUrl
    ? undefined
    : template.kind === 'IMPORTED_SVG'
      ? `<!doctype html><html><body style="margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#FAF8F4;">${template.htmlSource ?? ''}</body></html>`
      : template.htmlSource ?? '';

  return (
    <div className="flex w-full flex-1 flex-col" style={{ minHeight: 'calc(100vh - 60px)' }}>
      <iframe
        ref={iframeRef}
        title={template.name}
        sandbox="allow-scripts allow-downloads allow-modals allow-popups"
        src={srcUrl}
        srcDoc={srcDoc}
        onLoad={sendProfile}
        className="w-full flex-1 border-0"
        style={{
          minHeight: 'calc(100vh - 60px)',
          height: 'calc(100vh - 60px)',
          backgroundColor: '#120806',
        }}
      />
    </div>
  );
}
