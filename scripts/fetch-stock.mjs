// content/stock-images.json içindeki hizmet görsellerini public/images/stock/ altına indirir.
// İndirilemeyen görsel derlemeyi durdurmaz; o hizmette çizim gösterilir.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const cfg = JSON.parse(fs.readFileSync(path.join(root, "content", "stock-images.json"), "utf8"));
const dir = path.join(root, "public", "images", "stock");
fs.mkdirSync(dir, { recursive: true });

let ok = 0, skip = 0, fail = 0;
for (const [key, { url }] of Object.entries(cfg.images || {})) {
  const out = path.join(dir, `${key}.jpg`);
  if (fs.existsSync(out) && fs.statSync(out).size > 10_000) { skip++; continue; }
  try {
    const res = await fetch(url, { headers: { "User-Agent": "jasminecoiffeur.com site build" }, signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 10_000) throw new Error("dosya çok küçük");
    fs.writeFileSync(out, buf);
    ok++;
  } catch (e) {
    fail++;
    console.warn(`Uyarı: ${key} görseli indirilemedi (${e.message}); çizim kullanılacak.`);
  }
}
console.log(`Hizmet görselleri: ${ok} indirildi, ${skip} hazırdı, ${fail} indirilemedi`);
