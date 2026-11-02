import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const hexMap = {}
const add = (to, list) => list.forEach((h) => (hexMap[h] = to))
add("#2f80c0", ["d4a72c", "b99a60", "d4af37", "c5a45c", "d6b563", "c49a36", "e4b83e", "b89445", "a47d35", "a47c16"])
add("#1f6fa8", ["c9a227", "a66b08", "76580f", "8a6108", "8c6a14", "b8860b", "b88a1c"])
add("#175a8a", ["7c4d05"])
add("#8cc4ea", ["f3d36a", "e5c976", "e6c65c", "f1d675", "ffe89a", "ffe08a"])
add("#b9d6ec", ["d8c49b"])
add("#e6f0f8", ["f5ecd9"])
add("#0f2433", ["241700"])

const rgbMap = [
  [/\(\s*92\s*,\s*67\s*,\s*11\b/g, "(18,40,56"],
  [/\(\s*118\s*,\s*88\s*,\s*15\b/g, "(31,111,168"],
  [/\(\s*166\s*,\s*107\s*,\s*8\b/g, "(31,111,168"],
  [/\(\s*185\s*,\s*154\s*,\s*96\b/g, "(47,128,192"],
  [/\(\s*212\s*,\s*167\s*,\s*44\b/g, "(47,128,192"],
  [/\(\s*201\s*,\s*162\s*,\s*39\b/g, "(47,128,192"],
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

let changed = 0
for (const f of files) {
  const s = readFileSync(f, "utf8")
  let t = s.replace(/#([0-9a-fA-F]{6})\b/g, (m, h) => hexMap[h.toLowerCase()] ?? m)
  for (const [re, to] of rgbMap) t = t.replace(re, to)
  t = t.replace(/#17130a/gi, "#ffffff")
  if (t !== s) {
    writeFileSync(f, t)
    changed++
    console.log("updated", f)
  }
}
console.log("done", changed)
