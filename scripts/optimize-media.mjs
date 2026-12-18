// Usage: npm run media
// Reads originals from media-src/raw and writes web-sized files into public/media.
// Re-run any time you swap an image; only the table below needs editing.
import { existsSync, mkdirSync, readdirSync, copyFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const SRC = 'media-src/raw'
const OUT = 'public/media'
mkdirSync(OUT, { recursive: true })

/** width = output width in px, q = webp quality */
const rules = [
  [/^hero-desktop/, { width: 2000, q: 76 }],
  [/^hero-mobile/, { width: 1000, q: 76 }],
  [/^divider-wide/, { width: 2200, q: 72 }],
  [/^(about|contact|craft-bench)/, { width: 1800, q: 74 }],
  [/^craft-gems/, { width: 1200, q: 76 }],
  [/^(collection|p\d|craft-gold)/, { width: 1000, q: 78 }],
]

const kb = (p) => Math.round(statSync(p).size / 1024)

// The generator stamps a small sparkle watermark in the bottom-right corner, ~160px tall on
// the originals regardless of image size. Crop that strip off the bottom of every image.
const WATERMARK_CROP_PX = 170

/** Original image with the watermark strip removed, as a buffer ready for further processing. */
async function clean(input) {
  const { width, height } = await sharp(input).metadata()
  return sharp(input)
    .extract({ left: 0, top: 0, width, height: height - WATERMARK_CROP_PX })
    .toBuffer()
}

for (const file of readdirSync(SRC)) {
  const input = join(SRC, file)

  if (file.endsWith('.mp4')) {
    copyFileSync(input, join(OUT, file))
    console.log(`${file}  copied (${kb(input)} KB)`)
    continue
  }
  if (!file.endsWith('.webp')) continue

  if (file.startsWith('og-image')) {
    const out = join(OUT, 'og-image.jpg')
    await sharp(await clean(input)).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile(out)
    console.log(`${file}  -> og-image.jpg ${kb(out)} KB`)
    continue
  }

  const rule = rules.find(([re]) => re.test(file))?.[1] ?? { width: 1400, q: 76 }
  const out = join(OUT, file)
  await sharp(await clean(input)).resize({ width: rule.width, withoutEnlargement: true }).webp({ quality: rule.q, effort: 5 }).toFile(out)
  console.log(`${file}  ${kb(input)} KB -> ${kb(out)} KB`)
}

if (!existsSync(OUT)) process.exit(1)
