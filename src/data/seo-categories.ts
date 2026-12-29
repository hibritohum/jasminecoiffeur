import type { L10n } from "@/i18n/config";

/** Hizmet kategorisi sayfaları için SEO başlığı, meta açıklaması, H1 ve giriş metni.
 *  Anahtar ifadeler doğal cümlelerde kullanılır; arama hacmi veya sıralama iddiası içermez. */
export type CategorySeo = { title: L10n; desc: L10n; h1: L10n; intro: L10n; alt: L10n };

export const categorySeo: Record<string, CategorySeo> = {
  "hair-cut-design": {
    title: {
      tr: "Kemer Saç Kesimi ve Saç Tasarımı | Jasmine Coiffeur",
      en: "Haircuts & Hair Design in Kemer | Jasmine Coiffeur",
      ru: "Стрижки и укладки в Кемере | Jasmine Coiffeur",
      de: "Haarschnitt & Styling in Kemer | Jasmine Coiffeur",
    },
    desc: {
      tr: "Kemer Merkez'de kadın saç kesimi: katlı, küt, bob, pixie, perde kahkül, fön, maşa ve topuz. Yüz hattınıza uygun kesim için WhatsApp'tan randevu alın.",
      en: "Women's haircuts in central Kemer: layers, blunt cuts, bobs, pixies, curtain bangs, blow-dries and updos. Book your cut via WhatsApp.",
      ru: "Женские стрижки в центре Кемера: каскад, каре, боб, пикси, чёлка-шторка, укладки и причёски. Запись через WhatsApp.",
      de: "Damenhaarschnitte im Zentrum von Kemer: Stufen, Blunt Cut, Bob, Pixie, Curtain Bangs, Föhnfrisuren und Hochsteckfrisuren. Termin per WhatsApp.",
    },
    h1: { tr: "Kemer'de Saç Kesimi ve Saç Tasarımı", en: "Haircuts & Hair Design in Kemer", ru: "Стрижки и дизайн волос в Кемере", de: "Haarschnitt & Haardesign in Kemer" },
    intro: {
      tr: "Kemer'de saç kesimi için Atatürk Caddesi'ndeki salonumuzda, yüz hattınızı ve saç dokunuzu dikkate alan kişisel bir danışmayla başlıyoruz. Uçlardan alımdan tamamen yeni bir modele kadar her kesimi, günlük bakımı kolaylaştıracak şekilde planlıyoruz.",
      en: "For a haircut in Kemer, our Atatürk Street salon starts with a personal consultation that considers your face shape and hair texture. From a simple trim to a completely new style, every cut is planned to make everyday styling easier.",
      ru: "Стрижка в Кемере в нашем салоне на улице Ататюрка начинается с консультации: мы учитываем форму лица и структуру волос. От подравнивания кончиков до новой формы — каждую стрижку продумываем так, чтобы укладка дома была простой.",
      de: "Ein Haarschnitt in Kemer beginnt in unserem Salon in der Atatürk-Straße mit einer persönlichen Beratung zu Gesichtsform und Haarstruktur. Vom Spitzenschneiden bis zum neuen Look planen wir jeden Schnitt so, dass das Styling zu Hause leichtfällt.",
    },
    alt: { tr: "Kemer'de kadın saç kesimi – Jasmine Coiffeur", en: "Women's haircut in Kemer – Jasmine Coiffeur", ru: "Женская стрижка в Кемере – Jasmine Coiffeur", de: "Damenhaarschnitt in Kemer – Jasmine Coiffeur" },
  },
  "hair-coloring": {
    title: {
      tr: "Kemer Saç Boyama, Balyaj, Ombre ve Röfle | Jasmine Coiffeur",
      en: "Hair Colour, Balayage & Highlights in Kemer | Jasmine Coiffeur",
      ru: "Окрашивание волос, балаяж и мелирование в Кемере | Jasmine Coiffeur",
      de: "Haare färben, Balayage & Strähnen in Kemer | Jasmine Coiffeur",
    },
    desc: {
      tr: "Kemer'de saç boyama: balyaj, ombre, röfle, babylights, AirTouch, beyaz kapatma ve renk düzeltme. 20 yılı aşkın renk deneyimi. WhatsApp ile randevu.",
      en: "Hair colouring in Kemer: balayage, ombré, highlights, babylights, AirTouch, grey coverage and colour correction, with over 20 years of colour experience.",
      ru: "Окрашивание волос в Кемере: балаяж, омбре, мелирование, babylights, AirTouch, закрашивание седины и коррекция цвета. Более 20 лет опыта.",
      de: "Haare färben in Kemer: Balayage, Ombré, Strähnen, Babylights, AirTouch, Grauabdeckung und Farbkorrektur – mit über 20 Jahren Farberfahrung.",
    },
    h1: { tr: "Kemer'de Saç Boyama ve Renklendirme", en: "Hair Colouring in Kemer", ru: "Окрашивание волос в Кемере", de: "Haarfarbe & Coloration in Kemer" },
    intro: {
      tr: "Renk, Jasmine Coiffeur'un 20 yılı aşkın süredir en çok güvenilen uzmanlık alanı. Kemer'de saç boyama, balyaj veya röfle düşünüyorsanız önce saçınızın geçmişini ve cilt alt tonunuzu değerlendirip size özel bir renk planı hazırlıyoruz.",
      en: "Colour has been Jasmine Coiffeur's most trusted speciality for more than 20 years. If you are considering hair colour, balayage or highlights in Kemer, we first look at your hair's history and skin undertone to create a personal colour plan.",
      ru: "Окрашивание — главная специализация Jasmine Coiffeur уже более 20 лет. Если вы думаете об окрашивании, балаяже или мелировании в Кемере, сначала мы оцениваем историю волос и подтон кожи и составляем индивидуальный план.",
      de: "Farbe ist seit über 20 Jahren die gefragteste Spezialität von Jasmine Coiffeur. Wenn Sie in Kemer über Färben, Balayage oder Strähnen nachdenken, beurteilen wir zuerst Farbhistorie und Hautunterton und erstellen einen persönlichen Farbplan.",
    },
    alt: { tr: "Kemer'de saç boyama ve balyaj – Jasmine Coiffeur", en: "Hair colouring and balayage in Kemer – Jasmine Coiffeur", ru: "Окрашивание и балаяж в Кемере – Jasmine Coiffeur", de: "Haarfarbe und Balayage in Kemer – Jasmine Coiffeur" },
  },
  "hair-care-repair": {
    title: {
      tr: "Kemer Keratin Bakımı ve Saç Botoksu | Jasmine Coiffeur",
      en: "Keratin Treatment & Hair Botox in Kemer | Jasmine Coiffeur",
      ru: "Кератин и ботокс для волос в Кемере | Jasmine Coiffeur",
      de: "Keratinbehandlung & Haarbotox in Kemer | Jasmine Coiffeur",
    },
    desc: {
      tr: "Kemer'de keratin bakımı, saç botoksu, nem, protein ve bağ onarım bakımları. Güneş ve denizle yorulan saçlar için kişiye özel salon bakımı.",
      en: "Keratin treatments, hair botox, moisture, protein and bond-building care in Kemer — salon care for hair tired by sun and sea.",
      ru: "Кератин, ботокс для волос, увлажнение, протеиновый и бонд-уход в Кемере — салонный уход для волос после солнца и моря.",
      de: "Keratin, Haarbotox, Feuchtigkeits-, Protein- und Bond-Pflege in Kemer – Salonpflege für Haar, das Sonne und Meer gestresst haben.",
    },
    h1: { tr: "Kemer'de Saç Bakımı: Keratin ve Saç Botoksu", en: "Hair Care in Kemer: Keratin & Hair Botox", ru: "Уход за волосами в Кемере: кератин и ботокс", de: "Haarpflege in Kemer: Keratin & Haarbotox" },
    intro: {
      tr: "Akdeniz güneşi, deniz suyu ve havuz klorunu saçlar her yaz yeniden hisseder. Kemer'de keratin bakımı ve saç botoksu uygulamalarımızı, saçınızın o anki ihtiyacına göre seçiyor; evde sürdürebileceğiniz bakım önerileriyle tamamlıyoruz.",
      en: "Mediterranean sun, sea water and pool chlorine leave their mark on hair every summer. We choose keratin and hair botox treatments in Kemer according to what your hair needs right now, and finish with care tips you can follow at home.",
      ru: "Средиземноморское солнце, морская вода и хлор каждый год сказываются на волосах. Кератин и ботокс для волос в Кемере мы подбираем по текущему состоянию волос и дополняем советами по домашнему уходу.",
      de: "Mittelmeersonne, Salzwasser und Chlor hinterlassen jeden Sommer Spuren im Haar. Keratin und Haarbotox in Kemer wählen wir nach dem aktuellen Bedarf Ihres Haares und ergänzen sie mit Pflegetipps für zu Hause.",
    },
    alt: { tr: "Kemer'de keratin bakımı ve saç botoksu – Jasmine Coiffeur", en: "Keratin and hair botox in Kemer – Jasmine Coiffeur", ru: "Кератин и ботокс для волос в Кемере – Jasmine Coiffeur", de: "Keratin und Haarbotox in Kemer – Jasmine Coiffeur" },
  },
  "styling-special": {
    title: {
      tr: "Kemer Brezilya Fönü, Kalıcı Fön ve Saç Kaynak | Jasmine Coiffeur",
      en: "Brazilian Blow-Dry, Styling & Extensions in Kemer | Jasmine Coiffeur",
      ru: "Бразильское выпрямление, укладки и наращивание в Кемере | Jasmine Coiffeur",
      de: "Brazilian Blow-Dry, Styling & Haarverlängerung in Kemer | Jasmine Coiffeur",
    },
    desc: {
      tr: "Kemer'de Brezilya fönü, kalıcı fön, su dalgası, maşa, davet saçları ve saç kaynak uygulamaları. Özel gününüz için WhatsApp'tan randevu alın.",
      en: "Brazilian blow-dry, long-lasting blow-dry, water waves, curls, event hairstyles and hair extensions in Kemer. Book via WhatsApp.",
      ru: "Бразильское выпрямление, долговременная укладка, волны, локоны, праздничные причёски и наращивание волос в Кемере.",
      de: "Brazilian Blow-Dry, Dauerföhn, Wasserwellen, Locken, Eventfrisuren und Haarverlängerung in Kemer. Termin per WhatsApp.",
    },
    h1: { tr: "Kemer'de Saç Şekillendirme ve Özel Uygulamalar", en: "Hair Styling & Special Services in Kemer", ru: "Укладки и специальные услуги в Кемере", de: "Styling & Spezialanwendungen in Kemer" },
    intro: {
      tr: "Daha düzenli ve kolay şekil alan saçlar ya da bir davet için hacimli dalgalar… Kemer'deki salonumuzda Brezilya fönü, kalıcı fön ve saç kaynak uygulamalarını saç yapınıza uygun şekilde planlıyoruz.",
      en: "Smoother, easier-to-style hair or voluminous waves for an event — at our Kemer salon we plan Brazilian blow-dries, long-lasting blow-dries and extensions to suit your hair type.",
      ru: "Более послушные волосы на каждый день или объёмные волны к празднику — в нашем салоне в Кемере мы подбираем бразильское выпрямление, долговременную укладку и наращивание под ваш тип волос.",
      de: "Glatteres, pflegeleichtes Haar oder voluminöse Wellen für einen Anlass – in unserem Salon in Kemer planen wir Brazilian Blow-Dry, Dauerföhn und Extensions passend zu Ihrer Haarstruktur.",
    },
    alt: { tr: "Kemer'de saç şekillendirme – Jasmine Coiffeur", en: "Hair styling in Kemer – Jasmine Coiffeur", ru: "Укладка волос в Кемере – Jasmine Coiffeur", de: "Haarstyling in Kemer – Jasmine Coiffeur" },
  },
  "brows-lashes": {
    title: {
      tr: "Kemer Kaş Tasarımı, Kaş Laminasyonu ve Kirpik Lifting | Jasmine Coiffeur",
      en: "Brow Design, Brow Lamination & Lash Lift in Kemer | Jasmine Coiffeur",
      ru: "Дизайн бровей, ламинирование и лифтинг ресниц в Кемере | Jasmine Coiffeur",
      de: "Augenbrauendesign, Brow Lamination & Wimpernlifting in Kemer | Jasmine Coiffeur",
    },
    desc: {
      tr: "Kemer'de kaş tasarımı, kaş laminasyonu, kaş ve kirpik boyama, kirpik lifting, ipek kirpik ve kirpik uzatma. Kemer Merkez, her gün 09:00–21:00.",
      en: "Brow design, brow lamination, brow and lash tinting, lash lift, silk lashes and lash extensions in central Kemer, open daily 09:00–21:00.",
      ru: "Дизайн и ламинирование бровей, окрашивание, лифтинг ресниц, шёлковые ресницы и наращивание в центре Кемера, ежедневно 09:00–21:00.",
      de: "Augenbrauendesign, Brow Lamination, Färben, Wimpernlifting, Seidenwimpern und Wimpernverlängerung im Zentrum von Kemer, täglich 09:00–21:00.",
    },
    h1: { tr: "Kemer'de Kaş ve Kirpik Uygulamaları", en: "Brows & Lashes in Kemer", ru: "Брови и ресницы в Кемере", de: "Augenbrauen & Wimpern in Kemer" },
    intro: {
      tr: "Kemer'de kaş tasarımı ve kirpik lifting, tatilde ya da yoğun günlerde makyajsız da bakımlı görünmenin pratik yollarından. Yüz oranlarınıza uygun doğal bir çerçeve hedefliyoruz.",
      en: "Brow design and lash lifts in Kemer are a practical way to look groomed without make-up on holiday or busy days. We aim for a natural frame that suits your facial proportions.",
      ru: "Дизайн бровей и лифтинг ресниц в Кемере — простой способ выглядеть ухоженно без макияжа в отпуске и в загруженные дни. Мы стремимся к естественной форме по пропорциям лица.",
      de: "Augenbrauendesign und Wimpernlifting in Kemer sind ein praktischer Weg, im Urlaub oder an vollen Tagen auch ohne Make-up gepflegt auszusehen. Wir streben einen natürlichen Rahmen passend zu Ihren Proportionen an.",
    },
    alt: { tr: "Kemer'de kaş tasarımı ve kirpik lifting – Jasmine Coiffeur", en: "Brow design and lash lift in Kemer – Jasmine Coiffeur", ru: "Дизайн бровей и лифтинг ресниц в Кемере – Jasmine Coiffeur", de: "Augenbrauendesign und Wimpernlifting in Kemer – Jasmine Coiffeur" },
  },
  "skin-care": {
    title: {
      tr: "Kemer Cilt Bakımı | Jasmine Coiffeur Güzellik Merkezi",
      en: "Facials & Skin Care in Kemer | Jasmine Coiffeur Beauty Center",
      ru: "Уход за лицом в Кемере | Салон красоты Jasmine Coiffeur",
      de: "Gesichtspflege in Kemer | Jasmine Coiffeur Beauty-Salon",
    },
    desc: {
      tr: "Kemer'de cilt tipinize göre klasik cilt bakımı, derinlemesine temizlik, nem bakımı, peeling ve maske uygulamaları. Kozmetik bakım; tıbbi tedavi değildir.",
      en: "Facials in Kemer planned for your skin type: classic facials, deep cleansing, hydration, exfoliation and masks. Cosmetic care, not medical treatment.",
      ru: "Уход за лицом в Кемере по типу кожи: классический уход, глубокое очищение, увлажнение, пилинг и маски. Косметические процедуры, не медицинские.",
      de: "Gesichtspflege in Kemer nach Hauttyp: klassische Behandlung, Tiefenreinigung, Feuchtigkeit, Peeling und Masken. Kosmetische, keine medizinische Behandlung.",
    },
    h1: { tr: "Kemer'de Cilt Bakımı", en: "Facials & Skin Care in Kemer", ru: "Уход за кожей лица в Кемере", de: "Gesichtspflege in Kemer" },
    intro: {
      tr: "Kemer'de cilt bakımı, güneşe ve tuzlu suya sık maruz kalan cilde ferahlık katmanın keyifli bir yolu. Uygulamalarımız kozmetik niteliktedir ve cilt tipinize göre planlanır.",
      en: "A facial in Kemer is a pleasant way to refresh skin that sees plenty of sun and salt water. Our treatments are cosmetic and planned around your skin type.",
      ru: "Уход за лицом в Кемере — приятный способ освежить кожу, которая часто бывает на солнце и в морской воде. Наши процедуры косметические и подбираются по типу кожи.",
      de: "Eine Gesichtsbehandlung in Kemer ist eine angenehme Erfrischung für Haut, die viel Sonne und Salzwasser abbekommt. Unsere Anwendungen sind kosmetisch und auf Ihren Hauttyp abgestimmt.",
    },
    alt: { tr: "Kemer'de cilt bakımı – Jasmine Coiffeur", en: "Facial in Kemer – Jasmine Coiffeur", ru: "Уход за лицом в Кемере – Jasmine Coiffeur", de: "Gesichtspflege in Kemer – Jasmine Coiffeur" },
  },
  "hands-feet": {
    title: {
      tr: "Kemer Manikür, Pedikür ve Protez Tırnak | Jasmine Coiffeur",
      en: "Manicure, Pedicure & Acrylic Nails in Kemer | Jasmine Coiffeur",
      ru: "Маникюр, педикюр и наращивание ногтей в Кемере | Jasmine Coiffeur",
      de: "Maniküre, Pediküre & Acrylnägel in Kemer | Jasmine Coiffeur",
    },
    desc: {
      tr: "Kemer'de manikür, pedikür, kalıcı oje, jel tırnak, protez tırnak, nail art ve parafin bakımı. Hijyen kurallarına özen gösteren salon, her gün açık.",
      en: "Manicure, pedicure, gel polish, gel and acrylic nails, nail art and paraffin care in Kemer. Hygiene-focused salon, open every day.",
      ru: "Маникюр, педикюр, гель-лак, гелевые и акриловые ногти, нейл-арт и парафин в Кемере. Соблюдаем гигиену, работаем ежедневно.",
      de: "Maniküre, Pediküre, Shellac, Gel- und Acrylnägel, Nail Art und Paraffinpflege in Kemer. Hygienebewusster Salon, täglich geöffnet.",
    },
    h1: { tr: "Kemer'de Manikür, Pedikür ve Tırnak Bakımı", en: "Manicure, Pedicure & Nails in Kemer", ru: "Маникюр, педикюр и ногти в Кемере", de: "Maniküre, Pediküre & Nägel in Kemer" },
    intro: {
      tr: "Sandalet mevsimi Kemer'de uzun sürer. Manikür, pedikür ve protez tırnak uygulamalarımızda temiz aletler, özenli işçilik ve tatil programınıza uyan randevu saatleri sunuyoruz.",
      en: "Sandal season lasts a long time in Kemer. For manicures, pedicures and acrylic nails we offer clean tools, careful work and appointment times that fit around your holiday plans.",
      ru: "Сезон открытой обуви в Кемере длится долго. Для маникюра, педикюра и наращивания ногтей — чистые инструменты, аккуратная работа и удобное время записи.",
      de: "Die Sandalensaison dauert in Kemer lange. Für Maniküre, Pediküre und Acrylnägel bieten wir saubere Instrumente, sorgfältige Arbeit und Termine, die zu Ihrem Urlaub passen.",
    },
    alt: { tr: "Kemer'de manikür ve protez tırnak – Jasmine Coiffeur", en: "Manicure and acrylic nails in Kemer – Jasmine Coiffeur", ru: "Маникюр и наращивание ногтей в Кемере – Jasmine Coiffeur", de: "Maniküre und Acrylnägel in Kemer – Jasmine Coiffeur" },
  },
  makeup: {
    title: {
      tr: "Kemer Profesyonel Makyaj ve Gelin Makyajı | Jasmine Coiffeur",
      en: "Professional Make-up in Kemer | Jasmine Coiffeur",
      ru: "Профессиональный макияж в Кемере | Jasmine Coiffeur",
      de: "Professionelles Make-up in Kemer | Jasmine Coiffeur",
    },
    desc: {
      tr: "Kemer'de profesyonel makyaj: günlük, gece, nişan, davet ve gelin makyajı, doğal makyaj ve soft glam. Etkinlik saatinize göre randevu.",
      en: "Professional make-up in Kemer: day, evening, engagement, event and bridal looks, natural make-up and soft glam, timed to your event.",
      ru: "Профессиональный макияж в Кемере: дневной, вечерний, на помолвку, на мероприятие и свадебный, натуральный и soft glam.",
      de: "Professionelles Make-up in Kemer: Tages-, Abend-, Verlobungs-, Event- und Braut-Make-up, natürlich oder Soft Glam – passend zu Ihrem Anlass.",
    },
    h1: { tr: "Kemer'de Profesyonel Makyaj", en: "Professional Make-up in Kemer", ru: "Профессиональный макияж в Кемере", de: "Professionelles Make-up in Kemer" },
    intro: {
      tr: "Kemer'de profesyonel makyaj için etkinliğinizin saatini, kıyafetinizi ve fotoğraf ışığını birlikte düşünüyoruz. Amaç, sizi değiştirmek değil, en güzel halinizi gün boyu taşımanızı sağlamak.",
      en: "For professional make-up in Kemer we consider your event time, outfit and the light for photos together. The goal is not to change you, but to help your best look last all day.",
      ru: "Для профессионального макияжа в Кемере мы учитываем время мероприятия, наряд и освещение для фото. Цель — не изменить вас, а подчеркнуть лучшее на весь день.",
      de: "Für professionelles Make-up in Kemer berücksichtigen wir Uhrzeit, Outfit und Fotolicht gemeinsam. Ziel ist nicht, Sie zu verändern, sondern Ihren schönsten Look den ganzen Tag zu halten.",
    },
    alt: { tr: "Kemer'de profesyonel makyaj – Jasmine Coiffeur", en: "Professional make-up in Kemer – Jasmine Coiffeur", ru: "Профессиональный макияж в Кемере – Jasmine Coiffeur", de: "Professionelles Make-up in Kemer – Jasmine Coiffeur" },
  },
  waxing: {
    title: {
      tr: "Kemer Ağda ve Epilasyon | Jasmine Coiffeur",
      en: "Waxing & Hair Removal in Kemer | Jasmine Coiffeur",
      ru: "Депиляция и эпиляция в Кемере | Jasmine Coiffeur",
      de: "Waxing & Haarentfernung in Kemer | Jasmine Coiffeur",
    },
    desc: {
      tr: "Kemer'de yüz ve vücut ağdası: kaş, bıyık, kol, bacak, koltuk altı, bikini bölgesi ve tüm vücut. Tek kullanımlık malzeme, hijyenik ortam.",
      en: "Face and body waxing in Kemer: brows, upper lip, arms, legs, underarms, bikini line and full body, with single-use materials.",
      ru: "Восковая депиляция лица и тела в Кемере: брови, над губой, руки, ноги, подмышки, бикини и всё тело. Одноразовые материалы.",
      de: "Waxing für Gesicht und Körper in Kemer: Augenbrauen, Oberlippe, Arme, Beine, Achseln, Bikinizone und Ganzkörper – mit Einwegmaterialien.",
    },
    h1: { tr: "Kemer'de Ağda ve Epilasyon", en: "Waxing & Hair Removal in Kemer", ru: "Депиляция и эпиляция в Кемере", de: "Waxing & Haarentfernung in Kemer" },
    intro: {
      tr: "Kemer'de deniz ve havuz günlerinden önce pürüzsüz bir cilt için yüz ve vücut ağdası yapıyoruz. Uygulama sonrası güneşe çıkmadan önce dikkat edilmesi gerekenleri de sizinle paylaşıyoruz.",
      en: "Before beach and pool days in Kemer, we offer face and body waxing for smooth skin, and share what to keep in mind before going out in the sun afterwards.",
      ru: "Перед днями на пляже и у бассейна в Кемере делаем депиляцию лица и тела и рассказываем, что учесть перед выходом на солнце.",
      de: "Vor Strand- und Pooltagen in Kemer bieten wir Waxing für Gesicht und Körper an und sagen Ihnen, worauf Sie danach in der Sonne achten sollten.",
    },
    alt: { tr: "Kemer'de ağda – Jasmine Coiffeur", en: "Waxing in Kemer – Jasmine Coiffeur", ru: "Депиляция в Кемере – Jasmine Coiffeur", de: "Waxing in Kemer – Jasmine Coiffeur" },
  },
  "bridal-packages": {
    title: {
      tr: "Kemer Gelin Saçı ve Gelin Makyajı Paketleri | Jasmine Coiffeur",
      en: "Bridal Hair & Make-up in Kemer | Jasmine Coiffeur",
      ru: "Свадебная причёска и макияж в Кемере | Jasmine Coiffeur",
      de: "Brautfrisur & Braut-Make-up in Kemer | Jasmine Coiffeur",
    },
    desc: {
      tr: "Kemer'de gelin saçı, gelin makyajı, gelin başı paketi, nişan ve kına hazırlığı, anne ve yakınlar için hazırlık. Deneme seansı için erken iletişime geçin.",
      en: "Bridal hair, bridal make-up, bridal packages, engagement and henna-night styling, and styling for family in Kemer. Contact us early for a trial.",
      ru: "Свадебная причёска и макияж, свадебные пакеты, подготовка к помолвке и вечеру хны, образы для близких в Кемере. Свяжитесь заранее для пробы.",
      de: "Brautfrisur, Braut-Make-up, Brautpakete, Styling für Verlobung und Henna-Abend sowie für die Familie in Kemer. Für einen Probetermin früh melden.",
    },
    h1: { tr: "Kemer'de Gelin Saçı, Gelin Makyajı ve Özel Gün Paketleri", en: "Bridal Hair, Make-up & Occasion Packages in Kemer", ru: "Свадебные причёски, макияж и пакеты в Кемере", de: "Brautfrisur, Make-up & Anlasspakete in Kemer" },
    intro: {
      tr: "Kemer'de evlenen yerli ve yabancı çiftler için gelin saçı ve gelin makyajını, deneme seansından düğün sabahına kadar bir plan dahilinde hazırlıyoruz. Dört dilde iletişim kurabildiğimiz için yurt dışından gelen gelinler de süreci rahatça takip edebiliyor.",
      en: "For couples from Turkey and abroad marrying in Kemer, we plan bridal hair and make-up from the trial session to the wedding morning. Because we communicate in four languages, brides coming from abroad can follow every step with ease.",
      ru: "Для пар, которые женятся в Кемере, мы планируем свадебную причёску и макияж от пробы до утра свадьбы. Мы общаемся на четырёх языках, поэтому невестам из-за рубежа легко держать всё под контролем.",
      de: "Für Paare aus der Türkei und dem Ausland, die in Kemer heiraten, planen wir Brautfrisur und Make-up vom Probetermin bis zum Hochzeitsmorgen. Da wir in vier Sprachen kommunizieren, behalten auch Bräute aus dem Ausland den Überblick.",
    },
    alt: { tr: "Kemer'de gelin saçı ve gelin makyajı – Jasmine Coiffeur", en: "Bridal hair and make-up in Kemer – Jasmine Coiffeur", ru: "Свадебная причёска и макияж в Кемере – Jasmine Coiffeur", de: "Brautfrisur und Braut-Make-up in Kemer – Jasmine Coiffeur" },
  },
};
