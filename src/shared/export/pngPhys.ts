/**
 * W3C PNG pHYs 21-byte chunk injector.
 * Tags exported sRGB PNG files with exact pixels-per-meter metadata so
 * Epson Photo+ / Epson L8050 prints at exact CR80 (85.60 x 53.98 mm) size.
 */

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c >>> 0;
}

export function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function writeUint32BE(buf: Uint8Array, offset: number, value: number): void {
  buf[offset] = (value >>> 24) & 0xff;
  buf[offset + 1] = (value >>> 16) & 0xff;
  buf[offset + 2] = (value >>> 8) & 0xff;
  buf[offset + 3] = value & 0xff;
}

function readUint32BE(buf: Uint8Array, offset: number): number {
  return (
    ((buf[offset] << 24) |
      (buf[offset + 1] << 16) |
      (buf[offset + 2] << 8) |
      buf[offset + 3]) >>>
    0
  );
}

/**
 * Builds the 21-byte pHYs chunk (4 length + 4 type + 9 data + 4 CRC).
 */
export function buildPhysChunk(pixelsPerMeter: number): Uint8Array {
  const chunk = new Uint8Array(21);
  // Length = 9
  writeUint32BE(chunk, 0, 9);
  // Type = "pHYs"
  chunk[4] = 0x70; // p
  chunk[5] = 0x48; // H
  chunk[6] = 0x59; // Y
  chunk[7] = 0x73; // s
  // Pixels per unit X & Y
  writeUint32BE(chunk, 8, pixelsPerMeter);
  writeUint32BE(chunk, 12, pixelsPerMeter);
  // Unit specifier = 1 (meter)
  chunk[16] = 1;
  // CRC32 over type + data (bytes 4..16)
  const crc = crc32(chunk.subarray(4, 17));
  writeUint32BE(chunk, 17, crc);
  return chunk;
}

/**
 * Inserts (or replaces) the pHYs chunk immediately after IHDR in a PNG byte array.
 */
export function injectPngPhys(pngBytes: Uint8Array, pixelsPerMeter: number): Uint8Array {
  // Check PNG 8-byte signature
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  for (let i = 0; i < 8; i++) {
    if (pngBytes[i] !== sig[i]) {
      throw new Error('Invalid PNG signature');
    }
  }

  const ihdrLen = readUint32BE(pngBytes, 8);
  const ihdrEnd = 8 + 4 + 4 + ihdrLen + 4; // sig + len + type + data + crc
  const physChunk = buildPhysChunk(pixelsPerMeter);

  const before = pngBytes.subarray(0, ihdrEnd);
  let afterStart = ihdrEnd;

  // Strip an existing pHYs chunk if present right after IHDR
  if (
    afterStart + 8 <= pngBytes.length &&
    pngBytes[afterStart + 4] === 0x70 &&
    pngBytes[afterStart + 5] === 0x48 &&
    pngBytes[afterStart + 6] === 0x59 &&
    pngBytes[afterStart + 7] === 0x73
  ) {
    const existingLen = readUint32BE(pngBytes, afterStart);
    afterStart += 4 + 4 + existingLen + 4;
  }

  const after = pngBytes.subarray(afterStart);
  const out = new Uint8Array(before.length + physChunk.length + after.length);
  out.set(before, 0);
  out.set(physChunk, before.length);
  out.set(after, before.length + physChunk.length);
  return out;
}

/**
 * Helper to read the pHYs pixels-per-meter value back out of a PNG buffer (used in tests).
 */
export function readPngPhys(pngBytes: Uint8Array): { x: number; y: number; unit: number } | null {
  let offset = 8;
  while (offset + 12 <= pngBytes.length) {
    const len = readUint32BE(pngBytes, offset);
    const type =
      String.fromCharCode(pngBytes[offset + 4]) +
      String.fromCharCode(pngBytes[offset + 5]) +
      String.fromCharCode(pngBytes[offset + 6]) +
      String.fromCharCode(pngBytes[offset + 7]);
    if (type === 'pHYs' && len === 9) {
      return {
        x: readUint32BE(pngBytes, offset + 8),
        y: readUint32BE(pngBytes, offset + 12),
        unit: pngBytes[offset + 16],
      };
    }
    offset += 4 + 4 + len + 4;
  }
  return null;
}
