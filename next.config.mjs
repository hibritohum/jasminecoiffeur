/** GitHub Pages için statik dışa aktarım.
 *  BASE_PATH: depo adı alt yolu (ör. /jasmine-coiffeur). Özel alan adında boş kalır.
 *  GitHub Actions bunu otomatik ayarlar. */
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: process.env.SITE_URL || "",
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
