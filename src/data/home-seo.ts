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
      "Saç ile tırnağı ya da makyajı aynı gün yaptırmak isterseniz işlemleri birbirine uygun sırayla planlıyoruz. Gelin ve özel gün hazırlıklarında saç, makyaj ve bakımı tek bir programda topluyoruz. Web sitemizi Türkçe, İngilizce, Rusça ve Almanca kullanabilirsiniz.",
    ],
    focusTitle: "Kemer'de öne çıkan uygulamalar",
    faqTitle: "Sık Sorulan Sorular",
    faq: [
      { q: "Jasmine Coiffeur nerede?", a: "Salonumuz Kemer Merkez'de, Atatürk Caddesi No:29/1 adresindedir. Kemer'de tek salonumuz burasıdır; şubemiz bulunmamaktadır." },
      { q: "Çalışma saatleriniz nedir?", a: "Haftanın her günü 09:00–21:00 saatleri arasında açığız." },
      { q: "Nasıl randevu alabilirim?", a: "WhatsApp üzerinden 0535 627 54 29 numarasına yazabilir veya web sitemizdeki randevu formunu doldurabilirsiniz. Randevunuz, salonumuz size dönüş yapıp onayladığında kesinleşir." },
      { q: "Hem kuaför hem güzellik hizmetlerini aynı gün alabilir miyim?", a: "Evet. Örneğin saç boyama ile manikürü ya da gelin saçı ile makyajı aynı randevuda planlayabiliriz. Talebinizde tüm işlemleri belirtirseniz süreyi buna göre ayırırız." },
      { q: "Web sitesi hangi dillerde?", a: "Web sitemiz Türkçe, İngilizce, Rusça ve Almanca kullanılabilir. Yabancı dildeki randevu ve fiyat mesajlarına hizmetin Türkçe adı da otomatik eklenir." },
      { q: "Fiyatlarınız nasıl belirleniyor?", a: "Fiyatlar saç uzunluğu, saç yoğunluğu, kullanılan ürünler ve işlem kapsamına göre değişir. Güncel fiyat için fiyat sayfamızdaki “Fiyat sor” butonlarıyla WhatsApp'tan bize ulaşabilirsiniz." },
    ],
  },
  en: {
    pillarEyebrow: "Kemer hair salon · beauty center",
    pillarTitle: "Hair salon and beauty center in Kemer, all in one place",
    pillar: [
      "Jasmine Coiffeur is a ladies' hair salon and beauty center that has been welcoming guests on Atatürk Street in central Kemer for more than 20 years. Under one roof we offer haircuts, hair colour, balayage, ombré and highlights; keratin and hair botox treatments; and beauty services such as facials, brows and lashes, manicures, pedicures, acrylic nails, make-up and waxing.",
      "If you would like hair together with nails or make-up on the same day, we plan the treatments in a sensible order. For brides and special occasions we bring hair, make-up and care together in one programme. Our website is available in Turkish, English, Russian and German.",
    ],
    focusTitle: "Featured treatments in Kemer",
    faqTitle: "Frequently Asked Questions",
    faq: [
      { q: "Where is Jasmine Coiffeur?", a: "Our salon is in central Kemer at Atatürk Street No. 29/1. This is our only salon in Kemer; we have no branches." },
      { q: "What are your opening hours?", a: "We are open every day of the week from 09:00 to 21:00." },
      { q: "How can I book an appointment?", a: "Message us on WhatsApp at +90 535 627 54 29 or use the booking form on our website. Your appointment is confirmed once our salon replies." },
      { q: "Can I book hair and beauty services on the same day?", a: "Yes. For example, we can plan hair colour and a manicure, or bridal hair and make-up, in one appointment. List everything in your request and we will reserve enough time." },
      { q: "Which languages is the website in?", a: "Our website is available in Turkish, English, Russian and German. Appointment and price messages sent in another language automatically include the Turkish service name for the salon." },
      { q: "How are your prices set?", a: "Prices depend on hair length, density, the products used and the scope of the service. Use the “Ask price” buttons on our price page to contact us on WhatsApp for current prices." },
    ],
  },
  ru: {
    pillarEyebrow: "Парикмахерская · салон красоты в Кемере",
    pillarTitle: "Парикмахерская и салон красоты в Кемере — всё в одном месте",
    pillar: [
      "Jasmine Coiffeur — женская парикмахерская и салон красоты на улице Ататюрка в центре Кемера, работающий более 20 лет. Под одной крышей мы предлагаем стрижки, окрашивание, балаяж, омбре и мелирование; кератин и ботокс для волос; а также уход за лицом, брови и ресницы, маникюр, педикюр, наращивание ногтей, макияж и депиляцию.",
      "Если вы хотите за один день сделать волосы и ногти или макияж, мы спланируем процедуры в удобном порядке. Для невест и особых случаев объединяем причёску, макияж и уход в одну программу. Наш сайт доступен на турецком, английском, русском и немецком языках.",
    ],
    focusTitle: "Избранные процедуры в Кемере",
    faqTitle: "Частые вопросы",
    faq: [
      { q: "Где находится Jasmine Coiffeur?", a: "Салон находится в центре Кемера, ул. Ататюрка, 29/1. Это наш единственный салон в Кемере, филиалов нет." },
      { q: "Какие часы работы?", a: "Мы работаем ежедневно с 09:00 до 21:00." },
      { q: "Как записаться?", a: "Напишите нам в WhatsApp: +90 535 627 54 29 или заполните форму записи на сайте. Запись подтверждается после ответа салона." },
      { q: "Можно ли в один день сделать волосы и бьюти-процедуры?", a: "Да. Например, окрашивание и маникюр или свадебную причёску и макияж можно запланировать в одну запись. Перечислите всё в заявке — мы выделим нужное время." },
      { q: "На каких языках доступен сайт?", a: "Сайт доступен на турецком, английском, русском и немецком языках. В сообщения о записи и цене на другом языке автоматически добавляется турецкое название услуги для салона." },
      { q: "Как формируются цены?", a: "Стоимость зависит от длины и густоты волос, используемых средств и объёма работы. Нажмите «Узнать цену» на странице цен, чтобы уточнить стоимость в WhatsApp." },
    ],
  },
  de: {
    pillarEyebrow: "Friseur Kemer · Beauty-Salon",
    pillarTitle: "Friseur und Beauty-Salon in Kemer – alles an einem Ort",
    pillar: [
      "Jasmine Coiffeur ist ein Damenfriseur und Beauty-Salon, der seit mehr als 20 Jahren Gäste in der Atatürk-Straße im Zentrum von Kemer empfängt. Unter einem Dach bieten wir Haarschnitt, Haarfarbe, Balayage, Ombré und Strähnen, Keratin- und Haarbotox-Behandlungen sowie Beauty-Leistungen wie Gesichtspflege, Augenbrauen und Wimpern, Maniküre, Pediküre, Acrylnägel, Make-up und Waxing.",
      "Möchten Sie Haare und Nägel oder Make-up am selben Tag, planen wir die Behandlungen in sinnvoller Reihenfolge. Für Bräute und besondere Anlässe verbinden wir Frisur, Make-up und Pflege in einem Programm. Unsere Website gibt es auf Türkisch, Englisch, Russisch und Deutsch.",
    ],
    focusTitle: "Ausgewählte Anwendungen in Kemer",
    faqTitle: "Häufige Fragen",
    faq: [
      { q: "Wo ist Jasmine Coiffeur?", a: "Unser Salon liegt im Zentrum von Kemer, Atatürk-Straße Nr. 29/1. Das ist unser einziger Salon in Kemer; Filialen gibt es nicht." },
      { q: "Wann haben Sie geöffnet?", a: "Wir sind an allen Tagen der Woche von 09:00 bis 21:00 Uhr geöffnet." },
      { q: "Wie kann ich einen Termin buchen?", a: "Schreiben Sie uns per WhatsApp an +90 535 627 54 29 oder nutzen Sie das Terminformular auf unserer Website. Ihr Termin ist bestätigt, sobald unser Salon antwortet." },
      { q: "Kann ich Friseur- und Beauty-Leistungen am selben Tag buchen?", a: "Ja. Zum Beispiel Haarfarbe und Maniküre oder Brautfrisur und Make-up in einem Termin. Nennen Sie alles in Ihrer Anfrage, dann planen wir genug Zeit ein." },
      { q: "In welchen Sprachen gibt es die Website?", a: "Unsere Website gibt es auf Türkisch, Englisch, Russisch und Deutsch. Termin- und Preisanfragen in einer anderen Sprache enthalten automatisch auch den türkischen Namen der Leistung für den Salon." },
      { q: "Wie entstehen Ihre Preise?", a: "Die Preise hängen von Haarlänge, Haardichte, verwendeten Produkten und Umfang der Behandlung ab. Über die Buttons „Preis anfragen“ auf unserer Preisseite erreichen Sie uns per WhatsApp." },
    ],
  },
};
