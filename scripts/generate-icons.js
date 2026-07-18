/**
 * One-off script: regenerates favicon/app-icon assets from public/logo.jpeg.
 * Run with: node scripts/generate-icons.js
 * Not wired into the build — rerun manually if the logo changes.
 */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LOGO = path.join(ROOT, 'public', 'logo.jpeg');
const APP_DIR = path.join(ROOT, 'src', 'app');

// Pads the (roughly square, white-background) logo onto a white square canvas.
async function squarePng(size) {
  const inner = Math.round(size * 0.88);
  const pad = size - inner;
  const padTop = Math.floor(pad / 2);
  const padLeft = Math.floor(pad / 2);
  return sharp(LOGO)
    .resize(inner, inner, {
      fit: 'contain',
      background: '#ffffff',
    })
    .extend({
      top: padTop,
      bottom: pad - padTop,
      left: padLeft,
      right: pad - padLeft,
      background: '#ffffff',
    })
    .ensureAlpha()
    .png()
    .toBuffer();
}

// Packs PNG-format frames into a valid multi-image .ico container (ICONDIR + ICONDIRENTRY[] + PNG blobs).
function packIco(pngBuffers) {
  const count = pngBuffers.length;
  const headerSize = 6 + 16 * count;
  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(count, 4);

  let offset = headerSize;
  const chunks = [header];
  pngBuffers.forEach(({ size, buffer }, i) => {
    const entryOff = 6 + i * 16;
    header.writeUInt8(size === 256 ? 0 : size, entryOff); // width (0 = 256)
    header.writeUInt8(size === 256 ? 0 : size, entryOff + 1); // height
    header.writeUInt8(0, entryOff + 2); // color palette
    header.writeUInt8(0, entryOff + 3); // reserved
    header.writeUInt16LE(1, entryOff + 4); // color planes
    header.writeUInt16LE(32, entryOff + 6); // bits per pixel
    header.writeUInt32LE(buffer.length, entryOff + 8); // byte size
    header.writeUInt32LE(offset, entryOff + 12); // byte offset
    offset += buffer.length;
    chunks.push(buffer);
  });

  return Buffer.concat(chunks);
}

async function main() {
  // src/app/icon.png — Next.js auto-generates the <link rel="icon"> tag from this.
  const icon512 = await squarePng(512);
  fs.writeFileSync(path.join(APP_DIR, 'icon.png'), icon512);

  // src/app/apple-icon.png — used for iOS home-screen / Safari.
  const appleIcon = await squarePng(180);
  fs.writeFileSync(path.join(APP_DIR, 'apple-icon.png'), appleIcon);

  // src/app/favicon.ico — real multi-size .ico for browser tabs / bookmarks,
  // replacing the leftover default Next.js triangle icon.
  const sizes = [16, 32, 48];
  const frames = await Promise.all(
    sizes.map(async (size) => ({ size, buffer: await squarePng(size) }))
  );
  fs.writeFileSync(path.join(APP_DIR, 'favicon.ico'), packIco(frames));

  console.log('Generated icon.png, apple-icon.png, favicon.ico from logo.jpeg');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
