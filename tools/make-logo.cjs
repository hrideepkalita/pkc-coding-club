/**
 * Builds the club logo assets from the supplied artwork (a lime mark on black).
 *
 * Run from the project root:
 *   OG_SHARP="<abs path>/node_modules/sharp" node tools/make-logo.cjs <source-image>
 *
 * Outputs public/logo.webp (512x512) and public/logo.png (512x512), both with a
 * transparent background so the mark sits on any dark surface.
 */
const path = require('path')
const fs = require('fs')

const sharp = require(process.env.OG_SHARP || 'sharp')

const root = path.resolve(__dirname, '..')
const src = path.resolve(root, process.argv[2] || '')
const SIZE = 512
const PAD = Math.round(SIZE * 0.06)

async function main() {
  if (!fs.existsSync(src)) throw new Error(`source image not found: ${src}`)

  const { data, info } = await sharp(src)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height, channels } = info
  const out = Buffer.alloc(width * height * 4)

  let minX = width
  let minY = height
  let maxX = -1
  let maxY = -1

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      const max = Math.max(r, g, b)

      // Black is the background: derive alpha from brightness, keep the hue.
      let alpha = (max - 14) / 200
      alpha = alpha < 0 ? 0 : alpha > 1 ? 1 : alpha

      const o = (y * width + x) * 4
      if (alpha > 0) {
        out[o] = Math.round((r / max) * 255)
        out[o + 1] = Math.round((g / max) * 255)
        out[o + 2] = Math.round((b / max) * 255)
        out[o + 3] = Math.round(alpha * 255)
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }

  if (maxX < 0) throw new Error('no visible mark found in source image')

  const cropped = await sharp(out, { raw: { width, height, channels: 4 } })
    .extract({
      left: minX,
      top: minY,
      width: maxX - minX + 1,
      height: maxY - minY + 1,
    })
    .resize(SIZE - PAD * 2, SIZE - PAD * 2, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer()

  const square = await sharp(cropped)
    .extend({
      top: PAD,
      bottom: PAD,
      left: PAD,
      right: PAD,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer()

  await sharp(square).webp({ quality: 92 }).toFile(path.join(root, 'public', 'logo.webp'))
  await sharp(square).png({ compressionLevel: 9 }).toFile(path.join(root, 'public', 'logo.png'))

  for (const file of ['logo.webp', 'logo.png']) {
    const p = path.join(root, 'public', file)
    console.log(`wrote ${file} ${Math.round(fs.statSync(p).size / 1024)} KB`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
