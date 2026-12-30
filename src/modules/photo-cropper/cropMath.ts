/**
 * Pure rotation auto-zoom cover calculation for the S-05 Dual Photo Cropper.
 * Implements the locked user custom rule:
 * 1) In 4-Dot Fixed mode, auto-zoom keeps the crop box 100% covered with photo.
 * 2) When zooming out or tilting freely in 6-Dot Master mode, exposed exterior
 *    angles are filled with solid matte black (#000000).
 */
export const EXTERIOR_FILL_HEX = '#000000';

export function computeAutoZoomCoverScale(
  rotationDeg: number,
  cropWidth: number,
  cropHeight: number
): number {
  const rad = (rotationDeg * Math.PI) / 180;
  const c = Math.abs(Math.cos(rad));
  const s = Math.abs(Math.sin(rad));
  if (cropWidth <= 0 || cropHeight <= 0) return 1;
  const r = cropWidth / cropHeight;
  const scaleX = c + s / r;
  const scaleY = c + s * r;
  return Math.max(1, scaleX, scaleY);
}
