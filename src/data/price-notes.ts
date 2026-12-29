import type { Locale } from "@/i18n/config";

/** Her hizmet kategorisi için fiyatı belirleyen etkenler (fiyat sayfası ve hizmet sayfaları). */
export const priceNotes: Record<string, Record<Locale, string>> = {
  "hair-cut-design": {
    tr: "Kesim fiyatı; saç uzunluğu, saç yoğunluğu ve uygulanacak modele göre belirlenir.",
    en: "Haircut prices depend on hair length, hair density and the chosen style.",
    ru: "Стоимость стрижки зависит от длины и густоты волос, а также от выбранной модели.",
    de: "Der Preis für den Haarschnitt richtet sich nach Haarlänge, Haardichte und gewünschtem Schnitt.",
  },
  "hair-coloring": {
    tr: "Renk işlemlerinde fiyat; saç uzunluğu ve yoğunluğu, mevcut saç renginiz, kullanılacak boya ve ürün miktarı ile işlemin kapsamına göre belirlenir.",
    en: "Colour prices depend on hair length and density, your current hair colour, the amount of colour and products needed, and the scope of the service.",
    ru: "Стоимость окрашивания зависит от длины и густоты волос, исходного цвета, количества краски и средств, а также от объёма работы.",
    de: "Der Preis für Farbbehandlungen richtet sich nach Haarlänge und -dichte, Ihrer aktuellen Haarfarbe, der benötigten Menge an Farbe und Produkten sowie dem Umfang der Behandlung.",
  },
  "hair-care-repair": {
    tr: "Bakım uygulamalarının fiyatı; saçınızın mevcut durumu, uzunluğu ve seçilen bakımın türüne göre değişir.",
    en: "Treatment prices vary with the current condition of your hair, its length and the type of treatment chosen.",
    ru: "Стоимость ухода зависит от текущего состояния волос, их длины и выбранной процедуры.",
    de: "Der Preis für Pflegebehandlungen hängt vom aktuellen Zustand Ihres Haares, seiner Länge und der gewählten Behandlung ab.",
  },
  "styling-special": {
    tr: "Şekillendirme ve özel uygulamalarda fiyat; modelin zorluğu, saç uzunluğu ve gereken hazırlık süresine göre belirlenir.",
    en: "Styling and special services are priced according to the complexity of the style, hair length and the preparation time required.",
    ru: "Стоимость укладок и специальных услуг зависит от сложности модели, длины волос и времени подготовки.",
    de: "Styling und Spezialanwendungen werden nach Schwierigkeit der Frisur, Haarlänge und benötigter Vorbereitungszeit berechnet.",
  },
  "brows-lashes": {
    tr: "Kaş ve kirpik uygulamalarında fiyat; uygulamanın türü, işlemin kapsamı ve kullanılan ürünlere göre değişir.",
    en: "Brow and lash prices vary with the type of treatment, its scope and the products used.",
    ru: "Стоимость услуг для бровей и ресниц зависит от вида процедуры, её объёма и используемых средств.",
    de: "Die Preise für Augenbrauen und Wimpern richten sich nach Art und Umfang der Behandlung sowie den verwendeten Produkten.",
  },
  "skin-care": {
    tr: "Cilt bakımı fiyatı; seçilen bakımın türü, uygulamanın kapsamı ve kullanılan ürünlere göre belirlenir.",
    en: "Skin care prices depend on the type of facial, the scope of the treatment and the products used.",
    ru: "Стоимость ухода за кожей зависит от вида процедуры, её объёма и используемой косметики.",
    de: "Der Preis für Gesichtsbehandlungen richtet sich nach Art und Umfang der Behandlung sowie den verwendeten Produkten.",
  },
  "hands-feet": {
    tr: "El ve ayak bakımında fiyat; manikür, pedikür ya da tırnak işleminin türüne ve uygulamanın kapsamına göre değişir.",
    en: "Hand and foot care prices vary with the service — manicure, pedicure or nail work — and its scope.",
    ru: "Стоимость ухода за руками и ногами зависит от услуги — маникюр, педикюр или работа с ногтями — и её объёма.",
    de: "Die Preise für Hand- und Fußpflege hängen von der Leistung – Maniküre, Pediküre oder Nagelbehandlung – und ihrem Umfang ab.",
  },
  makeup: {
    tr: "Makyaj fiyatı; makyajın türü, kullanılacak ürünler ve uygulamanın kapsamına göre belirlenir.",
    en: "Make-up prices depend on the type of look, the products used and the scope of the service.",
    ru: "Стоимость макияжа зависит от его вида, используемой косметики и объёма работы.",
    de: "Der Preis für Make-up richtet sich nach Art des Make-ups, den verwendeten Produkten und dem Umfang.",
  },
  waxing: {
    tr: "Ağda ve epilasyonda fiyat; uygulama bölgesine, bölge sayısına ve işlemin kapsamına göre değişir.",
    en: "Waxing and hair removal prices vary with the area treated, the number of areas and the scope of the service.",
    ru: "Стоимость депиляции зависит от зоны, количества зон и объёма процедуры.",
    de: "Die Preise für Waxing und Haarentfernung richten sich nach der Körperzone, der Anzahl der Zonen und dem Umfang der Behandlung.",
  },
  "bridal-packages": {
    tr: "Paket fiyatı; seçilen paket ile pakette yer alan saç tasarımı, makyaj ve ek hizmetlere göre belirlenir.",
    en: "Package prices depend on the package you choose and the hair design, make-up and extra services it includes.",
    ru: "Стоимость пакета зависит от выбранного варианта и входящих в него причёски, макияжа и дополнительных услуг.",
    de: "Der Paketpreis richtet sich nach dem gewählten Paket und den enthaltenen Leistungen wie Brautfrisur, Make-up und Zusatzleistungen.",
  },
};

export function priceNote(slug: string, lang: Locale): string | undefined {
  return priceNotes[slug]?.[lang];
}
