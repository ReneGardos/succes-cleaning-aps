import { createRequire } from "node:module"
import { readdirSync } from "node:fs"
import { join } from "node:path"

const root = process.cwd()
const pnpmDir = join(root, "node_modules", ".pnpm")
const sharpDir = readdirSync(pnpmDir).find((d) => d.startsWith("sharp@"))
const require = createRequire(join(pnpmDir, sharpDir, "node_modules", "sharp", "index.js"))
const sharp = require(join(pnpmDir, sharpDir, "node_modules", "sharp"))

const src = join(root, "public/images/logo-original.png")
const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true })
const { width, height, channels } = info

// Dark ink on gold: darkness (inverse luminance) becomes the alpha channel.
// Crop away the corner sparkle in the bottom-right of the original artwork.
const cropBottom = 1260
const out = (rgb) => {
  const buf = Buffer.alloc(width * cropBottom * 4)
  for (let y = 0; y < cropBottom; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
      const inside = x >= 150 && x < 880 && y >= 290
      const a = inside ? Math.max(0, Math.min(1, (115 - lum) / 55)) : 0
      const o = (y * width + x) * 4
      buf[o] = rgb[0]
      buf[o + 1] = rgb[1]
      buf[o + 2] = rgb[2]
      buf[o + 3] = Math.round(a * 255)
    }
  }
  return sharp(buf, { raw: { width, height: cropBottom, channels: 4 } })
}

const variants = {
  "logo-navy.png": [25, 52, 73],
  "logo-white.png": [255, 255, 255],
}
for (const [name, rgb] of Object.entries(variants)) {
  await out(rgb).trim().png().toFile(join(root, "public/images", name))
  console.log("wrote", name)
}
