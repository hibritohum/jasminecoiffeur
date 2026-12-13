// Derleme sonrası: GitHub Pages için .nojekyll, 404.html ve (varsa) CNAME
import fs from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "out");
const site = JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", "site.json"), "utf8"));
const bp = (site.customDomain || "").trim() ? "" : process.env.BASE_PATH || "";

fs.writeFileSync(path.join(out, ".nojekyll"), "");
if (site.customDomain && site.customDomain.trim()) {
  fs.writeFileSync(path.join(out, "CNAME"), site.customDomain.trim() + "\n");
}
const html = `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404 – Jasmine Coiffeur</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#FAF6EF;color:#15120F;font-family:Georgia,serif;text-align:center;padding:24px}h1{font-weight:400;font-size:44px;letter-spacing:.12em;margin:0 0 8px}p{font-family:system-ui,sans-serif;color:#6B5A4C;margin:6px 0}a{display:inline-block;margin:18px 6px 0;padding:12px 22px;border:1px solid #B8924A;color:#15120F;text-decoration:none;font:500 12px system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase}a:hover{background:#15120F;color:#FAF6EF}</style></head><body><main><h1>JASMINE COIFFEUR</h1><p>Aradığınız sayfa bulunamadı.</p><p>Page not found · Страница не найдена · Seite nicht gefunden</p><nav><a href="${bp}/tr/">Türkçe</a><a href="${bp}/en/">English</a><a href="${bp}/ru/">Русский</a><a href="${bp}/de/">Deutsch</a></nav></main></body></html>`;
fs.writeFileSync(path.join(out, "404.html"), html);
console.log("postbuild tamam");
