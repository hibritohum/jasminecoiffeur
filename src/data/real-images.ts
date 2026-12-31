/**
 * Salonun Instagram hesabından (@jasminecoiffeur) ve Facebook sayfasından seçilmiş gerçek çalışma fotoğrafları.
 * Hizmet ve uygulama sayfalarında temsili görsellerin yerine kullanılır.
 * Panelden bir kategori fotoğrafı yüklenirse o fotoğraf önceliklidir.
 */
export const realImages: Record<string, string> = {
  // hizmet kategorileri
  "hair-cut-design": "/images/gallery/ig-kesim-bob.jpg",
  "hair-coloring": "/images/gallery/ig-balyaj-3.jpg",
  "styling-special": "/images/gallery/ig-topuz-2.jpg",
  "bridal-packages": "/images/services/gelin-paketleri.jpg",
  makeup: "/images/services/profesyonel-makyaj.jpg",
  // uygulama sayfaları
  balayage: "/images/gallery/ig-balyaj-1.jpg",
  ombre: "/images/gallery/ig-ombre-1.jpg",
  highlights: "/images/gallery/ig-rofle-2.jpg",
  "bridal-hair": "/images/gallery/ig-gelin-topuz-2.jpg",
};
