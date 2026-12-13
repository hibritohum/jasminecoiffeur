import type { Locale } from "@/i18n/config";

/** Ana sayfa: "Kemer güzellik merkezi / güzellik salonu / kadın kuaförü" içerik bölümü ve SSS. */
type HomeSeo = {
  pillarEyebrow: string;
  pillarTitle: string;
  pillar: string[];
  focusTitle: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
};

export const homeSeo: Record<Locale, HomeSeo> = {
  tr: {
    pillarEyebrow: "Kemer kadın kuaförü · güzellik merkezi",
    pillarTitle: "Kemer'de kuaför ve güzellik hizmetleri tek adreste",
    pillar: [
      "Jasmine Coiffeur, Kemer Merkez'de Atatürk Caddesi üzerinde 20 yılı aşkın süredir hizmet veren bir kadın kuaförü ve güzellik merkezidir. Saç kesimi, saç boyama, balyaj, ombre ve röfle gibi kuaförlük hizmetlerini; keratin ve saç botoksu bakımlarını; cilt bakımı, kaş ve kirpik uygulamaları, manikür, pedikür, protez tırnak, makyaj ve ağda gibi güzellik salonu hizmetlerini aynı çatı altında sunuyoruz.",
      "Kemer'de bir güzellik salonu ararken pek çok misafirimiz, saçı ve tırnağı ya da makyajı tek randevuda halletmek istiyor. Bu yüzden işlemleri birbirine uygun sırayla planlıyor, gelin ve özel gün hazırlıklarında saç, makyaj ve bakımı tek bir programda topluyoruz. Kemer'de yaşayan kadınlara ve her yıl ilçeye gelen yabancı misafirlere Türkçe, İngilizce, Rusça ve Almanca hizmet veriyoruz.",
    ],
    focusTitle: "Kemer'de en çok sorulan uygulamalar",
    faqTitle: "Sık Sorulan Sorular",
    faq: [
      { q: "Jasmine Coiffeur nerede?", a: "Salonumuz Kemer Merkez'de, Atatürk Caddesi No:29/1 adresindedir. Kemer'de tek salonumuz burasıdır; şubemiz bulunmamaktadır." },
      { q: "Çalışma saatleriniz nedir?", a: "Haftanın her günü 09:00–21:00 saatleri arasında açığız." },
      { q: "Nasıl randevu alabilirim?", a: "WhatsApp üzerinden 0535 627 54 29 numarasına yazabilir veya web sitemizdeki randevu formunu doldurabilirsiniz. Randevunuz, salonumuz size dönüş yapıp onayladığında kesinleşir." },
      { q: "Hem kuaför hem güzellik hizmetlerini aynı gün alabilir miyim?", a: "Evet. Örneğin saç boyama ile manikürü ya da gelin saçı ile makyajı aynı randevuda planlayabiliriz. Talebinizde tüm işlemleri belirtirseniz süreyi buna göre ayırırız." },
      { q: "Yabancı dil konuşuyor musunuz?", a: "Kemer'e gelen yabancı misafirlerimizle İngilizce, Rusça ve Almanca iletişim kuruyoruz; web sitemiz de bu dillerde kullanılabilir." },
      { q: "Fiyatlarınız nasıl belirleniyor?", a: "Fiyatlar saç uzunluğu, saç yoğunluğu, kullanılan ürünler ve işlem kapsamına göre değişir. Güncel fiyat için fiyat sayfamızdaki “Fiyat sor” butonlarıyla WhatsApp'tan bize ulaşabilirsiniz." },
    ],
  },
  en: {
    pillarEyebrow: "Kemer hair salon · beauty center",
    pillarTitle: "Hair salon and beauty center in Kemer, all in one place",
    pillar: [
      "Jasmine Coiffeur is a ladies' hair salon and beauty center that has been welcoming guests on Atatürk Street in central Kemer for more than 20 years. Under one roof we offer haircuts, hair colour, balayage, ombré and highlights; keratin and hair botox treatments; and beauty services such as facials, brows and lashes, manicures, pedicures, acrylic nails, make-up and waxing.",
      "Many guests looking for a beauty salon in Kemer want to take care of hair and nails or make-up in a single visit, so we plan treatments in a sensible order and bring hair, make-up and care together for brides and special occasions. We welcome women who live in Kemer and international guests who return every year, in Turkish, English, Russian and German.",
    ],
    focusTitle: "Most requested treatments in Kemer",
    faqTitle: "Frequently Asked Questions",
    faq: [
      { q: "Where is Jasmine Coiffeur?", a: "Our salon is in central Kemer at Atatürk Street No. 29/1. This is our only salon in Kemer; we have no branches." },
      { q: "What are your opening hours?", a: "We are open every day of the week from 09:00 to 21:00." },
      { q: "How can I book an appointment?", a: "Message us on WhatsApp at +90 535 627 54 29 or use the booking form on our website. Your appointment is confirmed once our salon replies." },
      { q: "Can I book hair and beauty services on the same day?", a: "Yes. For example, we can plan hair colour and a manicure, or bridal hair and make-up, in one appointment. List everything in your request and we will reserve enough time." },
      { q: "Do you speak English?", a: "Yes — we communicate with international guests in English, Russian and German, and our website is available in these languages." },
      { q: "How are your prices set?", a: "Prices depend on hair length, density, the products used and the scope of the service. Use the “Ask price” buttons on our price page to contact us on WhatsApp for current prices." },
    ],
  },
  ru: {
    pillarEyebrow: "Парикмахерская · салон красоты в Кемере",
    pillarTitle: "Парикмахерская и салон красоты в Кемере — всё в одном месте",
    pillar: [
      "Jasmine Coiffeur — женская парикмахерская и салон красоты на улице Ататюрка в центре Кемера, работающий более 20 лет. Под одной крышей мы предлагаем стрижки, окрашивание, балаяж, омбре и мелирование; кератин и ботокс для волос; а также уход за лицом, брови и ресницы, маникюр, педикюр, наращивание ногтей, макияж и депиляцию.",
      "Многие, кто ищет салон красоты в Кемере, хотят за один визит сделать и волосы, и ногти или макияж. Поэтому мы планируем процедуры в удобном порядке и объединяем причёску, макияж и уход для невест и особых случаев. Мы принимаем жительниц Кемера и гостей из-за рубежа и общаемся на турецком, английском, русском и немецком языках.",
    ],
    focusTitle: "Популярные процедуры в Кемере",
    faqTitle: "Частые вопросы",
    faq: [
      { q: "Где находится Jasmine Coiffeur?", a: "Салон находится в центре Кемера, ул. Ататюрка, 29/1. Это наш единственный салон в Кемере, филиалов нет." },
      { q: "Какие часы работы?", a: "Мы работаем ежедневно с 09:00 до 21:00." },
      { q: "Как записаться?", a: "Напишите нам в WhatsApp: +90 535 627 54 29 или заполните форму записи на сайте. Запись подтверждается после ответа салона." },
      { q: "Можно ли в один день сделать волосы и бьюти-процедуры?", a: "Да. Например, окрашивание и маникюр или свадебную причёску и макияж можно запланировать в одну запись. Перечислите всё в заявке — мы выделим нужное время." },
      { q: "Вы говорите по-русски?", a: "Да, мы общаемся с гостями на русском, английском и немецком языках, и сайт доступен на этих языках." },
      { q: "Как формируются цены?", a: "Стоимость зависит от длины и густоты волос, используемых средств и объёма работы. Нажмите «Узнать цену» на странице цен, чтобы уточнить стоимость в WhatsApp." },
    ],
  },
  de: {
    pillarEyebrow: "Friseur Kemer · Beauty-Salon",
    pillarTitle: "Friseur und Beauty-Salon in Kemer – alles an einem Ort",
    pillar: [
      "Jasmine Coiffeur ist ein Damenfriseur und Beauty-Salon, der seit mehr als 20 Jahren Gäste in der Atatürk-Straße im Zentrum von Kemer empfängt. Unter einem Dach bieten wir Haarschnitt, Haarfarbe, Balayage, Ombré und Strähnen, Keratin- und Haarbotox-Behandlungen sowie Beauty-Leistungen wie Gesichtspflege, Augenbrauen und Wimpern, Maniküre, Pediküre, Acrylnägel, Make-up und Waxing.",
      "Viele Gäste, die in Kemer einen Beauty-Salon suchen, möchten Haare und Nägel oder Make-up in einem Besuch erledigen. Deshalb planen wir die Behandlungen in sinnvoller Reihenfolge und verbinden bei Bräuten und besonderen Anlässen Frisur, Make-up und Pflege in einem Programm. Wir betreuen Frauen aus Kemer und internationale Stammgäste auf Türkisch, Englisch, Russisch und Deutsch.",
    ],
    focusTitle: "Gefragte Anwendungen in Kemer",
    faqTitle: "Häufige Fragen",
    faq: [
      { q: "Wo ist Jasmine Coiffeur?", a: "Unser Salon liegt im Zentrum von Kemer, Atatürk-Straße Nr. 29/1. Das ist unser einziger Salon in Kemer; Filialen gibt es nicht." },
      { q: "Wann haben Sie geöffnet?", a: "Wir sind an allen Tagen der Woche von 09:00 bis 21:00 Uhr geöffnet." },
      { q: "Wie kann ich einen Termin buchen?", a: "Schreiben Sie uns per WhatsApp an +90 535 627 54 29 oder nutzen Sie das Terminformular auf unserer Website. Ihr Termin ist bestätigt, sobald unser Salon antwortet." },
      { q: "Kann ich Friseur- und Beauty-Leistungen am selben Tag buchen?", a: "Ja. Zum Beispiel Haarfarbe und Maniküre oder Brautfrisur und Make-up in einem Termin. Nennen Sie alles in Ihrer Anfrage, dann planen wir genug Zeit ein." },
      { q: "Sprechen Sie Deutsch?", a: "Ja, wir kommunizieren mit internationalen Gästen auf Deutsch, Englisch und Russisch; auch unsere Website gibt es in diesen Sprachen." },
      { q: "Wie entstehen Ihre Preise?", a: "Die Preise hängen von Haarlänge, Haardichte, verwendeten Produkten und Umfang der Behandlung ab. Über die Buttons „Preis anfragen“ auf unserer Preisseite erreichen Sie uns per WhatsApp." },
    ],
  },
};
