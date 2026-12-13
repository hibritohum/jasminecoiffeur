import type { L10n } from "@/i18n/config";

/** Kemer'in 12 mahallesi için yerel SEO içerikleri.
 *  Önemli: Jasmine Coiffeur'un tek salonu Kemer Merkez'dedir; bu sayfalar şube iddiası taşımaz. */
export type Neighborhood = {
  slug: string;
  name: L10n;
  fromTr: string; // Türkçe çıkma hâli: "Beldibi'nden"
  popular: string[]; // hizmet kategori slug'ları
  note: L10n;
  howTo: L10n;
};

export const neighborhoods: Neighborhood[] = [
  {
    slug: "arslanbucak",
    name: { tr: "Arslanbucak", en: "Arslanbucak", ru: "Арсланбуджак", de: "Arslanbucak" },
    fromTr: "Arslanbucak'tan",
    popular: ["hair-coloring", "hair-care-repair", "hands-feet"],
    note: {
      tr: "Arslanbucak, Kemer merkezine en yakın yerleşim alanlarından biri; bu yüzden pek çok misafirimiz iş çıkışı ya da alışveriş arasında salonumuza uğrayabiliyor. Dip boya, renk tazeleme ve düzenli bakım gibi sık tekrarlanan uygulamalar için yakın bir adres arayan Arslanbucaklı kadınlara Atatürk Caddesi'ndeki salonumuzda hizmet veriyoruz. Gün içinde kısa bir boşluk bulduğunuzda WhatsApp'tan yazmanız yeterli.",
      en: "Arslanbucak is one of the residential areas closest to Kemer Centre, so many guests drop by after work or between errands. For regular services such as root touch-ups, colour refreshes and hair care, our Atatürk Street salon is just a short trip away.",
      ru: "Арсланбуджак — один из ближайших к центру Кемера жилых районов, поэтому многие гостьи заходят к нам после работы или между делами. Для регулярных процедур — окрашивания корней, обновления цвета и ухода — наш салон на улице Ататюрка совсем рядом.",
      de: "Arslanbucak gehört zu den Wohngebieten, die dem Zentrum von Kemer am nächsten liegen – viele Gäste kommen nach der Arbeit oder zwischen Erledigungen vorbei. Für regelmäßige Leistungen wie Ansatzfarbe, Farbauffrischung und Haarpflege ist unser Salon in der Atatürk-Straße nur einen Katzensprung entfernt.",
    },
    howTo: {
      tr: "Arslanbucak'tan merkeze kısa bir sürüşle ulaşabilir, Atatürk Caddesi üzerindeki salonumuza kolayca gelebilirsiniz.",
      en: "A short drive takes you from Arslanbucak to the centre and our salon on Atatürk Street.",
      ru: "От Арсланбуджака до центра и нашего салона на улице Ататюрка — короткая поездка.",
      de: "Von Arslanbucak erreichen Sie das Zentrum und unseren Salon in der Atatürk-Straße mit einer kurzen Fahrt.",
    },
  },
  {
    slug: "beldibi",
    name: { tr: "Beldibi", en: "Beldibi", ru: "Бельдиби", de: "Beldibi" },
    fromTr: "Beldibi'nden",
    popular: ["styling-special", "makeup", "hair-care-repair"],
    note: {
      tr: "Kemer'in kuzeyinde, dağ ile denizin buluştuğu Beldibi, otelleri ve uzun sahil şeridiyle hem yerli hem yabancı misafirlerin tercih ettiği bir bölge. Tatilin ortasında bir davet, akşam yemeği ya da fotoğraf çekimi için fön, maşa veya makyaj isteyen Beldibi misafirlerimizi merkezdeki salonumuzda ağırlıyoruz. Deniz ve güneşten yorulan saçlar için keratin ve nem bakımları da bu bölgeden en çok sorulan uygulamalar arasında.",
      en: "In the north of Kemer, where the mountains meet the sea, Beldibi is popular with both Turkish and international holidaymakers. Guests from Beldibi hotels often visit us in the centre for a blow-dry, curls or make-up before a dinner, event or photo shoot, and for keratin or moisture treatments after days in the sun and sea.",
      ru: "Бельдиби на севере Кемера, где горы встречаются с морем, любят и местные жители, и туристы. Гостьи из отелей Бельдиби приезжают к нам в центр за укладкой, локонами или макияжем перед ужином, праздником или фотосессией, а также за кератином и увлажнением после солнца и моря.",
      de: "Im Norden von Kemer, wo Berge und Meer aufeinandertreffen, ist Beldibi bei einheimischen und internationalen Urlaubern beliebt. Gäste aus den Hotels in Beldibi kommen für Föhnfrisur, Locken oder Make-up vor einem Abendessen, Fest oder Fotoshooting zu uns ins Zentrum – und für Keratin- oder Feuchtigkeitspflege nach Tagen in Sonne und Meer.",
    },
    howTo: {
      tr: "Beldibi'nden D400 karayolu üzerinden güneye, Kemer merkezine doğru ilerleyerek salonumuza ulaşabilirsiniz; bölgeden merkeze dolmuş seferleri de bulunur.",
      en: "From Beldibi, head south on the D400 coastal road to Kemer Centre; local minibuses (dolmuş) also run to the centre.",
      ru: "Из Бельдиби поезжайте на юг по трассе D400 до центра Кемера; в центр также ходят маршрутные долмуши.",
      de: "Von Beldibi fahren Sie auf der Küstenstraße D400 Richtung Süden ins Zentrum von Kemer; auch Dolmuş-Minibusse fahren ins Zentrum.",
    },
  },
  {
    slug: "beycik",
    name: { tr: "Beycik", en: "Beycik", ru: "Бейджик", de: "Beycik" },
    fromTr: "Beycik'ten",
    popular: ["hair-cut-design", "hair-coloring", "skin-care"],
    note: {
      tr: "Tahtalı Dağı'nın eteklerinde, serin havası ve doğasıyla bilinen Beycik'ten merkeze inen misafirlerimiz genellikle tek ziyarette birden fazla işlemi birlikte yaptırmayı tercih ediyor. Kesim ve boyayı, ya da saç bakımı ile cilt bakımını aynı randevuda planlayarak yolculuğunuzu verimli hale getirebiliriz. Randevu talebinizde yapmak istediğiniz tüm işlemleri yazarsanız süreyi ona göre ayırırız.",
      en: "Guests coming down from Beycik, known for its cool mountain air at the foot of Mount Tahtalı, often like to combine several services in one visit. We can plan a cut and colour, or hair and skin care, in a single appointment — just list everything you'd like in your request and we'll reserve enough time.",
      ru: "Гостьи из Бейджика, известного прохладным горным воздухом у подножия горы Тахталы, часто совмещают несколько процедур за один визит. Мы можем запланировать стрижку и окрашивание или уход за волосами и кожей в одну запись — просто перечислите всё в заявке, и мы выделим нужное время.",
      de: "Gäste aus Beycik, bekannt für die kühle Bergluft am Fuß des Tahtalı-Bergs, verbinden gern mehrere Leistungen in einem Besuch. Schnitt und Farbe oder Haar- und Gesichtspflege planen wir gern in einem Termin – nennen Sie einfach alles in Ihrer Anfrage, und wir reservieren genug Zeit.",
    },
    howTo: {
      tr: "Beycik'ten dağ yolunu takip ederek sahile, oradan D400 karayolu ile kuzeye Kemer merkezine ulaşabilirsiniz.",
      en: "From Beycik, follow the mountain road down to the coast, then take the D400 north to Kemer Centre.",
      ru: "Из Бейджика спуститесь по горной дороге к побережью, затем по D400 на север до центра Кемера.",
      de: "Von Beycik folgen Sie der Bergstraße hinunter zur Küste und fahren dann auf der D400 nach Norden ins Zentrum von Kemer.",
    },
  },
  {
    slug: "camyuva",
    name: { tr: "Çamyuva", en: "Çamyuva", ru: "Чамьюва", de: "Çamyuva" },
    fromTr: "Çamyuva'dan",
    popular: ["hands-feet", "waxing", "hair-coloring"],
    note: {
      tr: "Çamyuva, çam ormanlarının denize indiği koylarıyla Kemer'in güneyindeki en sevilen tatil bölgelerinden biri. Buradaki otellerde konaklayan misafirlerimiz tatil başında manikür, pedikür ve ağda; tatil sonunda ise güneşle açılan saç rengini dengelemek için toner ve bakım uygulamaları için salonumuza geliyor. Yıllardır her yaz Çamyuva'dan gelen müdavimlerimizi tekrar ağırlamaktan mutluluk duyuyoruz.",
      en: "With pine forests reaching down to its bays, Çamyuva is one of the favourite holiday areas south of Kemer. Hotel guests here often visit us at the start of their stay for a manicure, pedicure or waxing, and at the end for toner and care to balance sun-lightened colour. We are always happy to welcome back our regulars from Çamyuva each summer.",
      ru: "Чамьюва с сосновыми лесами, спускающимися к бухтам, — один из любимых курортов к югу от Кемера. Гостьи местных отелей приходят к нам в начале отпуска на маникюр, педикюр и депиляцию, а в конце — на тонирование и уход, чтобы выровнять выгоревший на солнце цвет. Мы всегда рады нашим постоянным гостьям из Чамьювы.",
      de: "Mit Pinienwäldern, die bis an die Buchten reichen, ist Çamyuva einer der beliebtesten Urlaubsorte südlich von Kemer. Hotelgäste kommen oft zu Urlaubsbeginn für Maniküre, Pediküre oder Waxing und am Ende für Toner und Pflege, um sonnengebleichte Farbe auszugleichen. Unsere Stammgäste aus Çamyuva begrüßen wir jeden Sommer gern wieder.",
    },
    howTo: {
      tr: "Çamyuva'dan D400 karayolu ile kuzeye, Kiriş'i geçerek Kemer merkezine ulaşabilirsiniz; merkeze dolmuş seferleri de vardır.",
      en: "From Çamyuva, take the D400 north past Kiriş to Kemer Centre; minibuses (dolmuş) also run to the centre.",
      ru: "Из Чамьювы езжайте по D400 на север мимо Кириша до центра Кемера; ходят и долмуши.",
      de: "Von Çamyuva fahren Sie auf der D400 nach Norden an Kiriş vorbei ins Zentrum; auch Dolmuş-Minibusse fahren dorthin.",
    },
  },
  {
    slug: "goynuk",
    name: { tr: "Göynük", en: "Göynük", ru: "Гёйнюк", de: "Göynük" },
    fromTr: "Göynük'ten",
    popular: ["hair-care-repair", "styling-special", "brows-lashes"],
    note: {
      tr: "Kanyonu ve sahiliyle bilinen Göynük, Kemer merkezinin hemen kuzeyinde yer alıyor. Kanyon gezisi, deniz ve havuz sonrası saçını toparlamak isteyen misafirlerimiz için yoğun nem bakımı, saç botoksu ve kalıcı fön en çok tercih edilen uygulamalar. Tatil boyunca makyajla uğraşmak istemeyenler için kirpik lifting ve kaş laminasyonu da Göynük'ten gelen misafirlerimizin favorileri arasında.",
      en: "Known for its canyon and beach, Göynük lies just north of Kemer Centre. After canyon trips, sea and pool, guests often choose intensive moisture treatments, hair botox or a long-lasting blow-dry. For a fuss-free holiday look, lash lifts and brow lamination are also favourites with guests from Göynük.",
      ru: "Гёйнюк, известный каньоном и пляжем, находится чуть севернее центра Кемера. После прогулок по каньону, моря и бассейна гостьи чаще всего выбирают интенсивное увлажнение, ботокс для волос и долговременную укладку. Для отпуска без лишнего макияжа популярны лифтинг ресниц и ламинирование бровей.",
      de: "Göynük, bekannt für Canyon und Strand, liegt direkt nördlich des Zentrums von Kemer. Nach Canyon-Ausflügen, Meer und Pool wählen Gäste oft intensive Feuchtigkeitspflege, Haarbotox oder einen Dauerföhn. Für einen unkomplizierten Urlaubslook sind Wimpernlifting und Brow Lamination ebenfalls beliebt.",
    },
    howTo: {
      tr: "Göynük'ten D400 karayolu ile güneye kısa bir yolculukla Kemer merkezine ve Atatürk Caddesi'ne ulaşabilirsiniz.",
      en: "From Göynük it is a short trip south on the D400 to Kemer Centre and Atatürk Street.",
      ru: "Из Гёйнюка — короткая поездка на юг по D400 до центра Кемера и улицы Ататюрка.",
      de: "Von Göynük ist es eine kurze Fahrt auf der D400 nach Süden ins Zentrum und zur Atatürk-Straße.",
    },
  },
  {
    slug: "kiris",
    name: { tr: "Kiriş", en: "Kiriş", ru: "Кириш", de: "Kiriş" },
    fromTr: "Kiriş'ten",
    popular: ["makeup", "styling-special", "hands-feet"],
    note: {
      tr: "Kemer merkezi ile Çamyuva arasında, otelleriyle bilinen Kiriş, salonumuza en yakın tatil bölgelerinden biri. Otelde düzenlenen bir düğün, yıl dönümü kutlaması ya da gala yemeği öncesinde saç ve makyaj hazırlığı için Kiriş'ten gelen misafirlerimizi sıkça ağırlıyoruz. Etkinlik saatinizi bize bildirirseniz hazırlığınızı zamanında tamamlayacak şekilde randevu planlarız.",
      en: "Between Kemer Centre and Çamyuva, Kiriş is one of the hotel areas closest to our salon. We often welcome guests from Kiriş for hair and make-up before a hotel wedding, anniversary or gala dinner. Tell us your event time and we'll plan your appointment so you're ready on time.",
      ru: "Кириш, расположенный между центром Кемера и Чамьювой, — один из ближайших к салону курортных районов. Гостьи из Кириша часто приходят к нам за причёской и макияжем перед свадьбой в отеле, годовщиной или гала-ужином. Сообщите время мероприятия — и мы спланируем запись так, чтобы вы были готовы вовремя.",
      de: "Zwischen dem Zentrum von Kemer und Çamyuva gelegen, gehört Kiriş zu den Hotelgebieten, die unserem Salon am nächsten sind. Häufig stylen wir Gäste aus Kiriş vor einer Hotelhochzeit, einem Jubiläum oder Galadinner. Nennen Sie uns die Uhrzeit Ihres Events, und wir planen Ihren Termin so, dass Sie pünktlich fertig sind.",
    },
    howTo: {
      tr: "Kiriş'ten D400 karayolu ile kuzeye kısa bir yolculukla Kemer merkezindeki salonumuza ulaşabilirsiniz.",
      en: "From Kiriş, it is a short trip north on the D400 to our salon in Kemer Centre.",
      ru: "Из Кириша — короткая поездка на север по D400 до нашего салона в центре Кемера.",
      de: "Von Kiriş ist es eine kurze Fahrt auf der D400 nach Norden zu unserem Salon im Zentrum.",
    },
  },
  {
    slug: "kuzdere",
    name: { tr: "Kuzdere", en: "Kuzdere", ru: "Куздере", de: "Kuzdere" },
    fromTr: "Kuzdere'den",
    popular: ["hair-coloring", "hair-cut-design", "bridal-packages"],
    note: {
      tr: "Toros eteklerindeki yeşil vadisiyle sakin bir yaşam sunan Kuzdere'de yaşayan kadınlar, renk ve kesim için yıllardır merkezdeki salonumuzu tercih ediyor. Beyaz kapatma, dip boya ve doğal görünümlü balyaj, Kuzdere'den gelen misafirlerimizin en çok istediği uygulamalar. Köydeki nişan, kına ve düğünler için gelin ve aile hazırlığını da önceden planlayarak yapıyoruz.",
      en: "Women from Kuzdere, a quiet green valley at the foot of the Taurus Mountains, have long chosen our central salon for colour and cuts. Grey coverage, root touch-ups and natural-looking balayage are the most requested services. We also plan bride and family styling in advance for engagements, henna nights and weddings in the village.",
      ru: "Жительницы Куздере — тихой зелёной долины у подножия Таврских гор — давно выбирают наш салон в центре для окрашивания и стрижек. Чаще всего просят закрашивание седины, окрашивание корней и натуральный балаяж. Также заранее планируем образы для невесты и семьи на помолвки, вечера хны и свадьбы.",
      de: "Frauen aus Kuzdere, einem ruhigen grünen Tal am Fuß des Taurusgebirges, kommen seit Jahren für Farbe und Schnitt in unseren Salon im Zentrum. Am häufigsten gewünscht sind Grauabdeckung, Ansatzfarbe und natürlich wirkende Balayage. Auch Braut- und Familienstyling für Verlobungen, Henna-Abende und Hochzeiten im Dorf planen wir rechtzeitig.",
    },
    howTo: {
      tr: "Kuzdere'den vadi yolunu takip ederek Kemer merkezine inebilir, Atatürk Caddesi'ndeki salonumuza ulaşabilirsiniz.",
      en: "From Kuzdere, follow the valley road down to Kemer Centre and Atatürk Street.",
      ru: "Из Куздере спуститесь по дороге через долину в центр Кемера, на улицу Ататюрка.",
      de: "Von Kuzdere folgen Sie der Talstraße hinunter ins Zentrum von Kemer zur Atatürk-Straße.",
    },
  },
  {
    slug: "merkez",
    name: { tr: "Merkez", en: "Kemer Centre", ru: "Центр Кемера", de: "Kemer Zentrum" },
    fromTr: "Merkez'den",
    popular: ["hair-coloring", "hair-cut-design", "hair-care-repair"],
    note: {
      tr: "Jasmine Coiffeur, Merkez Mahallesi'nde, Atatürk Caddesi No:29/1'dedir. Marina, sahil ve çarşıya yürüme mesafesindeki salonumuzda 20 yılı aşkın süredir Kemer merkezinde yaşayan ve tatil yapan kadınlara hizmet veriyoruz. Merkezde konaklıyorsanız gün içinde bir yürüyüşle uğrayabilir, alışveriş ya da sahil öncesi bakımınızı yaptırabilirsiniz.",
      en: "Jasmine Coiffeur is located in the Merkez (Centre) neighbourhood at Atatürk Street No. 29/1. Within walking distance of the marina, beach and bazaar, our salon has served women living and holidaying in central Kemer for over 20 years. If you are staying in the centre, simply walk over during the day.",
      ru: "Jasmine Coiffeur находится в районе Меркез (центр), на улице Ататюрка, 29/1. Салон в пешей доступности от марины, пляжа и рынка более 20 лет принимает жительниц и гостей центра Кемера. Если вы живёте в центре, просто зайдите к нам во время прогулки.",
      de: "Jasmine Coiffeur befindet sich im Ortsteil Merkez (Zentrum), Atatürk-Straße Nr. 29/1. Fußläufig zu Marina, Strand und Basar betreut unser Salon seit über 20 Jahren Frauen, die im Zentrum von Kemer leben oder Urlaub machen. Wenn Sie im Zentrum wohnen, kommen Sie einfach zu Fuß vorbei.",
    },
    howTo: {
      tr: "Salonumuz Atatürk Caddesi üzerindedir; merkezdeki pek çok noktadan yürüyerek ulaşabilirsiniz.",
      en: "Our salon is on Atatürk Street, within walking distance of most of the centre.",
      ru: "Салон находится на улице Ататюрка — до него можно дойти пешком из большей части центра.",
      de: "Unser Salon liegt in der Atatürk-Straße und ist von den meisten Orten im Zentrum zu Fuß erreichbar.",
    },
  },
  {
    slug: "ovacik",
    name: { tr: "Ovacık", en: "Ovacık", ru: "Оваджик", de: "Ovacık" },
    fromTr: "Ovacık'tan",
    popular: ["hair-care-repair", "hair-coloring", "skin-care"],
    note: {
      tr: "Doğayla iç içe ve şehrin kalabalığından uzak Ovacık'ta yaşayan misafirlerimiz, merkeze indikleri günü çoğu zaman kendilerine ayırıyor. Uzun süre etkisini koruyan keratin ve saç botoksu kürleri ile seyrek aralıklarla tazelenebilen balyaj ve ombre teknikleri, bu bölgeden gelenlerin en çok tercih ettiği uygulamalar. Aynı gün cilt bakımını da ekleyerek ziyaretinizi tam bir bakım gününe dönüştürebilirsiniz.",
      en: "Guests from Ovacık, close to nature and far from the bustle, often make their trip to the centre a day for themselves. Longer-lasting keratin and hair botox treatments, and balayage or ombré that need refreshing only occasionally, are popular choices. Add a facial on the same day to turn your visit into a full beauty day.",
      ru: "Гостьи из Оваджика, живущие среди природы вдали от суеты, часто посвящают поездку в центр себе. Популярны стойкие кератин и ботокс для волос, а также балаяж и омбре, которые нужно обновлять нечасто. Добавьте в тот же день уход за лицом — и визит станет полноценным днём красоты.",
      de: "Gäste aus Ovacık, naturnah und fern vom Trubel, machen ihren Ausflug ins Zentrum oft zu einem Tag nur für sich. Beliebt sind lang anhaltende Keratin- und Haarbotox-Behandlungen sowie Balayage oder Ombré, die nur gelegentlich aufgefrischt werden müssen. Ergänzen Sie am selben Tag eine Gesichtspflege für einen echten Beauty-Tag.",
    },
    howTo: {
      tr: "Ovacık'tan Kemer merkezine giden yolu takip ederek salonumuza ulaşabilirsiniz; yola çıkmadan WhatsApp'tan randevu saatinizi teyit etmenizi öneririz.",
      en: "From Ovacık, follow the road into Kemer Centre; we recommend confirming your time on WhatsApp before you set off.",
      ru: "Из Оваджика следуйте по дороге в центр Кемера; перед выездом рекомендуем подтвердить время в WhatsApp.",
      de: "Von Ovacık folgen Sie der Straße ins Zentrum von Kemer; bestätigen Sie Ihren Termin am besten vorher per WhatsApp.",
    },
  },
  {
    slug: "tekirova",
    name: { tr: "Tekirova", en: "Tekirova", ru: "Текирова", de: "Tekirova" },
    fromTr: "Tekirova'dan",
    popular: ["bridal-packages", "makeup", "hair-coloring"],
    note: {
      tr: "Phaselis antik kentine komşu Tekirova, büyük otelleri ve uzun plajlarıyla Kemer'in güneyindeki önemli tatil merkezlerinden biri. Tekirova'da evlenmeye karar veren çiftler ve otel düğünlerine katılan misafirler için gelin saçı, gelin makyajı ve aile hazırlığı en çok sorulan hizmetlerimiz. Tarihinizi erken paylaşırsanız deneme seansını da tatil programınıza uygun şekilde planlarız.",
      en: "Next to the ancient city of Phaselis, Tekirova is one of the main resort areas in southern Kemer, with large hotels and long beaches. For couples marrying in Tekirova and guests attending hotel weddings, bridal hair, bridal make-up and family styling are our most requested services. Share your date early and we'll fit a trial session into your holiday plans.",
      ru: "Текирова рядом с античным городом Фаселис — один из главных курортов юга Кемера с большими отелями и длинными пляжами. Для пар, которые женятся в Текирове, и гостей свадеб в отелях чаще всего спрашивают свадебную причёску, свадебный макияж и образы для семьи. Сообщите дату заранее — и мы впишем пробный образ в ваш отпуск.",
      de: "Neben der antiken Stadt Phaselis gelegen, ist Tekirova mit großen Hotels und langen Stränden einer der wichtigsten Urlaubsorte im Süden von Kemer. Für Paare, die in Tekirova heiraten, und Gäste von Hotelhochzeiten sind Brautfrisur, Braut-Make-up und Familienstyling am meisten gefragt. Nennen Sie uns Ihr Datum früh, dann planen wir den Probetermin passend zu Ihrem Urlaub.",
    },
    howTo: {
      tr: "Tekirova'dan D400 karayolu ile kuzeye, Çamyuva ve Kiriş üzerinden Kemer merkezine ulaşabilirsiniz.",
      en: "From Tekirova, take the D400 north via Çamyuva and Kiriş to Kemer Centre.",
      ru: "Из Текировы поезжайте по D400 на север через Чамьюву и Кириш до центра Кемера.",
      de: "Von Tekirova fahren Sie auf der D400 über Çamyuva und Kiriş nach Norden ins Zentrum von Kemer.",
    },
  },
  {
    slug: "ulupinar",
    name: { tr: "Ulupınar", en: "Ulupınar", ru: "Улупынар", de: "Ulupınar" },
    fromTr: "Ulupınar'dan",
    popular: ["hair-cut-design", "hair-care-repair", "hands-feet"],
    note: {
      tr: "Olimpos'a yakın, serin su kaynakları ve doğal güzelliğiyle bilinen Ulupınar, Kemer'in merkeze uzak mahallelerinden biri. Bu nedenle Ulupınar'dan gelen misafirlerimiz için ziyaretlerini önceden planlıyor, kesim, bakım ve manikür gibi işlemleri tek randevuda bir araya getiriyoruz. Gelmeden önce WhatsApp'tan bilgi verirseniz beklemeden hizmet almanız için hazırlık yapabiliriz.",
      en: "Near Olympos and known for its cool springs and natural beauty, Ulupınar is one of Kemer's neighbourhoods furthest from the centre. That's why we plan visits from Ulupınar in advance, combining services such as a cut, hair care and a manicure in a single appointment. Message us on WhatsApp before you come and we'll be ready for you.",
      ru: "Улупынар рядом с Олимпосом, известный прохладными источниками и природой, — один из самых удалённых от центра районов Кемера. Поэтому визиты гостий из Улупынара мы планируем заранее и объединяем стрижку, уход и маникюр в одну запись. Напишите нам в WhatsApp перед выездом — и мы подготовимся к вашему приходу.",
      de: "Nahe Olympos und bekannt für kühle Quellen und Natur, gehört Ulupınar zu den vom Zentrum am weitesten entfernten Ortsteilen von Kemer. Besuche aus Ulupınar planen wir daher im Voraus und kombinieren Schnitt, Haarpflege und Maniküre in einem Termin. Schreiben Sie uns vorher per WhatsApp, dann sind wir für Sie bereit.",
    },
    howTo: {
      tr: "Ulupınar'dan D400 karayoluna çıkıp kuzeye, Tekirova ve Çamyuva yönünden Kemer merkezine ulaşabilirsiniz.",
      en: "From Ulupınar, join the D400 and head north via Tekirova and Çamyuva to Kemer Centre.",
      ru: "Из Улупынара выезжайте на D400 и двигайтесь на север через Текирову и Чамьюву до центра Кемера.",
      de: "Von Ulupınar fahren Sie auf die D400 und über Tekirova und Çamyuva nach Norden ins Zentrum von Kemer.",
    },
  },
  {
    slug: "yeni-mahalle",
    name: { tr: "Yeni Mahalle", en: "Yeni Mahalle", ru: "Ени Махалле", de: "Yeni Mahalle" },
    fromTr: "Yeni Mahalle'den",
    popular: ["hair-coloring", "brows-lashes", "hands-feet"],
    note: {
      tr: "Kemer merkezine komşu Yeni Mahalle'de yaşayan kadınlar için salonumuz, günlük hayatın bir parçası. Düzenli kaş bakımı, kalıcı oje yenileme ve dip boya gibi rutin uygulamaları kısa ziyaretlerle halletmek isteyen komşularımızı ağırlamaktan memnuniyet duyuyoruz. Aynı zamanda özel günlerinizde fön, topuz ve makyaj için de yakınınızdayız.",
      en: "For women living in Yeni Mahalle, next to Kemer Centre, our salon is part of everyday life. We're happy to welcome neighbours who want to fit routine services like brow care, gel polish refills and root colour into short visits — and we're close by for blow-dries, updos and make-up on special days too.",
      ru: "Для жительниц района Ени Махалле, соседствующего с центром Кемера, наш салон — часть повседневной жизни. Мы рады соседкам, которые хотят быстро сделать коррекцию бровей, обновить гель-лак или окрасить корни, и всегда рядом для укладок, причёсок и макияжа к праздникам.",
      de: "Für Frauen aus Yeni Mahalle, direkt neben dem Zentrum von Kemer, gehört unser Salon zum Alltag. Wir freuen uns über Nachbarinnen, die Routineleistungen wie Brauenpflege, Shellac-Erneuerung oder Ansatzfarbe in kurzen Besuchen erledigen möchten – und sind auch für Föhnfrisuren, Hochsteckfrisuren und Make-up an besonderen Tagen ganz in der Nähe.",
    },
    howTo: {
      tr: "Yeni Mahalle'den merkeze kısa bir yürüyüş ya da sürüşle Atatürk Caddesi'ndeki salonumuza ulaşabilirsiniz.",
      en: "From Yeni Mahalle, a short walk or drive brings you to our salon on Atatürk Street.",
      ru: "Из Ени Махалле до нашего салона на улице Ататюрка — короткая прогулка или поездка.",
      de: "Von Yeni Mahalle erreichen Sie unseren Salon in der Atatürk-Straße mit einem kurzen Spaziergang oder einer kurzen Fahrt.",
    },
  },
];

export function getNeighborhood(slug: string) {
  return neighborhoods.find((n) => n.slug === slug);
}
