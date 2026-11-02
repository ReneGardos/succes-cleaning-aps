import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const hexMap = {
  "2f80c0": "4a6a82",
  "1f6fa8": "35536a",
  "175a8a": "28465d",
  "8cc4ea": "b8c7d3",
  "b9d6ec": "d3dce3",
  "a9c4d8": "c5d1da",
  "e6f0f8": "eef2f5",
  "2b5876": "4a6a82",
}
const rgbMap = [
  [/\(\s*47\s*,\s*128\s*,\s*192\b/g, "(74,106,130"],
  [/\(\s*31\s*,\s*111\s*,\s*168\b/g, "(53,83,106"],
]

const files = []
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f)
    if (statSync(p).isDirectory()) walk(p)
    else if (/\.(css|tsx|ts)$/.test(f)) files.push(p)
  }
}
;["app", "components", "lib"].forEach(walk)

for (const f of files) {
  const s = readFileSync(f, "utf8")
  let t = s.replace(/#([0-9a-fA-F]{6})\b/g, (m, h) => (hexMap[h.toLowerCase()] ? "#" + hexMap[h.toLowerCase()] : m))
  for (const [re, to] of rgbMap) t = t.replace(re, to)
  if (t !== s) {
    writeFileSync(f, t)
    console.log("updated", f)
  }
}
