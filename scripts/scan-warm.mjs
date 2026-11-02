import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const roots = ["app", "components", "lib"]
const files = []
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f)
    if (statSync(p).isDirectory()) walk(p)
    else if (/\.(css|tsx|ts)$/.test(f)) files.push(p)
  }
}
roots.forEach(walk)

const counts = {}
for (const f of files) {
  const s = readFileSync(f, "utf8")
  for (const m of s.matchAll(/#([0-9a-fA-F]{6})\b/g)) {
    const r = parseInt(m[1].slice(0, 2), 16), g = parseInt(m[1].slice(2, 4), 16), b = parseInt(m[1].slice(4, 6), 16)
    if (r > b + 25 && r >= g && g > b) {
      const k = "#" + m[1].toLowerCase()
      counts[k] = (counts[k] || 0) + 1
    }
  }
}
writeFileSync("/tmp/warm.json", JSON.stringify(counts, null, 1))
console.log(JSON.stringify(counts))
