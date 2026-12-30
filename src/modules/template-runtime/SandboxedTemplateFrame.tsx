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

const dataUrlCache = new Map<string, string>();

/**
 * Converts same-origin asset URLs (e.g. ./assets/snj_logo_24k.png) into base64 data: URLs
 * so opaque-origin sandboxed iframes (without allow-same-origin) NEVER hit CORS errors
 * or taint the 1200 DPI PNG export canvas.
 */
async function toSafeDataUrl(rawUrl: string | null): Promise<string | null> {
  if (!rawUrl) return null;
  if (rawUrl.startsWith('data:')) return rawUrl;
  const cached = dataUrlCache.get(rawUrl);
  if (cached) return cached;
  try {
    const absUrl = new URL(rawUrl, window.location.href).href;
    const res = await fetch(absUrl);
    if (!res.ok) return absUrl;
    const blob = await res.blob();
    const dataUrl: string = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () =>
        typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('read failed'));
      reader.onerror = () => reject(reader.error ?? new Error('read failed'));
      reader.readAsDataURL(blob);
    });
    dataUrlCache.set(rawUrl, dataUrl);
    return dataUrl;
  } catch {
    return rawUrl;
  }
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
  const profileRef = useRef<BusinessProfile>(activeProfile);
  profileRef.current = activeProfile;

  const sendProfile = async (profileOverride?: BusinessProfile) => {
    const p = profileOverride ?? profileRef.current;
    const safeLogo = await toSafeDataUrl(p.logoDataUrl);
    iframeRef.current?.contentWindow?.postMessage(
      {
        type: 'SNJ_APPLY_BUSINESS_PROFILE',
        payload: {
          profileId: p.id,
          name: p.name,
          address: p.address,
          phone: p.phone,
          email: p.email,
          gst: p.gst,
          logoDataUrl: safeLogo,
          showLogo: p.showLogoByDefault !== false && Boolean(safeLogo),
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
        void sendProfile();
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    void sendProfile(activeProfile);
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
        onLoad={() => {
          void sendProfile();
        }}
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
