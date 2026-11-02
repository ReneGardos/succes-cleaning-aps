import { createRequire } from "node:module"

const require = createRequire(import.meta.url)
const sharp = require(process.env.SHARP_PATH ?? "sharp")

const [, , input, output, ...marks] = process.argv
const mark = sharp("public/images/brand/droplet-mark.png").trim()
const base = sharp(input)

const layers = []
for (const spec of marks) {
  const [x, y, width, angle] = spec.split(",").map(Number)
  let buf = await mark.clone().resize({ width }).toBuffer()
  if (angle) buf = await sharp(buf).rotate(angle, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer()
  layers.push({ input: buf, left: x, top: y })
}

await base.composite(layers).toFile(output)
console.log("done", output)
