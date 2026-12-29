import type { L10n, Locale } from "@/i18n/config";

/** Öne çıkan hizmetler için ayrı SEO sayfaları: /[lang]/services/[kategori]/[odak]/
 *  Metinler özgündür; sağlık veya kesin sonuç vaadi içermez. */
export type FocusService = {
  slug: string;
  category: string;
  icon: string;
  items: string[]; // services.json içindeki ilgili uygulama kimlikleri
  related: string[]; // diğer odak sayfaları
  title: L10n;
  desc: L10n;
  h1: L10n;
  alt: L10n;
  body: Record<Locale, string[]>;
};

export const focusServices: FocusService[] = [
  {
    slug: "balayage",
    category: "hair-coloring",
    icon: "palette",
    items: ["hair-coloring--balyaj", "hair-coloring--airtouch", "hair-coloring--toner-uygulamasi"],
    related: ["ombre", "highlights", "keratin"],
    title: { tr: "Kemer Balyaj | Doğal Geçişli Saç Renklendirme – Jasmine Coiffeur", en: "Balayage in Kemer | Natural Colour Blends – Jasmine Coiffeur", ru: "Балаяж в Кемере | Естественные переходы цвета – Jasmine Coiffeur", de: "Balayage in Kemer | Natürliche Farbverläufe – Jasmine Coiffeur" },
    desc: { tr: "Kemer'de saç dokusunu gözeten balyaj: güneşte açılmış gibi doğal ışıltı, yumuşak dip geçişi ve kişiye özel ton seçimi. Kemer Merkez, WhatsApp ile randevu.", en: "Balayage in Kemer with care for your hair's texture: a natural sun-kissed glow, soft root blend and a tone chosen for you. Central Kemer, book via WhatsApp.", ru: "Балаяж в Кемере с бережным отношением к волосам: естественный эффект выгоревших прядей, мягкий переход от корней и индивидуальный оттенок.", de: "Balayage in Kemer, schonend für die Haarstruktur: natürlicher Sonnenglanz, weicher Ansatzübergang und ein individuell gewählter Ton." },
    h1: { tr: "Kemer'de Balyaj", en: "Balayage in Kemer", ru: "Балаяж в Кемере", de: "Balayage in Kemer" },
    alt: { tr: "Kemer'de doğal geçişli balyaj uygulaması", en: "Natural balayage in Kemer", ru: "Натуральный балаяж в Кемере", de: "Natürliche Balayage in Kemer" },
    body: {
      tr: [
        "Balyaj, rengin saça elle ve serbest hareketlerle işlendiği, dipten uca yumuşak geçişler oluşturan bir açma tekniğidir. Sonuç, saç güneşte kendiliğinden açılmış gibi doğal bir ışıltıdır. Dip boyası gibi sık yenileme gerektirmediği için Kemer'de yaşayan misafirlerimiz kadar, yılda bir iki kez gelen yabancı müdavimlerimiz de balyajı tercih ediyor.",
        "Jasmine Coiffeur'da balyaja başlamadan önce saçınızın daha önce boyanıp boyanmadığına, doğal tonuna ve cilt alt tonunuza bakıyoruz. Bal, karamel, bej ya da küllü tonlar arasından size yakışanı birlikte seçiyor; gerekirse işlemi saçınızı yormamak için birden fazla seansa bölüyoruz. Açma sonrası toner ve bakım adımlarıyla rengi dengeliyoruz.",
        "Salonumuzun en bilinen uygulamalarından biri, saç dokusunu yıpratmamaya özen gösterdiğimiz balyajdır. Kemer'in güneşi rengi zamanla açabileceği için evde mor şampuan ve ısı koruyucu kullanımı gibi önerileri de randevu sonunda sizinle paylaşıyoruz.",
      ],
      en: [
        "Balayage is a lightening technique where colour is hand-painted onto the hair in free strokes, creating soft transitions from root to tip. The result looks like hair naturally lightened by the sun. Because it doesn't need refreshing as often as root colour, it is popular both with local guests and with international regulars who visit Kemer once or twice a year.",
        "Before starting a balayage at Jasmine Coiffeur we look at your colour history, natural shade and skin undertone. We choose together between honey, caramel, beige or ash tones and, if needed, split the process into more than one session to protect your hair. Toner and care steps then balance the final colour.",
        "Balayage that respects the hair's texture is one of the services our salon is best known for. As Kemer's sun can lighten colour over time, we also share home-care tips such as using a purple shampoo and heat protection.",
      ],
      ru: [
        "Балаяж — техника осветления, при которой цвет наносится вручную свободными мазками, создавая мягкий переход от корней к кончикам. Результат выглядит так, будто волосы естественно выгорели на солнце. Обновлять его нужно реже, чем окрашивание корней, поэтому балаяж любят и местные гостьи, и иностранные клиентки, приезжающие в Кемер раз-два в год.",
        "Перед балаяжем в Jasmine Coiffeur мы оцениваем историю окрашиваний, натуральный оттенок и подтон кожи. Вместе выбираем медовые, карамельные, бежевые или пепельные тона и при необходимости делим процедуру на несколько сеансов, чтобы бережно отнестись к волосам. Тонирование и уход выравнивают итоговый цвет.",
        "Балаяж, бережный к структуре волос, — одна из самых известных услуг нашего салона. Поскольку солнце Кемера может осветлять цвет, мы подскажем домашний уход: фиолетовый шампунь, термозащиту и другое.",
      ],
      de: [
        "Balayage ist eine Aufhelltechnik, bei der die Farbe von Hand in freien Strichen aufgetragen wird – mit weichen Übergängen vom Ansatz bis in die Spitzen. Das Ergebnis wirkt, als hätte die Sonne das Haar natürlich aufgehellt. Da es seltener aufgefrischt werden muss als eine Ansatzfarbe, ist es bei Gästen aus Kemer ebenso beliebt wie bei internationalen Stammgästen, die ein- bis zweimal im Jahr kommen.",
        "Vor einer Balayage bei Jasmine Coiffeur betrachten wir Farbhistorie, Naturton und Hautunterton. Gemeinsam wählen wir zwischen Honig-, Karamell-, Beige- oder Aschtönen und teilen die Behandlung bei Bedarf auf mehrere Sitzungen auf, um das Haar zu schonen. Toner und Pflege gleichen die Farbe anschließend aus.",
        "Balayage, die die Haarstruktur respektiert, gehört zu den bekanntesten Leistungen unseres Salons. Da die Sonne in Kemer die Farbe mit der Zeit aufhellen kann, geben wir Ihnen auch Pflegetipps wie Silbershampoo und Hitzeschutz mit.",
      ],
    },
  },
  {
    slug: "ombre",
    category: "hair-coloring",
    icon: "palette",
    items: ["hair-coloring--ombre", "hair-coloring--sombre", "hair-coloring--shadow-root"],
    related: ["balayage", "highlights", "hair-botox"],
    title: { tr: "Kemer Ombre ve Sombre | Jasmine Coiffeur", en: "Ombré & Sombré in Kemer | Jasmine Coiffeur", ru: "Омбре и сомбре в Кемере | Jasmine Coiffeur", de: "Ombré & Sombré Haarfärben in Kemer | Jasmine Coiffeur" },
    desc: { tr: "Kemer'de ombre ve sombre: koyu diplerden açık uçlara belirgin ya da yumuşak renk geçişi. Saç uzunluğunuza ve tonunuza uygun renk planı.", en: "Ombré and sombré in Kemer: a bold or soft colour fade from darker roots to lighter ends, planned for your length and tone.", ru: "Омбре и сомбре в Кемере: яркий или мягкий переход от тёмных корней к светлым кончикам с учётом длины и оттенка.", de: "Ombré und Sombré in Kemer: kräftiger oder weicher Farbverlauf vom dunkleren Ansatz zu helleren Spitzen, passend zu Länge und Ton." },
    h1: { tr: "Kemer'de Ombre ve Sombre", en: "Ombré & Sombré in Kemer", ru: "Омбре и сомбре в Кемере", de: "Ombré & Sombré in Kemer" },
    alt: { tr: "Kemer'de ombre saç renklendirme", en: "Ombré hair colour in Kemer", ru: "Омбре в Кемере", de: "Ombré-Haarfarbe in Kemer" },
    body: {
      tr: [
        "Ombre, saçın doğal ya da koyu dip renginden uçlara doğru açılan, yatay bir renk geçişidir. Sombre ise aynı fikrin daha yumuşak, daha az kontrastlı versiyonudur. İkisi de dipleri doğal bıraktığı için uzayan saçlarda belirgin bir çizgi oluşturmaz; bu yüzden düzenli dip boyası yaptırmak istemeyenler için pratik bir seçenektir.",
        "Kemer'deki salonumuzda geçişin nereden başlayacağını saç uzunluğunuza ve yüz hattınıza göre belirliyoruz. Uzun saçlarda daha geniş, omuz hizasındaki saçlarda daha kısa bir geçiş alanı tercih ediyoruz. Daha önce boyanmış saçlarda önce rengi eşitleyip ardından açma yapıyoruz.",
        "Ombre ile balyaj arasında karar veremiyorsanız randevuda örnek fotoğraflar üzerinden birlikte değerlendirebiliriz. Uçlardaki açık tonun sarıya dönmemesi için toner ve bakım önerilerimizi de paylaşıyoruz.",
      ],
      en: [
        "Ombré is a horizontal colour fade from the natural or darker root shade to lighter ends. Sombré is the softer, lower-contrast version of the same idea. Because both leave the roots natural, there is no harsh line as hair grows — a practical choice if you don't want regular root colouring.",
        "At our Kemer salon we decide where the fade begins according to your hair length and face shape: a wider transition for long hair, a shorter one for shoulder-length hair. On previously coloured hair we first even out the colour, then lighten.",
        "If you can't decide between ombré and balayage, we can look at reference photos together during your appointment. We also share toner and care tips to keep the lighter ends from turning brassy.",
      ],
      ru: [
        "Омбре — горизонтальный переход от натурального или более тёмного цвета у корней к светлым кончикам. Сомбре — более мягкая версия с меньшим контрастом. Корни остаются натуральными, поэтому при отрастании нет резкой границы — удобно, если не хочется регулярно окрашивать корни.",
        "В нашем салоне в Кемере мы определяем, где начнётся переход, по длине волос и форме лица: на длинных волосах — шире, на волосах до плеч — короче. Если волосы уже окрашены, сначала выравниваем цвет, затем осветляем.",
        "Если вы выбираете между омбре и балаяжем, обсудим это на примерах фото во время визита. Подскажем также тонирование и уход, чтобы светлые кончики не желтели.",
      ],
      de: [
        "Ombré ist ein horizontaler Farbverlauf vom natürlichen oder dunkleren Ansatz zu helleren Spitzen. Sombré ist die sanftere Variante mit weniger Kontrast. Da der Ansatz natürlich bleibt, entsteht beim Nachwachsen keine harte Linie – praktisch, wenn Sie keine regelmäßige Ansatzfarbe möchten.",
        "In unserem Salon in Kemer legen wir den Beginn des Verlaufs nach Haarlänge und Gesichtsform fest: bei langem Haar breiter, bei schulterlangem Haar kürzer. Bei bereits gefärbtem Haar gleichen wir zuerst die Farbe aus und hellen dann auf.",
        "Wenn Sie zwischen Ombré und Balayage schwanken, schauen wir uns im Termin gemeinsam Beispielfotos an. Außerdem geben wir Toner- und Pflegetipps, damit die hellen Spitzen nicht gelbstichig werden.",
      ],
    },
  },
  {
    slug: "highlights",
    category: "hair-coloring",
    icon: "palette",
    items: ["hair-coloring--rofle", "hair-coloring--babylights", "hair-coloring--face-framing"],
    related: ["balayage", "ombre", "keratin"],
    title: { tr: "Kemer Röfle ve Babylights | Jasmine Coiffeur", en: "Highlights & Babylights in Kemer | Jasmine Coiffeur", ru: "Мелирование и babylights в Кемере | Jasmine Coiffeur", de: "Strähnen & Babylights in Kemer | Jasmine Coiffeur" },
    desc: { tr: "Kemer'de röfle, babylights ve face framing: ince ya da kalın tutamlarla saça ışık ve derinlik. Saç renklendirme ve röfle uzmanlığında 20 yılı aşkın deneyim.", en: "Highlights, babylights and face framing in Kemer: fine or bold strands that add light and depth, from a salon with 20+ years of colour experience.", ru: "Мелирование, babylights и face framing в Кемере: тонкие или широкие пряди для света и объёма. Более 20 лет опыта в окрашивании.", de: "Strähnen, Babylights und Face Framing in Kemer: feine oder kräftige Strähnen für Licht und Tiefe – über 20 Jahre Farberfahrung." },
    h1: { tr: "Kemer'de Röfle", en: "Highlights in Kemer", ru: "Мелирование в Кемере", de: "Strähnen in Kemer" },
    alt: { tr: "Kemer'de röfle ve babylights uygulaması", en: "Highlights and babylights in Kemer", ru: "Мелирование и babylights в Кемере", de: "Strähnen und Babylights in Kemer" },
    body: {
      tr: [
        "Röfle, saçın seçilen tutamlarının folyo yardımıyla açılmasıyla saça ışık, hareket ve derinlik kazandırır. Babylights çok ince tutamlarla, çocukluktaki doğal açık tonları hatırlatan yumuşak bir etki verir. Face framing ise yüzü çevreleyen ön tutamları açarak yüze aydınlık bir çerçeve oluşturur.",
        "Saç renklendirme ve röfle, Jasmine Coiffeur'un en köklü uzmanlık alanlarından biri. Kemer'deki salonumuzda tutam kalınlığını, aralığını ve tonu saçınızın yoğunluğuna ve istediğiniz etkiye göre belirliyoruz. Beyaz saçları doğal biçimde harmanlamak isteyen misafirlerimiz için de röfle iyi bir alternatif olabilir.",
        "Uygulama süresi saç uzunluğuna ve tutam sayısına göre değişir. Randevu talebinizde saç uzunluğunuzu ve varsa örnek bir fotoğrafı belirtirseniz süreyi buna göre ayırırız.",
      ],
      en: [
        "Highlights add light, movement and depth by lightening selected strands with foils. Babylights use very fine strands for a soft effect that recalls natural childhood highlights. Face framing lightens the front pieces around the face to create a bright frame.",
        "Hair colour and highlights are among Jasmine Coiffeur's longest-standing specialities. At our Kemer salon we choose strand thickness, spacing and tone according to your hair density and the effect you want. For guests who want to blend grey hair more naturally, highlights can also be a good option.",
        "Timing depends on hair length and the number of strands. If you mention your hair length and share a reference photo in your request, we will reserve the right amount of time.",
      ],
      ru: [
        "Мелирование придаёт волосам свет, движение и глубину: выбранные пряди осветляются в фольге. Babylights — очень тонкие пряди с мягким эффектом, как естественные «детские» светлые блики. Face framing осветляет пряди у лица и создаёт светлую рамку.",
        "Окрашивание и мелирование — одна из старейших специализаций Jasmine Coiffeur. В нашем салоне в Кемере толщину и частоту прядей и оттенок подбираем по густоте волос и желаемому эффекту. Мелирование также помогает мягко сгладить седину.",
        "Длительность зависит от длины волос и количества прядей. Укажите длину и приложите пример фото в заявке — мы выделим нужное время.",
      ],
      de: [
        "Strähnen bringen Licht, Bewegung und Tiefe ins Haar, indem ausgewählte Partien in Folie aufgehellt werden. Babylights arbeiten mit sehr feinen Strähnen für einen sanften Effekt wie bei natürlichen Kindheitssträhnen. Face Framing hellt die Partien rund ums Gesicht auf und schafft einen strahlenden Rahmen.",
        "Haarfarbe und Strähnen gehören zu den ältesten Spezialitäten von Jasmine Coiffeur. In unserem Salon in Kemer wählen wir Strähnendicke, Abstand und Ton nach Haardichte und gewünschtem Effekt. Auch um graue Haare natürlicher einzubinden, können Strähnen eine gute Wahl sein.",
        "Die Dauer hängt von Haarlänge und Anzahl der Strähnen ab. Nennen Sie in Ihrer Anfrage Ihre Haarlänge und teilen Sie gern ein Beispielfoto – dann planen wir die passende Zeit ein.",
      ],
    },
  },
  {
    slug: "keratin",
    category: "hair-care-repair",
    icon: "drop",
    items: ["hair-care-repair--keratin-bakimi", "hair-care-repair--protein-bakimi"],
    related: ["hair-botox", "balayage", "highlights"],
    title: { tr: "Kemer Keratin Bakımı | Jasmine Coiffeur", en: "Keratin Treatment in Kemer | Jasmine Coiffeur", ru: "Кератин для волос в Кемере | Jasmine Coiffeur", de: "Keratinbehandlung in Kemer | Jasmine Coiffeur" },
    desc: { tr: "Kemer'de keratin bakımı: elektriklenmeyi azaltmaya ve saçın daha düz, parlak ve kolay şekil almasına yardımcı salon uygulaması. Saç analiziyle başlar.", en: "Keratin treatment in Kemer: a salon treatment that helps reduce frizz and leaves hair looking smoother, shinier and easier to style. Starts with a hair analysis.", ru: "Кератин в Кемере: салонная процедура, которая помогает уменьшить пушистость и делает волосы более гладкими, блестящими и послушными.", de: "Keratinbehandlung in Kemer: hilft, Frizz zu reduzieren, und lässt das Haar glatter, glänzender und leichter frisierbar wirken." },
    h1: { tr: "Kemer'de Keratin Bakımı", en: "Keratin Treatment in Kemer", ru: "Кератин для волос в Кемере", de: "Keratinbehandlung in Kemer" },
    alt: { tr: "Kemer'de keratin bakımı uygulaması", en: "Keratin treatment in Kemer", ru: "Кератин для волос в Кемере", de: "Keratinbehandlung in Kemer" },
    body: {
      tr: [
        "Keratin bakımı, saç telinin dış yüzeyini düzgünleştirmeye yardımcı olan ve ısıyla sabitlenen bir salon uygulamasıdır. Kemer'in nemli yaz havasında kabaran ve elektriklenen saçlar için tercih edilir; saçın daha düz, parlak ve kolay şekil alan bir görünüme kavuşmasına yardımcı olur.",
        "Jasmine Coiffeur'da keratin bakımından önce saçınızın kalınlığını, boyalı olup olmadığını ve ne kadar düzlük istediğinizi konuşuyoruz. Bazı saçlarda keratin yerine saç botoksu ya da protein bakımı daha uygun olabilir; size en uygun seçeneği birlikte belirliyoruz.",
        "Etkinin ne kadar süreceği saç yapısına, yıkama sıklığına ve evde kullanılan ürünlere göre değişir. Uygulama sonrasında hangi şampuanı kullanmanız ve deniz ile havuzda nelere dikkat etmeniz gerektiğini ayrıca anlatıyoruz.",
      ],
      en: [
        "A keratin treatment is a salon service, sealed with heat, that helps smooth the outer surface of the hair. It is a popular choice for hair that frizzes in Kemer's humid summers, helping it look smoother, shinier and easier to style.",
        "Before a keratin treatment at Jasmine Coiffeur we talk about your hair's thickness, whether it is coloured and how straight you want it. For some hair, hair botox or a protein treatment may suit better — we decide together.",
        "How long the effect lasts depends on hair type, how often you wash and the products you use at home. Afterwards we explain which shampoo to use and what to watch out for in the sea and pool.",
      ],
      ru: [
        "Кератин — салонная процедура, закрепляемая теплом, которая помогает разгладить поверхность волоса. Её выбирают для волос, которые пушатся во влажное лето Кемера: волосы выглядят более гладкими, блестящими и послушными.",
        "Перед кератином в Jasmine Coiffeur мы обсуждаем толщину волос, окрашены ли они и насколько гладкий результат вы хотите. Иногда больше подходит ботокс для волос или протеиновый уход — выберем вместе.",
        "Как долго сохраняется эффект, зависит от типа волос, частоты мытья и домашнего ухода. После процедуры расскажем, каким шампунем пользоваться и что учитывать на море и в бассейне.",
      ],
      de: [
        "Eine Keratinbehandlung ist eine mit Wärme versiegelte Salonanwendung, die hilft, die Haaroberfläche zu glätten. Sie ist beliebt bei Haar, das im feuchten Sommer in Kemer kraus wird, und lässt es glatter, glänzender und leichter frisierbar wirken.",
        "Vor einer Keratinbehandlung bei Jasmine Coiffeur sprechen wir über Haardicke, Coloration und gewünschte Glätte. Für manches Haar eignet sich Haarbotox oder eine Proteinpflege besser – wir entscheiden gemeinsam.",
        "Wie lange der Effekt hält, hängt von Haartyp, Waschhäufigkeit und Pflegeprodukten ab. Danach erklären wir Ihnen, welches Shampoo Sie verwenden sollten und worauf Sie im Meer und Pool achten.",
      ],
    },
  },
  {
    slug: "hair-botox",
    category: "hair-care-repair",
    icon: "drop",
    items: ["hair-care-repair--sac-botoksu", "hair-care-repair--yogun-nem-bakimi", "hair-care-repair--bag-onarim-uygulamalari"],
    related: ["keratin", "balayage", "ombre"],
    title: { tr: "Kemer Saç Botoksu | Jasmine Coiffeur", en: "Hair Botox in Kemer | Jasmine Coiffeur", ru: "Ботокс для волос в Кемере | Jasmine Coiffeur", de: "Haarbotox in Kemer | Jasmine Coiffeur" },
    desc: { tr: "Kemer'de saç botoksu: kuru, boyalı ve yıpranmış görünen saçlar için yoğun bakım kürü. Enjeksiyon içermez. Saç analiziyle kişiye özel uygulama.", en: "Hair botox in Kemer: an intensive care treatment for dry, coloured or tired-looking hair. No injections involved. Tailored after a hair analysis.", ru: "Ботокс для волос в Кемере: интенсивный уход для сухих, окрашенных и уставших волос. Без инъекций. Подбирается после диагностики.", de: "Haarbotox in Kemer: intensive Pflegekur für trockenes, coloriertes oder strapaziert wirkendes Haar. Ohne Injektionen, individuell nach Haaranalyse." },
    h1: { tr: "Kemer'de Saç Botoksu", en: "Hair Botox in Kemer", ru: "Ботокс для волос в Кемере", de: "Haarbotox in Kemer" },
    alt: { tr: "Kemer'de saç botoksu bakımı", en: "Hair botox treatment in Kemer", ru: "Ботокс для волос в Кемере", de: "Haarbotox-Behandlung in Kemer" },
    body: {
      tr: [
        "Saç botoksu, adını kozmetik dünyasından alan bir saç bakım kürüdür; enjeksiyon içermez ve doğrudan saç tellerine uygulanır. Nem ve bakım içeriği yüksek ürünlerle, kuru, boyalı ya da güneşten yorulmuş görünen saçların daha yumuşak, parlak ve dolgun bir görünüm kazanmasına yardımcı olmayı amaçlar.",
        "Keratinden farklı olarak saç botoksunun temel amacı saçı düzleştirmek değil, bakım yapmaktır. Bu yüzden doğal dalgasını korumak isteyen misafirlerimiz için de uygundur. Kemer'deki salonumuzda saçınızın durumunu değerlendirip saç botoksu, yoğun nem bakımı veya bağ onarım uygulamaları arasından en uygun olanı öneriyoruz.",
        "Özellikle balyaj veya renk açma sonrasında ve yaz sezonunun sonunda tercih edilen bir bakımdır. Sonuçlar saç yapısına ve evdeki bakım rutinine göre farklılık gösterebilir.",
      ],
      en: [
        "Hair botox is a hair care treatment that borrows its name from the cosmetics world — it involves no injections and is applied directly to the hair. Using products rich in moisture and conditioning agents, it aims to help dry, coloured or sun-tired hair look softer, shinier and fuller.",
        "Unlike keratin, the main purpose of hair botox is care rather than straightening, so it also suits guests who want to keep their natural wave. At our Kemer salon we assess your hair and recommend the best option among hair botox, intensive moisture or bond-building care.",
        "It is a popular choice after balayage or lightening and at the end of the summer season. Results vary with hair type and home-care routine.",
      ],
      ru: [
        "Ботокс для волос — уходовая процедура, которая лишь заимствует название из косметологии: без инъекций, средство наносится прямо на волосы. Составы с высоким содержанием увлажняющих и ухаживающих компонентов помогают сухим, окрашенным или уставшим от солнца волосам выглядеть мягче, блестящее и плотнее.",
        "В отличие от кератина, главная цель ботокса — уход, а не выпрямление, поэтому он подходит и тем, кто хочет сохранить естественную волну. В салоне в Кемере мы оцениваем состояние волос и советуем ботокс, интенсивное увлажнение или бонд-уход.",
        "Процедуру часто выбирают после балаяжа или осветления и в конце летнего сезона. Результат зависит от структуры волос и домашнего ухода.",
      ],
      de: [
        "Haarbotox ist eine Haarpflegekur, die ihren Namen nur aus der Kosmetikwelt entlehnt – ohne Injektionen, direkt auf das Haar aufgetragen. Mit feuchtigkeits- und pflegestoffreichen Produkten soll trockenes, coloriertes oder sonnenstrapaziertes Haar weicher, glänzender und voller wirken.",
        "Anders als Keratin dient Haarbotox vor allem der Pflege, nicht dem Glätten – ideal auch für Gäste, die ihre natürliche Welle behalten möchten. In unserem Salon in Kemer beurteilen wir Ihr Haar und empfehlen Haarbotox, Intensiv-Feuchtigkeitspflege oder Bond-Pflege.",
        "Gefragt ist sie besonders nach Balayage oder Aufhellung und am Ende der Sommersaison. Ergebnisse variieren je nach Haarstruktur und Pflege zu Hause.",
      ],
    },
  },
  {
    slug: "acrylic-nails",
    category: "hands-feet",
    icon: "hand",
    items: ["hands-feet--protez-tirnak", "hands-feet--jel-tirnak", "hands-feet--tirnak-uzatma", "hands-feet--nail-art"],
    related: ["manicure", "pedicure", "lash-lift"],
    title: { tr: "Kemer Protez Tırnak ve Jel Tırnak | Jasmine Coiffeur", en: "Acrylic & Gel Nails in Kemer | Jasmine Coiffeur", ru: "Наращивание ногтей в Кемере | Jasmine Coiffeur", de: "Acryl- & Gelnägel in Kemer | Jasmine Coiffeur" },
    desc: { tr: "Kemer'de protez tırnak, jel tırnak, tırnak uzatma ve nail art. İstediğiniz uzunluk ve formda, temiz aletlerle özenli uygulama. WhatsApp ile randevu.", en: "Acrylic nails, gel nails, extensions and nail art in Kemer, in the length and shape you want, with clean tools and careful work.", ru: "Акриловые и гелевые ногти, наращивание и нейл-арт в Кемере — нужной длины и формы, чистыми инструментами.", de: "Acrylnägel, Gelnägel, Verlängerung und Nail Art in Kemer – in Wunschlänge und -form, mit sauberen Instrumenten." },
    h1: { tr: "Kemer'de Protez Tırnak", en: "Acrylic Nails in Kemer", ru: "Наращивание ногтей в Кемере", de: "Acrylnägel in Kemer" },
    alt: { tr: "Kemer'de protez tırnak ve nail art", en: "Acrylic nails and nail art in Kemer", ru: "Наращивание ногтей и нейл-арт в Кемере", de: "Acrylnägel und Nail Art in Kemer" },
    body: {
      tr: [
        "Protez tırnak, doğal tırnağın üzerine akrilik veya jel malzemeyle istenen uzunluk ve formda yeni bir tırnak oluşturulmasıdır. Kısa ya da kolay kırılan tırnaklara rağmen düzgün ve uzun tırnaklar isteyenler için tercih edilir. Jel tırnak daha esnek ve hafif, akrilik ise daha dayanıklı bir his verir.",
        "Kemer'deki salonumuzda badem, kare, oval veya balerin form seçeneklerini ellerinize uygun şekilde öneriyoruz. French manikür, düz renk ya da nail art tasarımları için örnek görsel getirebilirsiniz. Tatile gelmeden önce yaptırmak isteyenler için dolgu zamanlamasını da birlikte planlıyoruz.",
        "Her uygulamada temiz ve hijyenik aletler kullanıyoruz. Protez tırnağı çıkarırken doğal tırnağa zarar vermemek için evde koparmak yerine salonda çıkarılmasını öneriyoruz.",
      ],
      en: [
        "Acrylic or gel nails create a new nail of the length and shape you want on top of your natural nail. They are popular with anyone who wants neat, longer nails despite short or brittle natural nails. Gel feels lighter and more flexible; acrylic feels sturdier.",
        "At our Kemer salon we suggest almond, square, oval or ballerina shapes to suit your hands. Feel free to bring reference pictures for a French manicure, a solid colour or nail art. If you'd like them done before your holiday, we can plan refill timing together.",
        "We use clean, hygienic tools for every client. To protect your natural nails, we recommend having extensions removed at the salon rather than pulling them off at home.",
      ],
      ru: [
        "Наращивание ногтей — создание нового ногтя нужной длины и формы из акрила или геля поверх натурального. Его выбирают, если свои ногти короткие или ломкие, а хочется аккуратной длины. Гель легче и гибче, акрил — прочнее.",
        "В салоне в Кемере мы предложим форму миндаль, квадрат, овал или балерина под ваши руки. Для френча, однотонного покрытия или нейл-арта можно принести примеры. Если хотите сделать ногти перед отпуском, вместе спланируем время коррекции.",
        "Для каждой клиентки используем чистые инструменты. Чтобы не повредить натуральные ногти, снимать наращивание лучше в салоне, а не дома.",
      ],
      de: [
        "Bei Acryl- oder Gelnägeln wird auf dem Naturnagel ein neuer Nagel in Wunschlänge und -form aufgebaut. Ideal für alle, die trotz kurzer oder brüchiger Nägel gepflegte, längere Nägel möchten. Gel wirkt leichter und flexibler, Acryl stabiler.",
        "In unserem Salon in Kemer empfehlen wir Mandel-, Eckig-, Oval- oder Ballerina-Formen passend zu Ihren Händen. Für French, einfarbige Lackierung oder Nail Art können Sie gern Beispielbilder mitbringen. Wenn Sie sie vor dem Urlaub möchten, planen wir den Refill gemeinsam.",
        "Wir verwenden für jede Kundin saubere, hygienische Instrumente. Um die Naturnägel zu schützen, sollten künstliche Nägel im Salon und nicht zu Hause entfernt werden.",
      ],
    },
  },
  {
    slug: "manicure",
    category: "hands-feet",
    icon: "hand",
    items: ["hands-feet--manikur", "hands-feet--kalici-oje", "hands-feet--french-manikur", "hands-feet--parafin-bakimi"],
    related: ["pedicure", "acrylic-nails", "brow-design"],
    title: { tr: "Kemer Manikür ve Kalıcı Oje | Jasmine Coiffeur", en: "Manicure & Gel Polish in Kemer | Jasmine Coiffeur", ru: "Маникюр и гель-лак в Кемере | Jasmine Coiffeur", de: "Maniküre & Shellac in Kemer | Jasmine Coiffeur" },
    desc: { tr: "Kemer'de manikür, kalıcı oje, French manikür, tırnak güçlendirme ve parafin bakımı. Kemer Merkez'de her gün 09:00–21:00 açık salon.", en: "Manicure, gel polish, French manicure, nail strengthening and paraffin care in central Kemer, open daily 09:00–21:00.", ru: "Маникюр, гель-лак, френч, укрепление ногтей и парафин в центре Кемера, ежедневно 09:00–21:00.", de: "Maniküre, Shellac, French Maniküre, Nagelstärkung und Paraffinpflege im Zentrum von Kemer, täglich 09:00–21:00." },
    h1: { tr: "Kemer'de Manikür", en: "Manicure in Kemer", ru: "Маникюр в Кемере", de: "Maniküre in Kemer" },
    alt: { tr: "Kemer'de manikür ve kalıcı oje", en: "Manicure and gel polish in Kemer", ru: "Маникюр и гель-лак в Кемере", de: "Maniküre und Shellac in Kemer" },
    body: {
      tr: [
        "Manikür; tırnakların şekillendirilmesi, tırnak etlerinin bakımı ve isteğe göre klasik oje ya da kalıcı oje uygulamasından oluşur. Kalıcı oje, tatil boyunca deniz ve havuza rağmen parlaklığını korumasıyla Kemer'de en çok istenen uygulamalarımızdan biri.",
        "Salonumuzda French manikür, tırnak güçlendirme ve ellere yumuşaklık kazandıran parafin bakımı da yapıyoruz. Manikürü pedikür ile birleştirerek tek randevuda hem el hem ayak bakımınızı tamamlayabilirsiniz.",
        "Her misafirimiz için temizlenmiş aletler kullanıyoruz. Atatürk Caddesi'ndeki salonumuz her gün açık olduğu için akşam yemeği ya da bir davet öncesinde kısa bir boşlukta da manikür için uğrayabilirsiniz.",
      ],
      en: [
        "A manicure includes shaping the nails, cuticle care and, if you wish, classic or gel polish. Gel polish, which keeps its shine through sea and pool days, is one of our most requested services in Kemer.",
        "We also offer French manicures, nail strengthening and paraffin treatments that leave hands soft. Combine a manicure with a pedicure to complete hand and foot care in a single appointment.",
        "We use cleaned tools for every guest. As our Atatürk Street salon is open every day, you can also pop in for a manicure in a short window before dinner or an event.",
      ],
      ru: [
        "Маникюр включает форму ногтей, уход за кутикулой и по желанию обычный лак или гель-лак. Гель-лак, который сохраняет блеск несмотря на море и бассейн, — одна из самых востребованных услуг в Кемере.",
        "Также делаем френч, укрепление ногтей и парафинотерапию для мягкости рук. Объедините маникюр с педикюром, чтобы за один визит ухаживать и за руками, и за ногами.",
        "Для каждой гостьи используем обработанные инструменты. Салон на улице Ататюрка работает ежедневно, поэтому можно заглянуть на маникюр и перед ужином или мероприятием.",
      ],
      de: [
        "Eine Maniküre umfasst Nagelform, Nagelhautpflege und auf Wunsch klassischen Lack oder Shellac. Shellac, der trotz Meer und Pool glänzt, gehört zu unseren gefragtesten Leistungen in Kemer.",
        "Außerdem bieten wir French Maniküre, Nagelstärkung und Paraffinbehandlungen für weiche Hände an. Kombinieren Sie Maniküre und Pediküre, um Hände und Füße in einem Termin zu pflegen.",
        "Für jeden Gast verwenden wir gereinigte Instrumente. Da unser Salon in der Atatürk-Straße täglich geöffnet ist, können Sie auch kurz vor dem Abendessen oder einem Event vorbeikommen.",
      ],
    },
  },
  {
    slug: "pedicure",
    category: "hands-feet",
    icon: "hand",
    items: ["hands-feet--pedikur", "hands-feet--ayak-bakimi", "hands-feet--topuk-bakimi"],
    related: ["manicure", "acrylic-nails", "brow-design"],
    title: { tr: "Kemer Pedikür ve Ayak Bakımı | Jasmine Coiffeur", en: "Pedicure & Foot Care in Kemer | Jasmine Coiffeur", ru: "Педикюр и уход за ногами в Кемере | Jasmine Coiffeur", de: "Pediküre & Fußpflege in Kemer | Jasmine Coiffeur" },
    desc: { tr: "Kemer'de pedikür, ayak ve topuk bakımı, kalıcı oje. Sandalet mevsimine hazır ayaklar için hijyenik salon ortamı. WhatsApp ile randevu.", en: "Pedicure, foot and heel care and gel polish in Kemer — sandal-ready feet in a hygienic salon. Book via WhatsApp.", ru: "Педикюр, уход за стопами и пятками, гель-лак в Кемере — гигиеничный салон. Запись в WhatsApp.", de: "Pediküre, Fuß- und Fersenpflege und Shellac in Kemer – sandalenbereite Füße in einem hygienischen Salon." },
    h1: { tr: "Kemer'de Pedikür", en: "Pedicure in Kemer", ru: "Педикюр в Кемере", de: "Pediküre in Kemer" },
    alt: { tr: "Kemer'de pedikür ve ayak bakımı", en: "Pedicure and foot care in Kemer", ru: "Педикюр в Кемере", de: "Pediküre und Fußpflege in Kemer" },
    body: {
      tr: [
        "Kemer'de yılın büyük bölümünde sandalet ve terlik giyildiği için ayak bakımı burada mevsimlik değil, düzenli bir ihtiyaç. Pedikür uygulamamız; ayak banyosu, tırnak şekillendirme, tırnak eti ve topuk bakımı ile isteğe göre oje ya da kalıcı ojeden oluşur.",
        "Kum, tuzlu su ve sıcak zeminler topuklarda kuruluğa yol açabilir. Topuk bakımı ve nemlendirme adımlarıyla ayaklarınızın daha yumuşak ve bakımlı görünmesini hedefliyoruz. Tıbbi bir ayak sorununuz varsa öncelikle bir uzmana danışmanızı öneririz.",
        "Pedikürü manikürle birlikte aynı randevuda yaptırabilirsiniz. Otelden gelen misafirlerimiz için yaklaşık süreyi önceden bildiriyoruz, böylece gün planınızı rahatça yapabilirsiniz.",
      ],
      en: [
        "In Kemer, sandals are worn for much of the year, so foot care is a regular need rather than a seasonal one. Our pedicure includes a foot soak, nail shaping, cuticle and heel care, and classic or gel polish if you wish.",
        "Sand, salt water and hot ground can dry out heels. With heel care and moisturising steps we aim to leave your feet softer and well-groomed. If you have a medical foot condition, please consult a specialist first.",
        "You can combine a pedicure with a manicure in the same appointment. For guests coming from hotels we give an approximate duration in advance so you can plan your day.",
      ],
      ru: [
        "В Кемере сандалии носят большую часть года, поэтому уход за ногами — регулярная потребность, а не сезонная. Педикюр включает ванночку, форму ногтей, уход за кутикулой и пятками и по желанию лак или гель-лак.",
        "Песок, солёная вода и горячие поверхности сушат кожу пяток. Уход за пятками и увлажнение помогают ногам выглядеть мягче и ухоженнее. При медицинских проблемах стоп сначала обратитесь к специалисту.",
        "Педикюр можно совместить с маникюром в одну запись. Для гостей из отелей заранее сообщаем примерную длительность, чтобы было удобно планировать день.",
      ],
      de: [
        "In Kemer trägt man fast das ganze Jahr Sandalen – Fußpflege ist hier ein regelmäßiges, kein saisonales Bedürfnis. Unsere Pediküre umfasst Fußbad, Nagelform, Nagelhaut- und Fersenpflege sowie auf Wunsch Lack oder Shellac.",
        "Sand, Salzwasser und heißer Boden trocknen die Fersen aus. Mit Fersenpflege und Feuchtigkeit sollen Ihre Füße weicher und gepflegter wirken. Bei medizinischen Fußproblemen wenden Sie sich bitte zuerst an eine Fachperson.",
        "Pediküre und Maniküre lassen sich in einem Termin kombinieren. Gästen aus Hotels nennen wir vorab die ungefähre Dauer, damit Sie Ihren Tag planen können.",
      ],
    },
  },
  {
    slug: "bridal-hair",
    category: "bridal-packages",
    icon: "ring",
    items: ["bridal-packages--gelin-saci", "bridal-packages--gelin-makyaji", "bridal-packages--gelin-basi-paketi"],
    related: ["keratin", "brow-design", "lash-lift"],
    title: { tr: "Kemer Gelin Saçı ve Gelin Başı | Jasmine Coiffeur", en: "Bridal Hair in Kemer | Jasmine Coiffeur", ru: "Свадебная причёска в Кемере | Jasmine Coiffeur", de: "Brautfrisur in Kemer | Jasmine Coiffeur" },
    desc: { tr: "Kemer'de gelin saçı: topuz, yarım toplama, dalgalı ve aksesuarlı tasarımlar, deneme seansı ve gelin başı paketi. Kemer'de evlenen yabancı çiftlere de hizmet.", en: "Bridal hair in Kemer: updos, half-up styles, waves and accessories, with a trial session and bridal packages. Welcoming couples marrying in Kemer from abroad.", ru: "Свадебная причёска в Кемере: пучки, полусобранные причёски, волны и аксессуары, пробный образ и свадебные пакеты.", de: "Brautfrisur in Kemer: Hochsteckfrisuren, Half-up, Wellen und Haarschmuck, mit Probetermin und Brautpaketen." },
    h1: { tr: "Kemer'de Gelin Saçı", en: "Bridal Hair in Kemer", ru: "Свадебная причёска в Кемере", de: "Brautfrisur in Kemer" },
    alt: { tr: "Kemer'de gelin saçı ve gelin başı", en: "Bridal hair in Kemer", ru: "Свадебная причёска в Кемере", de: "Brautfrisur in Kemer" },
    body: {
      tr: [
        "Gelin saçı; gelinliğinizin yaka kesimi, duvak ya da taç seçiminiz, düğünün açık havada mı yoksa kapalı mekânda mı olacağı gibi ayrıntılarla birlikte planlanır. Kemer'de sahil, otel bahçesi ya da tekne düğünlerinde rüzgâr ve nem de hesaba katılmalıdır; tasarımı gün boyu dayanacak şekilde hazırlıyoruz.",
        "Deneme seansında birkaç seçeneği birlikte deniyor, beğendiğiniz modeli fotoğraflayıp düğün sabahı aynı tasarımı uyguluyoruz. Gelin başı paketimizde saç ve makyaj birlikte planlanır; anneniz ve yakınlarınız için hazırlığı da aynı programa ekleyebiliyoruz.",
        "Kemer'de evlenmeyi seçen yabancı çiftlere İngilizce, Rusça ve Almanca iletişimle hizmet veriyoruz. Düğün sezonunda tarihler hızlı dolduğu için düğün tarihinizi erkenden paylaşmanızı öneririz.",
      ],
      en: [
        "Bridal hair is planned around details such as your dress neckline, veil or tiara and whether the wedding is outdoors or indoors. For beach, hotel-garden or boat weddings in Kemer, wind and humidity must also be considered, so we create a style designed to last all day.",
        "During the trial we try a few options together, photograph the one you love and recreate it on the wedding morning. Our bridal package plans hair and make-up together, and we can add styling for your mother and loved ones to the same schedule.",
        "We welcome couples from abroad who choose to marry in Kemer, communicating in English, Russian and German. Dates fill quickly in wedding season, so please share your date early.",
      ],
      ru: [
        "Свадебную причёску планируем с учётом выреза платья, фаты или диадемы и того, будет ли свадьба на улице или в помещении. На пляжных свадьбах, в саду отеля или на яхте в Кемере важно учитывать ветер и влажность — делаем причёску, которая продержится весь день.",
        "На пробе пробуем несколько вариантов, фотографируем понравившийся и повторяем его утром в день свадьбы. В свадебном пакете причёска и макияж планируются вместе, можно добавить образы для мамы и близких.",
        "Мы рады парам из-за рубежа, которые женятся в Кемере, и общаемся на английском, русском и немецком. В свадебный сезон даты быстро заняты — сообщите дату заранее.",
      ],
      de: [
        "Eine Brautfrisur planen wir passend zu Ausschnitt des Kleides, Schleier oder Diadem und dazu, ob drinnen oder draußen gefeiert wird. Bei Strand-, Hotelgarten- oder Bootshochzeiten in Kemer spielen auch Wind und Luftfeuchtigkeit eine Rolle – wir gestalten eine Frisur, die den ganzen Tag hält.",
        "Beim Probetermin testen wir gemeinsam einige Varianten, fotografieren Ihre Lieblingsfrisur und setzen sie am Hochzeitsmorgen um. Im Brautpaket planen wir Frisur und Make-up zusammen und können Styling für Ihre Mutter und Familie ergänzen.",
        "Paare aus dem Ausland, die in Kemer heiraten, betreuen wir auf Englisch, Russisch und Deutsch. In der Hochzeitssaison sind Termine schnell vergeben – nennen Sie uns Ihr Datum bitte früh.",
      ],
    },
  },
  {
    slug: "brow-design",
    category: "brows-lashes",
    icon: "eye",
    items: ["brows-lashes--kas-tasarimi", "brows-lashes--kas-laminasyonu", "brows-lashes--kas-boyama"],
    related: ["lash-lift", "manicure", "bridal-hair"],
    title: { tr: "Kemer Kaş Tasarımı ve Kaş Laminasyonu | Jasmine Coiffeur", en: "Brow Design & Brow Lamination in Kemer | Jasmine Coiffeur", ru: "Дизайн и ламинирование бровей в Кемере | Jasmine Coiffeur", de: "Augenbrauendesign & Brow Lamination in Kemer | Jasmine Coiffeur" },
    desc: { tr: "Kemer'de kaş tasarımı, kaş şekillendirme, kaş boyama ve kaş laminasyonu. Yüz oranlarınıza uygun, doğal görünümlü kaşlar için WhatsApp'tan randevu.", en: "Brow design, shaping, tinting and brow lamination in Kemer for natural-looking brows that suit your face. Book via WhatsApp.", ru: "Дизайн, коррекция, окрашивание и ламинирование бровей в Кемере — естественные брови по пропорциям лица.", de: "Augenbrauendesign, Formen, Färben und Brow Lamination in Kemer – natürlich wirkende Brauen passend zu Ihrem Gesicht." },
    h1: { tr: "Kemer'de Kaş Tasarımı", en: "Brow Design in Kemer", ru: "Дизайн бровей в Кемере", de: "Augenbrauendesign in Kemer" },
    alt: { tr: "Kemer'de kaş tasarımı ve kaş laminasyonu", en: "Brow design and lamination in Kemer", ru: "Дизайн и ламинирование бровей в Кемере", de: "Augenbrauendesign und Lamination in Kemer" },
    body: {
      tr: [
        "Kaş tasarımı, kaşların yüz oranlarınıza göre ölçülerek şekillendirilmesidir. Başlangıç, kavis ve bitiş noktalarını gözlerinize ve yüz hattınıza göre belirliyor; sonra kaş alma, boyama veya laminasyon adımlarıyla tasarımı tamamlıyoruz.",
        "Kaş laminasyonu, kaş tellerini istenen yöne sabitleyerek daha dolgun ve düzenli bir görünüm sağlar. Kemer'de deniz ve güneş altında makyajla uğraşmak istemeyen misafirlerimiz, laminasyon ve kaş boyamayı tatil öncesinde sıkça tercih ediyor.",
        "Boya içeren uygulamalardan önce hassasiyetinizi soruyor, gerekirse ön test yapıyoruz. Kaş tasarımını kirpik lifting ile aynı randevuda birleştirebilirsiniz.",
      ],
      en: [
        "Brow design means measuring and shaping the brows to suit your facial proportions. We set the start, arch and tail according to your eyes and face shape, then complete the design with tidying, tinting or lamination.",
        "Brow lamination sets the brow hairs in the desired direction for a fuller, neater look. Guests in Kemer who don't want to bother with make-up in the sea and sun often choose lamination and tinting before their holiday.",
        "Before any tinting we ask about sensitivities and may do a patch test. You can combine brow design with a lash lift in the same appointment.",
      ],
      ru: [
        "Дизайн бровей — это форма, рассчитанная по пропорциям вашего лица. Мы определяем начало, излом и кончик брови по глазам и форме лица, а затем дополняем коррекцией, окрашиванием или ламинированием.",
        "Ламинирование фиксирует волоски в нужном направлении — брови выглядят гуще и аккуратнее. Гостьи Кемера, которые не хотят возиться с макияжем у моря, часто делают ламинирование и окрашивание перед отпуском.",
        "Перед окрашиванием уточняем чувствительность и при необходимости делаем тест. Дизайн бровей можно совместить с лифтингом ресниц в одну запись.",
      ],
      de: [
        "Augenbrauendesign bedeutet, die Brauen nach Ihren Gesichtsproportionen zu vermessen und zu formen. Wir legen Anfang, Bogen und Ende passend zu Augen und Gesicht fest und vervollständigen das Design mit Zupfen, Färben oder Lamination.",
        "Brow Lamination fixiert die Härchen in die gewünschte Richtung für einen volleren, gepflegteren Look. Gäste in Kemer, die sich am Meer nicht mit Make-up beschäftigen möchten, wählen Lamination und Färben gern vor dem Urlaub.",
        "Vor dem Färben fragen wir nach Empfindlichkeiten und machen bei Bedarf einen Test. Augenbrauendesign lässt sich mit Wimpernlifting in einem Termin kombinieren.",
      ],
    },
  },
  {
    slug: "lash-lift",
    category: "brows-lashes",
    icon: "eye",
    items: ["brows-lashes--kirpik-lifting", "brows-lashes--kirpik-boyama", "brows-lashes--i-pek-kirpik"],
    related: ["brow-design", "manicure", "bridal-hair"],
    title: { tr: "Kemer Kirpik Lifting ve Kirpik Boyama | Jasmine Coiffeur", en: "Lash Lift & Lash Tint in Kemer | Jasmine Coiffeur", ru: "Лифтинг и окрашивание ресниц в Кемере | Jasmine Coiffeur", de: "Wimpernlifting & Wimpernfärben in Kemer | Jasmine Coiffeur" },
    desc: { tr: "Kemer'de kirpik lifting, kirpik boyama ve ipek kirpik: maskarasız da kıvrık ve belirgin görünen kirpikler. Kemer Merkez, her gün açık.", en: "Lash lift, lash tint and silk lashes in Kemer for curled, defined-looking lashes even without mascara. Central Kemer, open daily.", ru: "Лифтинг, окрашивание и шёлковые ресницы в Кемере — подкрученные и выразительные ресницы даже без туши.", de: "Wimpernlifting, Wimpernfärben und Seidenwimpern in Kemer – geschwungene, betonte Wimpern auch ohne Mascara." },
    h1: { tr: "Kemer'de Kirpik Lifting", en: "Lash Lift in Kemer", ru: "Лифтинг ресниц в Кемере", de: "Wimpernlifting in Kemer" },
    alt: { tr: "Kemer'de kirpik lifting uygulaması", en: "Lash lift in Kemer", ru: "Лифтинг ресниц в Кемере", de: "Wimpernlifting in Kemer" },
    body: {
      tr: [
        "Kirpik lifting, doğal kirpiklerinize kalıcı bir kıvrım vererek gözlerin daha açık ve belirgin görünmesini sağlar. Kirpik boyamayla birleştirildiğinde maskara kullanmadan da kirpikleriniz daha koyu ve dolgun görünür. Bu yüzden Kemer'de deniz ve havuz günleri öncesinde sıkça tercih edilir.",
        "Daha belirgin bir etki isteyenler için ipek kirpik ve kirpik uzatma seçeneklerimiz de var. Doğal mı, daha dramatik mi bir görünüm istediğinizi randevuda birlikte belirliyoruz.",
        "Uygulama öncesinde göz çevresinde hassasiyetiniz olup olmadığını soruyoruz. İşlemden sonraki ilk saatlerde kirpiklerin ıslanmaması gibi bakım önerilerini de sizinle paylaşıyoruz.",
      ],
      en: [
        "A lash lift gives your natural lashes a lasting curl so your eyes look more open and defined. Combined with a lash tint, lashes look darker and fuller even without mascara — which is why it is so popular before sea and pool days in Kemer.",
        "For a more noticeable effect we also offer silk lashes and lash extensions. We decide together during your appointment whether you'd like a natural or more dramatic look.",
        "Before the treatment we ask about any sensitivity around the eyes, and afterwards we share care tips such as keeping lashes dry for the first hours.",
      ],
      ru: [
        "Лифтинг придаёт натуральным ресницам стойкий изгиб — взгляд выглядит более открытым и выразительным. Вместе с окрашиванием ресницы кажутся темнее и гуще даже без туши, поэтому процедуру часто делают перед днями на море и у бассейна в Кемере.",
        "Для более заметного эффекта есть шёлковые ресницы и наращивание. На приёме вместе решим, нужен натуральный или более яркий образ.",
        "Перед процедурой уточняем чувствительность глаз, а после — подскажем уход, например не мочить ресницы первые часы.",
      ],
      de: [
        "Ein Wimpernlifting verleiht Ihren Naturwimpern einen anhaltenden Schwung, sodass die Augen offener und betonter wirken. Mit Wimpernfärben sehen sie auch ohne Mascara dunkler und voller aus – deshalb ist es vor Strand- und Pooltagen in Kemer so beliebt.",
        "Für einen auffälligeren Effekt bieten wir auch Seidenwimpern und Wimpernverlängerung an. Ob natürlich oder dramatischer, entscheiden wir gemeinsam im Termin.",
        "Vorab fragen wir nach Empfindlichkeiten im Augenbereich, danach geben wir Pflegetipps, etwa die Wimpern in den ersten Stunden trocken zu halten.",
      ],
    },
  },
];

export function getFocus(slug: string) {
  return focusServices.find((f) => f.slug === slug);
}
export function focusForCategory(cat: string) {
  return focusServices.filter((f) => f.category === cat);
}
