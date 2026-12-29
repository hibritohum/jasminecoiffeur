import fs from "node:fs";

/** GitHub Pages için statik dışa aktarım.
 *  content/site.json içinde customDomain doluysa site alan adının köküne derlenir
 *  (alt yol yok, tüm adresler https://<customDomain> ile üretilir).
 *  Boşsa GitHub Actions'ın verdiği alt yol (ör. /jasminecoiffeur) ve adres kullanılır. */
const site = JSON.parse(fs.readFileSync(new URL("./content/site.json", import.meta.url), "utf8"));
const domain = (site.customDomain || "").trim();
const basePath = domain ? "" : process.env.BASE_PATH || "";
const siteUrl = domain ? `https://${domain}` : process.env.SITE_URL || site.siteUrl || "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  poweredByHeader: false,
  reactStrictMode: true,
  // CSS doğrudan HTML içine yazılır: ilk görüntü için ayrı CSS dosyası beklenmez (LCP iyileşir)
  experimental: { inlineCss: true },
};

export default nextConfig;
