// public/images altındaki JPG/PNG/WebP dosyalarından duyarlı AVIF + WebP sürümleri üretir.
// Çıktı: public/_img/...  Manifest: src/generated/images.json
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "public", "images");
const OUT = path.join(ROOT, "public", "_img");
const MANIFEST = path.join(ROOT, "src", "generated", "images.json");
const WIDTHS = [480, 960, 1600, 2400];
const EXT = /\.(jpe?g|png|webp)$/i;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : EXT.test(d.name) ? [p] : [];
  });
}

const manifest = {};
const files = walk(SRC);
for (const file of files) {
  const rel = path.relative(path.join(ROOT, "public"), file).split(path.sep).join("/");
  const base = rel.replace(/^images\//, "").replace(EXT, "");
  const meta = await sharp(file).metadata();
  const widths = WIDTHS.filter((w) => w < meta.width);
  widths.push(meta.width);
  const srcStat = fs.statSync(file).mtimeMs;
  for (const w of widths) {
    for (const fmt of ["avif", "webp"]) {
      const out = path.join(OUT, `${base}-${w}.${fmt}`);
      if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= srcStat) continue;
      fs.mkdirSync(path.dirname(out), { recursive: true });
      const img = sharp(file).resize({ width: w, withoutEnlargement: true });
      await (fmt === "avif" ? img.avif({ quality: 55 }) : img.webp({ quality: 78 })).toFile(out);
    }
  }
  manifest["/" + rel] = { width: meta.width, height: meta.height, widths, base: `/_img/${base}` };
}
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`Görseller hazır: ${files.length} dosya`);
