import QRCode from 'qrcode';
import type { BusinessProfile, DpiSpec, XrfCardData } from '@/shared/contracts';
import { injectPngPhys } from '@/shared/export/pngPhys';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function buildOfflineQrText(card: XrfCardData, profile: BusinessProfile): string {
  const lines = [
    profile.name,
    `CERT ID: ${card.certId}`,
    card.date ? `DATE: ${card.date}` : '',
    card.customerName ? `NAME: ${card.customerName}` : '',
    card.itemName ? `ITEM: ${card.itemName}` : '',
    card.weightGrams ? `WT: ${card.weightGrams}g` : '',
    `PURITY: ${card.karatInput}`,
    `${card.metalNames[0]}: ${card.metalPcts[0]}%`,
    `${card.metalNames[1]}: ${card.metalPcts[1]}%`,
    `${card.metalNames[2]}: ${card.metalPcts[2]}%`,
    `${card.metalNames[3]}: ${card.metalPcts[3]}%`,
    profile.phone ? `PH: ${profile.phone}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}

/**
 * Renders the SNJ XRF Gold Certificate onto a Canvas2D at the requested width/height.
 * Uses the spotless 2K master plate as background + crisp vector text, logo, photo, and offline QR.
 */
export async function renderXrfCardToCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  card: XrfCardData,
  profile: BusinessProfile
): Promise<void> {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const sx = width / 1011;
  const sy = height / 638;

  // Base warm ivory fallback
  ctx.fillStyle = '#FAF5EC';
  ctx.fillRect(0, 0, width, height);

  // Draw spotless 2K master plate
  const plate = await loadImage('./assets/snj_blank_plate_2k.jpg');
  if (plate) {
    ctx.drawImage(plate, 0, 0, width, height);
  }

  // Subtle gold double frame
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.72)';
  ctx.lineWidth = 3 * sx;
  ctx.strokeRect(18 * sx, 18 * sy, width - 36 * sx, height - 36 * sy);

  // Header business name & logo
  const showLogo = card.showLogo && profile.showLogoByDefault && Boolean(profile.logoDataUrl);
  let headerTextX = 48 * sx;
  if (showLogo && profile.logoDataUrl) {
    const logo = await loadImage(profile.logoDataUrl);
    if (logo) {
      const cx = 80 * sx;
      const cy = 76 * sy;
      const r = 38 * sx;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(logo, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 2.5 * sx;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      headerTextX = 132 * sx;
    }
  }

  ctx.fillStyle = '#3D1E1B';
  ctx.font = `700 ${Math.round(34 * sx)}px "Cormorant Garamond", Georgia, serif`;
  ctx.fillText(profile.name || 'Shree Narayan Jewellers', headerTextX, 74 * sy);

  ctx.fillStyle = '#6E5954';
  ctx.font = `500 ${Math.round(14 * sx)}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const subParts = [profile.address, profile.phone ? `Ph: ${profile.phone}` : ''].filter(Boolean);
  ctx.fillText(subParts.join('  •  '), headerTextX, 98 * sy);

  // Gold ribbon badge for Karat
  ctx.fillStyle = '#5C1A22';
  ctx.fillRect(width - 230 * sx, 42 * sy, 186 * sx, 54 * sy);
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2 * sx;
  ctx.strokeRect(width - 230 * sx, 42 * sy, 186 * sx, 54 * sy);

  ctx.fillStyle = '#FAF5EC';
  ctx.font = `700 ${Math.round(28 * sx)}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.fillText(card.karatInput || '22K', width - 137 * sx, 79 * sy);
  ctx.textAlign = 'left';

  // Left: Jewellery Photo Frame
  const photoX = 46 * sx;
  const photoY = 148 * sy;
  const photoW = 280 * sx;
  const photoH = 330 * sy;
  ctx.fillStyle = '#000000';
  ctx.fillRect(photoX, photoY, photoW, photoH);
  const photoSrc = card.photoDataUrl || './assets/default_jhumka_clean.jpg';
  const photoImg = await loadImage(photoSrc);
  if (photoImg) {
    // Full-image fit (contain): NEVER auto-crop jewellery photo
    const scale = Math.min(photoW / photoImg.naturalWidth, photoH / photoImg.naturalHeight);
    const dw = photoImg.naturalWidth * scale;
    const dh = photoImg.naturalHeight * scale;
    ctx.save();
    ctx.beginPath();
    ctx.rect(photoX, photoY, photoW, photoH);
    ctx.clip();
    ctx.drawImage(photoImg, photoX + (photoW - dw) / 2, photoY + (photoH - dh) / 2, dw, dh);
    ctx.restore();
  }
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 3 * sx;
  ctx.strokeRect(photoX, photoY, photoW, photoH);

  // Center: Certificate Details
  const infoX = 358 * sx;
  let infoY = 172 * sy;

  ctx.fillStyle = '#5C1A22';
  ctx.font = `700 ${Math.round(16 * sx)}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillText('XRF GOLD TESTING CERTIFICATE', infoX, infoY);
  infoY += 34 * sy;

  const rows: Array<[string, string]> = [
    ['Cert. ID', card.certId],
    ['Date', card.date],
    ...(card.customerName ? [['Customer', card.customerName] as [string, string]] : []),
    ...(card.customerPhone ? [['Phone', card.customerPhone] as [string, string]] : []),
    ...(card.itemName ? [['Item', card.itemName] as [string, string]] : []),
    ['Weight', card.weightGrams ? `${card.weightGrams} g` : '—'],
  ];

  rows.forEach(([label, val]) => {
    ctx.fillStyle = '#6E5954';
    ctx.font = `500 ${Math.round(14 * sx)}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(`${label}:`, infoX, infoY);
    ctx.fillStyle = '#3D1E1B';
    ctx.font = `600 ${Math.round(16 * sx)}px "JetBrains Mono", monospace`;
    ctx.fillText(val, infoX + 95 * sx, infoY);
    infoY += 28 * sy;
  });

  // Metal Breakdown Bars
  infoY += 16 * sy;
  ctx.fillStyle = '#5C1A22';
  ctx.font = `700 ${Math.round(13 * sx)}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillText('METAL COMPOSITION', infoX, infoY);
  infoY += 20 * sy;

  const barColors = ['#D4AF37', '#94A3B8', '#B87333', '#6E5954'];
  card.metalNames.forEach((name, idx) => {
    const pctNum = Math.max(0, Math.min(100, Number(card.metalPcts[idx]) || 0));
    const barW = 240 * sx;
    ctx.fillStyle = '#3D1E1B';
    ctx.font = `600 ${Math.round(13 * sx)}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(name, infoX, infoY + 12 * sy);

    ctx.fillStyle = 'rgba(61, 30, 27, 0.12)';
    ctx.fillRect(infoX + 74 * sx, infoY + 1 * sy, barW, 13 * sy);
    ctx.fillStyle = barColors[idx];
    ctx.fillRect(infoX + 74 * sx, infoY + 1 * sy, (barW * pctNum) / 100, 13 * sy);

    ctx.fillStyle = '#3D1E1B';
    ctx.font = `600 ${Math.round(13 * sx)}px "JetBrains Mono", monospace`;
    ctx.fillText(`${card.metalPcts[idx]}%`, infoX + 324 * sx, infoY + 12 * sy);
    infoY += 26 * sy;
  });

  // Right: Live Offline Plain-Text QR Code
  const qrSize = 180 * sx;
  const qrX = width - qrSize - 46 * sx;
  const qrY = 160 * sy;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(qrX - 10 * sx, qrY - 10 * sy, qrSize + 20 * sx, qrSize + 20 * sy);
  ctx.strokeStyle = 'rgba(61, 30, 27, 0.16)';
  ctx.lineWidth = 1.5 * sx;
  ctx.strokeRect(qrX - 10 * sx, qrY - 10 * sy, qrSize + 20 * sx, qrSize + 20 * sy);

  const qrCanvas = document.createElement('canvas');
  await QRCode.toCanvas(qrCanvas, buildOfflineQrText(card, profile), {
    width: Math.round(qrSize),
    margin: 2,
    errorCorrectionLevel: 'M',
    color: { dark: '#1C1714', light: '#FFFFFF' },
  });
  ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

  ctx.fillStyle = '#6E5954';
  ctx.font = `600 ${Math.round(11 * sx)}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('OFFLINE VERIFY QR', qrX + qrSize / 2, qrY + qrSize + 24 * sy);
  ctx.textAlign = 'left';

  // Footer
  ctx.fillStyle = '#6E5954';
  ctx.font = `500 ${Math.round(12 * sx)}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillText('Computer-generated XRF test record • Instant PVC print ready', 46 * sx, height - 38 * sy);
}

/**
 * Exports a tagged CR80 PNG (1200 / 720 / 600 DPI) with the W3C pHYs chunk.
 */
export async function exportXrfCardPng(
  card: XrfCardData,
  profile: BusinessProfile,
  spec: DpiSpec
): Promise<void> {
  const offscreen = document.createElement('canvas');
  await renderXrfCardToCanvas(offscreen, spec.widthPx, spec.heightPx, card, profile);

  const blob: Blob = await new Promise((resolve, reject) => {
    offscreen.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG encode failed'))), 'image/png');
  });

  const rawBytes = new Uint8Array(await blob.arrayBuffer());
  const taggedBytes = injectPngPhys(rawBytes, spec.pixelsPerMeter);
  const safeBuffer = new ArrayBuffer(taggedBytes.byteLength);
  new Uint8Array(safeBuffer).set(taggedBytes);
  const taggedBlob = new Blob([safeBuffer], { type: 'image/png' });

  const url = URL.createObjectURL(taggedBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `SNJ_XRF_${card.certId}_${spec.dpi}dpi.png`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
