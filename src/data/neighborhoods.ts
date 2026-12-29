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
      tr: "Arslanbucak, Kemer merkezine en yakın yerleşim alanlarından biri. Dip boya, renk tazeleme ve düzenli bakım gibi sık tekrarlanan uygulamalar için Atatürk Caddesi'ndeki salonumuz kısa bir yol mesafesinde. Gün içinde uygun olduğunuz saati WhatsApp'tan yazmanız yeterli.",
      en: "Arslanbucak is one of the residential areas closest to Kemer Centre. For regular appointments such as root touch-ups, colour refreshes and hair care, our salon on Atatürk Street is only a short trip away. Just send us a WhatsApp message with a time that suits you.",
      ru: "Арсланбуджак — один из ближайших к центру Кемера жилых районов. Для регулярных процедур — окрашивания корней, обновления цвета и ухода — наш салон на улице Ататюрка совсем рядом. Напишите нам в WhatsApp удобное для вас время.",
      de: "Arslanbucak gehört zu den Wohngebieten, die dem Zentrum von Kemer am nächsten liegen. Für regelmäßige Termine wie Ansatzfarbe, Farbauffrischung oder Haarpflege ist unser Salon in der Atatürk-Straße nur eine kurze Fahrt entfernt. Schreiben Sie uns einfach per WhatsApp, wann es Ihnen passt.",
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
      tr: "Beldibi, Kemer'in kuzeyinde dağ ile denizin buluştuğu, otelleri ve uzun sahil şeridiyle bilinen bir bölge. Tatil sırasında bir davet, akşam yemeği ya da fotoğraf çekimi için fön, maşa veya makyaj planlıyorsanız merkezdeki salonumuzda randevu alabilirsiniz. Deniz ve güneşten sonra saçınız için keratin veya nem bakımı da seçenekler arasında.",
      en: "In the north of Kemer, where the mountains meet the sea, Beldibi is known for its hotels and long coastline. If you are planning a blow-dry, curls or make-up for a dinner, event or photo shoot during your stay, you can book at our salon in the centre. After days of sun and sea, keratin or moisture treatments are also an option.",
      ru: "Бельдиби на севере Кемера, где горы встречаются с морем, известен отелями и длинной береговой линией. Если во время отдыха вы планируете укладку, локоны или макияж к ужину, мероприятию или фотосессии, запишитесь в наш салон в центре. После солнца и моря можно выбрать кератин или увлажняющий уход.",
      de: "Im Norden von Kemer, wo Berge und Meer aufeinandertreffen, ist Beldibi für seine Hotels und die lange Küste bekannt. Planen Sie im Urlaub Föhnfrisur, Locken oder Make-up für ein Abendessen, eine Feier oder ein Fotoshooting, buchen Sie einfach in unserem Salon im Zentrum. Nach Sonne und Meer bieten sich auch Keratin- oder Feuchtigkeitspflege an.",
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
      tr: "Beycik, Tahtalı Dağı'nın eteklerinde, serin havası ve doğasıyla bilinen bir köy. Merkeze uzak olduğu için kesim ve boya ya da saç bakımı ile cilt bakımı gibi birden fazla işlemi aynı randevuda planlayabiliriz. Randevu talebinizde yaptırmak istediğiniz tüm işlemleri yazarsanız süreyi buna göre ayırırız.",
      en: "Beycik, on the slopes of Mount Tahtalı, is known for its cool air and natural surroundings. As it is some distance from the centre, we can combine several services in one appointment, such as a cut and colour or hair and skin care. List everything you would like in your request and we will reserve enough time.",
      ru: "Бейджик у подножия горы Тахталы известен прохладным воздухом и природой. Поскольку до центра неблизко, несколько процедур можно объединить в один визит — например, стрижку и окрашивание или уход за волосами и кожей. Перечислите в заявке всё, что хотите сделать, и мы выделим нужное время.",
      de: "Beycik am Fuß des Tahtalı-Bergs ist für seine kühle Luft und die Natur bekannt. Da der Weg ins Zentrum etwas länger ist, können wir mehrere Leistungen in einem Termin verbinden, etwa Schnitt und Farbe oder Haar- und Hautpflege. Nennen Sie in Ihrer Anfrage alles Gewünschte, dann planen wir genug Zeit ein.",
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
      tr: "Çamyuva, çam ormanlarının denize indiği koylarıyla Kemer'in güneyindeki tatil bölgelerinden biri. Tatilin başında manikür, pedikür ya da ağda; sonunda ise güneşle açılan saç rengi için toner ve bakım uygulamalarını salonumuzda planlayabilirsiniz.",
      en: "With pine forests reaching down to its bays, Çamyuva is one of the holiday areas south of Kemer. You can plan a manicure, pedicure or waxing at the start of your stay, and toner and care for sun-lightened colour towards the end.",
      ru: "Чамьюва с сосновыми лесами, спускающимися к бухтам, — один из курортов к югу от Кемера. В начале отдыха можно запланировать маникюр, педикюр или депиляцию, а в конце — тонирование и уход для выгоревших на солнце волос.",
      de: "Mit Pinienwäldern, die bis an die Buchten reichen, ist Çamyuva einer der Urlaubsorte südlich von Kemer. Zu Urlaubsbeginn bieten sich Maniküre, Pediküre oder Waxing an, gegen Ende Toner und Pflege für sonnengebleichte Farbe.",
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
      tr: "Kanyonu ve sahiliyle bilinen Göynük, Kemer merkezinin hemen kuzeyinde yer alıyor. Kanyon gezisi, deniz ve havuzdan sonra saçınız için yoğun nem bakımı, saç botoksu veya kalıcı fön düşünebilirsiniz. Tatilde makyajla uğraşmak istemiyorsanız kirpik lifting ve kaş laminasyonu da seçenekler arasında.",
      en: "Known for its canyon and beach, Göynük lies just north of Kemer Centre. After canyon trips, the sea and the pool, you might consider an intensive moisture treatment, hair botox or a long-lasting blow-dry. If you would rather skip make-up on holiday, lash lift and brow lamination are also available.",
      ru: "Гёйнюк, известный каньоном и пляжем, находится сразу к северу от центра Кемера. После каньона, моря и бассейна волосам подойдут интенсивное увлажнение, ботокс для волос или долговременная укладка. Если в отпуске не хочется тратить время на макияж, есть ламинирование ресниц и бровей.",
      de: "Göynük, bekannt für Canyon und Strand, liegt direkt nördlich des Zentrums von Kemer. Nach Canyon-Tour, Meer und Pool bieten sich eine intensive Feuchtigkeitspflege, Haarbotox oder ein langanhaltender Blow-Dry an. Wer im Urlaub auf Make-up verzichten möchte, kann Wimpernlifting und Brow Lamination wählen.",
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
      tr: "Kemer merkezi ile Çamyuva arasında yer alan Kiriş, otelleriyle bilinen ve salonumuza yakın bir tatil bölgesi. Otelde bir düğün, yıl dönümü ya da gala yemeği öncesinde saç ve makyaj hazırlığı için randevu alabilirsiniz. Etkinlik saatinizi bildirirseniz hazırlığın zamanında tamamlanacağı şekilde planlarız.",
      en: "Between Kemer Centre and Çamyuva, Kiriş is a hotel area close to our salon. You can book hair and make-up before a hotel wedding, anniversary or gala dinner. Let us know the time of your event and we will plan your appointment so you are ready on time.",
      ru: "Кириш между центром Кемера и Чамьювой — курортный район с отелями недалеко от нашего салона. Перед свадьбой в отеле, годовщиной или гала-ужином можно записаться на причёску и макияж. Сообщите время мероприятия, и мы спланируем запись так, чтобы вы были готовы вовремя.",
      de: "Kiriş liegt zwischen dem Zentrum von Kemer und Çamyuva und ist ein Hotelgebiet in der Nähe unseres Salons. Vor einer Hotelhochzeit, einem Jubiläum oder einem Galadinner können Sie Haare und Make-up bei uns buchen. Nennen Sie uns die Uhrzeit Ihrer Veranstaltung, dann planen wir den Termin so, dass Sie pünktlich fertig sind.",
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
      tr: "Kuzdere, Toros eteklerindeki yeşil vadisiyle sakin bir köy. Beyaz kapatma, dip boya veya doğal görünümlü balyaj için merkezdeki salonumuzda randevu alabilirsiniz. Nişan, kına ve düğünler için gelin ve aile hazırlığını önceden birlikte planlıyoruz.",
      en: "Kuzdere is a quiet village in a green valley at the foot of the Taurus Mountains. You can book grey coverage, root colour or a natural-looking balayage at our salon in the centre. For engagements, henna nights and weddings, we plan bridal and family styling together in advance.",
      ru: "Куздере — тихая деревня в зелёной долине у подножия Таврских гор. В нашем салоне в центре можно записаться на закрашивание седины, окрашивание корней или естественный балаяж. Подготовку невесты и семьи к помолвке, хне и свадьбе мы планируем заранее вместе с вами.",
      de: "Kuzdere ist ein ruhiges Dorf in einem grünen Tal am Fuß des Taurusgebirges. In unserem Salon im Zentrum können Sie Grauabdeckung, Ansatzfarbe oder eine natürlich wirkende Balayage buchen. Für Verlobung, Henna-Abend und Hochzeit planen wir Braut- und Familienstyling gemeinsam im Voraus.",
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
      tr: "Jasmine Coiffeur, Merkez Mahallesi'nde, Atatürk Caddesi No:29/1'dedir. Marina, sahil ve çarşı salonumuza yürüme mesafesinde. Merkezde konaklıyorsanız gün içinde yürüyerek uğrayabilir, alışveriş ya da sahil öncesinde randevunuzu planlayabilirsiniz.",
      en: "Jasmine Coiffeur is in Merkez, at Atatürk Cd. No:29/1. The marina, beach and bazaar are within walking distance of the salon. If you are staying in the centre, you can walk over during the day and plan your appointment around shopping or the beach.",
      ru: "Jasmine Coiffeur находится в районе Меркез, Atatürk Cd. No:29/1. Марина, пляж и рынок — в пешей доступности от салона. Если вы живёте в центре, можно зайти пешком и спланировать визит до прогулки по магазинам или пляжа.",
      de: "Jasmine Coiffeur befindet sich in Merkez, Atatürk Cd. No:29/1. Marina, Strand und Basar sind zu Fuß erreichbar. Wenn Sie im Zentrum wohnen, kommen Sie tagsüber einfach zu Fuß vorbei und planen Ihren Termin rund um Einkauf oder Strand.",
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
      tr: "Ovacık, doğayla iç içe ve şehrin kalabalığından uzak bir yerleşim. Merkeze inmeyi seyrek planlıyorsanız etkisi uzun süren keratin ve saç botoksu kürleri ya da seyrek tazelenen balyaj ve ombre teknikleri size uygun olabilir. Aynı güne cilt bakımı da ekleyebilirsiniz.",
      en: "Ovacık is a village surrounded by nature, away from the bustle of town. If you come to the centre only occasionally, long-lasting keratin and hair botox treatments, or balayage and ombré that need refreshing less often, may suit you. You can add a facial on the same day.",
      ru: "Оваджик — посёлок среди природы, вдали от городской суеты. Если вы редко бываете в центре, вам могут подойти долговременные кератин и ботокс для волос или балаяж и омбре, которые реже требуют обновления. В тот же день можно добавить уход за лицом.",
      de: "Ovacık liegt mitten in der Natur, abseits des Trubels. Wenn Sie nur selten ins Zentrum kommen, passen vielleicht langanhaltende Keratin- und Haarbotox-Behandlungen oder Balayage und Ombré, die seltener aufgefrischt werden müssen. Eine Gesichtsbehandlung lässt sich am selben Tag ergänzen.",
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
      tr: "Phaselis antik kentine komşu Tekirova, büyük otelleri ve uzun plajlarıyla Kemer'in güneyindeki tatil merkezlerinden biri. Tekirova'da bir düğüne hazırlanıyorsanız gelin saçı, gelin makyajı ve aile hazırlığını salonumuzda planlayabilirsiniz. Tarihinizi erken paylaşırsanız deneme seansını tatil programınıza göre ayarlarız.",
      en: "Next to the ancient city of Phaselis, Tekirova is one of the holiday resorts south of Kemer, known for its large hotels and long beaches. If you are preparing for a wedding in Tekirova, you can plan bridal hair, bridal make-up and family styling with us. Share your date early and we will fit a trial session into your holiday schedule.",
      ru: "Текирова рядом с античным Фаселисом — один из курортов к югу от Кемера с крупными отелями и длинными пляжами. Если вы готовитесь к свадьбе в Текирове, у нас можно запланировать свадебную причёску, макияж и подготовку семьи. Сообщите дату заранее — мы впишем пробную сессию в ваш отпуск.",
      de: "Tekirova neben der antiken Stadt Phaselis ist einer der Urlaubsorte südlich von Kemer, bekannt für große Hotels und lange Strände. Bereiten Sie sich auf eine Hochzeit in Tekirova vor, planen Sie Brautfrisur, Braut-Make-up und Familienstyling bei uns. Teilen Sie Ihr Datum früh mit, dann passen wir den Probetermin in Ihren Urlaub ein.",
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
      tr: "Olimpos'a yakın, serin su kaynakları ve doğasıyla bilinen Ulupınar, merkeze uzak mahallelerden biri. Yolculuğunuzu değerli kılmak için kesim, bakım ve manikür gibi işlemleri tek randevuda bir araya getirebiliriz. Gelmeden önce WhatsApp'tan yazarsanız hazırlığı önceden yaparız.",
      en: "Near Olympos and known for its cool springs and nature, Ulupınar is one of the areas furthest from the centre. To make the trip worthwhile, we can combine a cut, care and manicure in one appointment. Message us on WhatsApp before you set off and we will prepare in advance.",
      ru: "Улупынар недалеко от Олимпоса известен прохладными источниками и природой и находится далеко от центра. Чтобы поездка того стоила, стрижку, уход и маникюр можно объединить в одну запись. Напишите нам в WhatsApp перед выездом, и мы всё подготовим заранее.",
      de: "Ulupınar nahe Olympos ist für kühle Quellen und Natur bekannt und liegt weit vom Zentrum entfernt. Damit sich der Weg lohnt, verbinden wir Schnitt, Pflege und Maniküre gern in einem Termin. Schreiben Sie uns vor der Abfahrt per WhatsApp, dann bereiten wir alles vor.",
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
      tr: "Yeni Mahalle, Kemer merkezine komşu bir mahalle. Düzenli kaş bakımı, kalıcı oje yenileme ve dip boya gibi rutin uygulamaları kısa ziyaretlerle planlayabilirsiniz. Özel günleriniz için fön, topuz ve makyajda da yakınınızdayız.",
      en: "Yeni Mahalle borders Kemer Centre. Routine treatments such as brow shaping, gel polish refills and root colour can be planned as short visits. For special occasions, we are also close by for blow-dries, updos and make-up.",
      ru: "Ени Махалле граничит с центром Кемера. Регулярные процедуры — коррекцию бровей, обновление гель-лака и окрашивание корней — можно планировать как короткие визиты. К особым случаям мы рядом и для укладки, пучка и макияжа.",
      de: "Yeni Mahalle grenzt an das Zentrum von Kemer. Routinebehandlungen wie Augenbrauenpflege, Shellac-Auffüllen oder Ansatzfarbe lassen sich als kurze Besuche planen. Für besondere Anlässe sind wir auch für Föhnfrisur, Hochsteckfrisur und Make-up in Ihrer Nähe.",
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
