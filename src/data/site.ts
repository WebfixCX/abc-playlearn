// All texts, prices and schedules of the site in one place.
// Polish texts come from the old abc.org.pl (lightly edited); English is a translation.

export type Lang = "pl" | "en";

/** Keep true until the client approves the new site: adds noindex and blocks crawlers. */
export const NOINDEX = true;

/** Keep true while this is only a concept shown to the client: adds a "not the official site" banner. */
export const CONCEPT = true;

export const contact = {
  name: "ABC Play & Learn",
  legalName: "Niepubliczne Przedszkole Anglojęzyczne ABC Play & Learn",
  phone: "22 616 20 66",
  phoneHref: "tel:+48226162066",
  email: "info@abc.org.pl",
  street: "ul. Genewska 27",
  city: "Warszawa",
  district: "Saska Kępa",
  hours: "7:30–18:00",
  facebook: "https://www.facebook.com/abc.play.and.learn/",
  instagram: "https://www.instagram.com/abc.org.pl/",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Genewska+27%2C+Warszawa",
  mapsEmbed: "https://maps.google.com/maps?q=Genewska%2027%2C%20Warszawa&z=16&output=embed",
};

export type PageKey = "home" | "about" | "method" | "food" | "fees" | "day" | "gallery" | "news" | "contact";

/** One URL per page, as on the old site (each menu item is its own page). */
export const routes: Record<Lang, Record<PageKey, string>> = {
  pl: {
    home: "/",
    about: "/o-nas/",
    method: "/metoda-nauczania/",
    food: "/zywienie/",
    fees: "/oplaty/",
    day: "/rozklad-dnia/",
    gallery: "/galeria/",
    news: "/aktualnosci/",
    contact: "/kontakt/",
  },
  en: {
    home: "/en/",
    about: "/en/about/",
    method: "/en/teaching/",
    food: "/en/meals/",
    fees: "/en/fees/",
    day: "/en/daily-schedule/",
    gallery: "/en/gallery/",
    news: "/en/news/",
    contact: "/en/contact/",
  },
};

export const postUrl = (lang: Lang, id: string) => `${routes[lang].news}${id}/`;

/** Menu in the order of the old site. */
export const nav: Record<Lang, { key: PageKey; label: string }[]> = {
  pl: [
    { key: "about", label: "O nas" },
    { key: "method", label: "Metoda" },
    { key: "food", label: "Żywienie" },
    { key: "fees", label: "Opłaty" },
    { key: "day", label: "Rozkład dnia" },
    { key: "gallery", label: "Galeria" },
    { key: "news", label: "Aktualności" },
    { key: "contact", label: "Kontakt" },
  ],
  en: [
    { key: "about", label: "About us" },
    { key: "method", label: "Teaching" },
    { key: "food", label: "Meals" },
    { key: "fees", label: "Fees" },
    { key: "day", label: "Our day" },
    { key: "gallery", label: "Gallery" },
    { key: "news", label: "News" },
    { key: "contact", label: "Contact" },
  ],
};

export const ui = {
  pl: {
    htmlLang: "pl",
    locale: "pl_PL",
    siteTitle: "ABC Play & Learn – przedszkole anglojęzyczne, Warszawa, Genewska 27",
    siteDescription:
      "Niepubliczne przedszkole anglojęzyczne na Saskiej Kępie. Angielski przez cały dzień, cztery posiłki gotowane na miejscu, opieka 7:30–18:00. Warszawa, ul. Genewska 27.",
    skip: "Przejdź do treści",
    menu: "Menu",
    closeMenu: "Zamknij menu",
    otherLang: "EN",
    otherLangLabel: "English version",
    call: "Zadzwoń",
    write: "Napisz",
    stickyNav: "Menu (przypięte)",
    concept: "Koncepcja nowej strony przygotowana przez WebfixCX. To nie jest oficjalna strona przedszkola ABC Play & Learn.",
    homeLabel: "ABC Play & Learn – strona główna",
    prev: "Poprzednie zdjęcie",
    next: "Następne zdjęcie",
    close: "Zamknij",
    photo: "Zdjęcie",
    of: "z",
    readMore: "Czytaj dalej",
    allPosts: "Wszystkie wpisy",
    backToNews: "Wszystkie aktualności",
    backHome: "Strona główna",
    seeGallery: "Zobacz całą galerię",
    galleryAll: "Wszystkie",
    photos: "zdjęć",
    postPhotos: "Zdjęcia",
    newer: "Nowszy wpis",
    older: "Starszy wpis",
    showMap: "Pokaż mapę",
    mapNote: "Mapa Google załaduje się dopiero po kliknięciu.",
    openMaps: "Otwórz w Mapach Google",
    footerAbout: "Niepubliczne przedszkole anglojęzyczne na Saskiej Kępie. Angielski przez cały dzień, rodzinna atmosfera i dużo zabawy.",
    footerContact: "Kontakt",
    footerFollow: "Obserwuj nas",
    rights: "Wszelkie prawa zastrzeżone.",
    notFoundTitle: "Nie ma takiej strony",
    notFoundText: "Może ta strona przeniosła się w inne miejsce. Zajrzyj na stronę główną albo do aktualności.",
    dateLocale: "pl-PL",
  },
  en: {
    htmlLang: "en",
    locale: "en_GB",
    siteTitle: "ABC Play & Learn – English-speaking kindergarten in Warsaw, Genewska 27",
    siteDescription:
      "Private English-speaking kindergarten in Saska Kępa, Warsaw. English all day long, four meals cooked on site, open 7:30–18:00. Genewska 27.",
    skip: "Skip to content",
    menu: "Menu",
    closeMenu: "Close menu",
    otherLang: "PL",
    otherLangLabel: "Wersja polska",
    call: "Call us",
    write: "Email us",
    stickyNav: "Menu (pinned)",
    concept: "Website redesign concept by WebfixCX. This is not the official website of ABC Play & Learn.",
    homeLabel: "ABC Play & Learn – home page",
    prev: "Previous photo",
    next: "Next photo",
    close: "Close",
    photo: "Photo",
    of: "of",
    readMore: "Read more",
    allPosts: "All posts",
    backToNews: "All news",
    backHome: "Home page",
    seeGallery: "See the whole gallery",
    galleryAll: "All",
    photos: "photos",
    postPhotos: "Photos",
    newer: "Newer post",
    older: "Older post",
    showMap: "Show map",
    mapNote: "Google Maps loads only after you click.",
    openMaps: "Open in Google Maps",
    footerAbout: "Private English-speaking kindergarten in Saska Kępa, Warsaw. English all day long, a family atmosphere and lots of play.",
    footerContact: "Contact",
    footerFollow: "Follow us",
    rights: "All rights reserved.",
    notFoundTitle: "Page not found",
    notFoundText: "This page may have moved. Try the home page or our news.",
    dateLocale: "en-GB",
  },
} as const;

// ---------------------------------------------------------------- home page
export const home = {
  pl: {
    eyebrow: "Niepubliczne przedszkole anglojęzyczne",
    title: "Anglojęzyczne przedszkole na Saskiej Kępie",
    lead: "Dzieci od 3 do 6 lat poznają angielski tak, jak poznają świat: w zabawie, przy stole i na spacerze. Rodzinna atmosfera, cztery posiłki gotowane na miejscu i dużo czasu na świeżym powietrzu.",
    where: "ul. Genewska 27, Warszawa",
    when: "pon.–pt. 7:30–18:00",
    facts: [
      { title: "Angielski cały dzień", text: "Nauczycielki mówią do dzieci po angielsku w codziennych sytuacjach. Obok pracują nauczyciele znający polski.", page: "method", link: "Metoda nauczania" },
      { title: "4 posiłki dziennie", text: "Gotowane na miejscu, porcje bez limitu, owoce między śniadaniem a obiadem. Uwzględniamy diety.", page: "food", link: "Jadłospis" },
      { title: "Otwarte 7:30–18:00", text: "Przez 12 miesięcy w roku. Klubiki popołudniowe i wycieczki są w cenie czesnego.", page: "day", link: "Rozkład dnia" },
    ] as { title: string; text: string; page: PageKey; link: string }[],
    welcome: {
      title: "Witamy w ABC Play & Learn",
      text: [
        "Każde małe dziecko ma niezwykły dar: wrodzoną zdolność do nauczenia się języków, które je otaczają. U nas angielski towarzyszy dzieciom przez cały dzień, w nauce, w zabawie i przy stole.",
        "Obok nauczycielek anglojęzycznych pracują nauczyciele znający polski, zawsze uśmiechnięci i gotowi do pomocy. Słoneczne sale, kolorowe mebelki i dużo zabawek w zasięgu ręki.",
      ],
      more: "Więcej o nas",
    },
    visit: {
      title: "Zapraszamy na wizytę",
      text: "Zadzwoń albo napisz, a umówimy się na spotkanie. Pokażemy sale i ogródek, opowiemy, jak wygląda dzień w przedszkolu.",
    },
    about: {
      title: "O nas",
      paragraphs: [
        "Każde małe dziecko posiada niezwykły dar – wrodzoną zdolność do nauczenia się języków, które je otaczają. Od nas, dorosłych, zależy, czy podarujemy mu szansę na wykorzystanie tych zdolności, wprowadzając je w świat innych dźwięków i znaczeń niczym w zaczarowaną księgę.",
        "Nasze przedszkole jest przedszkolem anglojęzycznym: dzieci mają kontakt z angielskim przez cały dzień. W zwyczajnych sytuacjach, w nauce i w zabawie, nauczycielki zwracają się do nich po angielsku. Obok nauczycieli anglojęzycznych pracują nauczyciele znający język polski, zawsze uśmiechnięci i gotowi do pomocy.",
        "Słoneczne, przestronne sale mają kolorowe mebelki i bogate zestawy zabawek i materiałów, ułożone na wysokości wzroku i w zasięgu ręki. Po obiedzie maluszki odpoczywają na leżaczkach w przytulnej sypialni, a starsze dzieci wyciszają się przy bajkach i opowiadaniach.",
      ],
      quote: "Praca z dziećmi jest naszą pasją. Czy jest coś piękniejszego niż uśmiech dziecka?",
    },
    method: {
      title: "Metoda nauczania",
      intro: "Nie skupiamy się wyłącznie na angielskim. Dbamy o pełny rozwój dziecka: intelektualny, społeczny, emocjonalny i fizyczny. Dużo czasu poświęcamy na pracę indywidualną, a jednym z naszych głównych celów jest bardzo dobre przygotowanie do szkoły.",
      programsTitle: "Z jakich programów korzystamy",
      programs: [
        { name: "„Rośnij z Didasko”", text: "Program zgodny z podstawą programową wychowania przedszkolnego." },
        { name: "Dziecięca matematyka", text: "Program prof. Edyty Gruszczyk-Kolczyńskiej." },
        { name: "Pedagogika zabawy Klanza", text: "Zabawy, które uczą współpracy, tolerancji i szacunku dla innych." },
        { name: "Metoda Dobrego Startu", text: "Elementy metody prof. Marty Bogdanowicz." },
      ],
      natureTitle: "Przyroda z bliska",
      nature: "Cykl zajęć przyrodniczych i wycieczki po bliższej i dalszej okolicy: obserwujemy, działamy i eksperymentujemy. Na przykład sprawdzamy, czy biały śnieg jest naprawdę czysty.",
      clubsTitle: "Klubiki popołudniowe (w cenie czesnego)",
      clubs: ["plastyczny", "teatralny", "kulinarny", "przyrodniczy"],
    },
    day: {
      title: "Rozkład dnia",
      intro: "Stały rytm dnia daje dzieciom poczucie bezpieczeństwa. Tak wygląda zwykły dzień w każdej z grup.",
      tabs: ["Dzieci 3–4 lata", "Dzieci 5–6 lat"],
    },
    food: {
      title: "Żywienie",
      text: [
        "Codzienne menu obejmuje cztery posiłki: śniadanie, obiad, podwieczorek i drugi podwieczorek. Porcje są nielimitowane, a między śniadaniem a obiadem zawsze podajemy świeże owoce.",
        "Dzieci mają stały dostęp do wody i innych napojów. Wychodzimy naprzeciw indywidualnym potrzebom i przygotowujemy diety dla dzieci z alergiami.",
      ],
      menuTitle: "Przykładowy jadłospis",
      menuDownload: "Pobierz jadłospis (.doc)",
    },
    fees: {
      title: "Opłaty",
      cards: [
        { label: "Wpisowe", amount: "1000 zł", note: "jednorazowo, przy podpisaniu umowy" },
        { label: "Czesne", amount: "1950 zł", note: "miesięcznie, przez 12 miesięcy w roku" },
        { label: "Wyżywienie", amount: "27 zł", note: "dziennie" },
      ],
      includedTitle: "Czesne obejmuje",
      included: [
        "pobyt dziecka w przedszkolu w godzinach 7:30–18:00",
        "zajęcia programowe w języku angielskim: rozwój mowy i przygotowanie do pisania, matematyka, przyroda, zajęcia muzyczno-ruchowe, gimnastyka, plastyka, ćwiczenia percepcyjno-motoryczne",
        "klasę „0” w języku angielskim i polskim",
        "rytmikę",
        "wycieczki programowe",
        "teatrzyki i pokazy artystyczne",
        "pracę indywidualną z dziećmi",
        "klubiki popołudniowe",
      ],
      extraTitle: "Dodatkowo płatne, dla chętnych",
      extra: "logopeda (1 zł/min)",
    },
    gallery: { title: "Galeria", intro: "Wycieczki, eksperymenty, teatrzyki i zwykłe dni w przedszkolu." },
    news: { title: "Aktualności", intro: "Co u nas słychać: zajęcia, wycieczki i przedstawienia." },
    contactSection: {
      title: "Kontakt",
      intro: "Chętnie opowiemy o przedszkolu i umówimy się na wizytę. Najszybciej złapiesz nas telefonicznie.",
      address: "Adres",
      phone: "Telefon",
      email: "E-mail",
      hours: "Godziny otwarcia",
      hoursValue: "poniedziałek–piątek, 7:30–18:00",
    },
  },
  en: {
    eyebrow: "Private English-speaking kindergarten",
    title: "English-speaking kindergarten in Saska Kępa",
    lead: "Children aged 3 to 6 learn English the way they learn about the world: through play, at the table and on walks. A family atmosphere, four meals cooked on site and plenty of time outdoors.",
    where: "Genewska 27, Warsaw",
    when: "Mon–Fri 7:30–18:00",
    facts: [
      { title: "English all day", text: "Our teachers speak English to the children in everyday situations, with Polish-speaking teachers alongside them.", page: "method", link: "How we teach" },
      { title: "4 meals a day", text: "Cooked on site, unlimited portions, fresh fruit between breakfast and lunch. Special diets welcome.", page: "food", link: "Sample menu" },
      { title: "Open 7:30–18:00", text: "12 months a year. Afternoon clubs and trips are included in the monthly fee.", page: "day", link: "Our day" },
    ] as { title: string; text: string; page: PageKey; link: string }[],
    welcome: {
      title: "Welcome to ABC Play & Learn",
      text: [
        "Every young child has an amazing gift: a natural ability to learn the languages around them. With us, children hear English all day long, while learning, playing and eating together.",
        "Polish-speaking teachers work alongside our English-speaking teachers, always smiling and ready to help. Sunny rooms, colourful furniture and plenty of toys within easy reach.",
      ],
      more: "More about us",
    },
    visit: {
      title: "Come and visit us",
      text: "Call or email us to arrange a visit. We will show you our rooms and garden and tell you what a day at the kindergarten looks like.",
    },
    about: {
      title: "About us",
      paragraphs: [
        "Every young child has an amazing gift: a natural ability to learn the languages around them. It is up to us adults to give them the chance to use it, opening a world of new sounds and meanings like a magic book.",
        "Ours is an English-speaking kindergarten, so children are surrounded by English all day long. In everyday situations, while learning and playing, our teachers speak to them in English. Polish-speaking teachers work alongside them, always smiling and ready to help.",
        "Our sunny, spacious rooms are filled with colourful furniture, toys and learning materials, all at a child's eye level and within easy reach. After lunch the little ones rest on cosy beds in the nap room, while older children unwind with stories.",
      ],
      quote: "Working with children is our passion. Is there anything more beautiful than a child's smile?",
    },
    method: {
      title: "How we teach",
      intro: "We do not focus on English alone. We look after every part of a child's development: intellectual, social, emotional and physical. We spend a lot of time working with each child individually, and preparing children well for school is one of our main goals.",
      programsTitle: "Programmes we use",
      programs: [
        { name: "“Rośnij z Didasko”", text: "A programme based on the Polish national preschool curriculum." },
        { name: "Children's Mathematics", text: "The programme of Prof. Edyta Gruszczyk-Kolczyńska." },
        { name: "Klanza play pedagogy", text: "Games that teach cooperation, tolerance and respect for others." },
        { name: "Good Start Method", text: "Elements of Prof. Marta Bogdanowicz's method." },
      ],
      natureTitle: "Nature up close",
      nature: "A series of nature classes and trips around the neighbourhood and further afield: we observe, explore and experiment. For example, we check whether white snow is really clean.",
      clubsTitle: "Afternoon clubs (included in the fee)",
      clubs: ["arts & crafts", "theatre", "cooking", "nature"],
    },
    day: {
      title: "Our day",
      intro: "A steady daily rhythm makes children feel safe. This is what an ordinary day looks like in each group.",
      tabs: ["Ages 3–4", "Ages 5–6"],
    },
    food: {
      title: "Meals",
      text: [
        "Our daily menu includes four meals: breakfast, lunch, afternoon snack and a second snack. Portions are unlimited, and we always serve fresh fruit between breakfast and lunch.",
        "Children always have access to water and other drinks. We cater for individual needs and prepare special diets for children with allergies.",
      ],
      menuTitle: "Sample weekly menu",
      menuDownload: "Download the menu (.doc, in Polish)",
    },
    fees: {
      title: "Fees",
      cards: [
        { label: "Registration", amount: "1000 zł", note: "one-off, when signing the agreement" },
        { label: "Monthly fee", amount: "1950 zł", note: "per month, paid 12 months a year" },
        { label: "Meals", amount: "27 zł", note: "per day" },
      ],
      includedTitle: "The monthly fee includes",
      included: [
        "care from 7:30 to 18:00",
        "curriculum classes in English: speech and pre-writing, maths, nature, music and movement, gym, arts and crafts, perception and motor skills",
        "the pre-school year (“klasa 0”) in English and Polish",
        "rhythmics",
        "educational trips",
        "theatre shows and performances",
        "individual work with each child",
        "afternoon clubs",
      ],
      extraTitle: "Optional, paid separately",
      extra: "speech therapist (1 zł/min)",
    },
    gallery: { title: "Gallery", intro: "Trips, experiments, theatre shows and ordinary days at the kindergarten." },
    news: { title: "News", intro: "What we have been up to: classes, trips and performances." },
    contactSection: {
      title: "Contact",
      intro: "We are happy to tell you more about the kindergarten and arrange a visit. Phone is the quickest way to reach us.",
      address: "Address",
      phone: "Phone",
      email: "Email",
      hours: "Opening hours",
      hoursValue: "Monday–Friday, 7:30–18:00",
    },
  },
};

// ---------------------------------------------------------------- daily schedule
type Slot = { time: string; title: string; text?: string; meal?: boolean };

export const schedule: Record<Lang, Slot[][]> = {
  pl: [
    [
      { time: "7:30–8:30", title: "Schodzenie się dzieci", text: "Zabawy dowolne w kącikach zainteresowań" },
      { time: "8:30–9:00", title: "I zajęcia dydaktyczne", text: "Gry i zabawy ruchowe, zabawy dydaktyczne, ćwiczenia percepcyjno-motoryczne, praca indywidualna" },
      { time: "9:00–9:30", title: "Śniadanie", text: "Mycie zębów i rączek", meal: true },
      { time: "9:30–10:00", title: "II zajęcia dydaktyczne (główne)", text: "Matematyka, przyroda, plastyka, zabawy muzyczno-ruchowe, zajęcia językowe" },
      { time: "10:00–10:30", title: "Zabawy w sali", text: "Inspirowane przez dzieci i kierowane przez nauczyciela" },
      { time: "10:30–11:30", title: "Podwórko lub spacer", text: "W razie niepogody zabawy w sali" },
      { time: "11:35–11:50", title: "Powrót do przedszkola", text: "Przygotowanie do obiadu" },
      { time: "11:50–12:30", title: "Obiad", text: "Przebieranie się w piżamki", meal: true },
      { time: "12:30–14:45", title: "Odpoczynek i sen" },
      { time: "14:45–15:00", title: "Przebieranie się", text: "Czynności higieniczne" },
      { time: "15:00–15:30", title: "Podwieczorek", meal: true },
      { time: "15:30–16:00", title: "III zajęcia dydaktyczne", text: "Gry i zabawy kierowane przez nauczyciela" },
      { time: "16:00–17:15", title: "Zabawy dowolne", text: "Wiosną, latem i jesienią w ogródku, praca indywidualna" },
      { time: "17:15–17:30", title: "II podwieczorek", meal: true },
      { time: "17:30–18:00", title: "Zabawy wybrane przez dzieci" },
    ],
    [
      { time: "7:30–8:30", title: "Schodzenie się dzieci", text: "Zabawy dowolne w kącikach zainteresowań" },
      { time: "8:30–9:00", title: "I zajęcia dydaktyczne", text: "Gry i zabawy ruchowe, zabawy dydaktyczne, ćwiczenia percepcyjno-motoryczne, praca indywidualna" },
      { time: "9:00–9:30", title: "Śniadanie", text: "Mycie zębów i rączek", meal: true },
      { time: "9:30–11:15", title: "II zajęcia dydaktyczne (główne)", text: "Zajęcia językowe, matematyka, przyroda, plastyka, zabawy muzyczno-ruchowe, teatrzyki i pokazy" },
      { time: "11:15–12:00", title: "Zabawy tematyczne i dowolne w sali" },
      { time: "12:00–12:30", title: "Obiad", text: "Czynności higieniczne", meal: true },
      { time: "12:30–14:00", title: "Zabawy na świeżym powietrzu" },
      { time: "14:00–15:00", title: "III zajęcia dydaktyczne", text: "Gry kierowane, praca indywidualna, konstrukcje i eksperymenty" },
      { time: "15:00–15:15", title: "Podwieczorek", meal: true },
      { time: "15:15–17:15", title: "Zajęcia dodatkowe i klubiki", text: "Zabawy dowolne, wiosną, latem i jesienią w ogródku" },
      { time: "17:15–17:30", title: "II podwieczorek", meal: true },
      { time: "17:30–18:00", title: "Zabawy dowolne" },
    ],
  ],
  en: [
    [
      { time: "7:30–8:30", title: "Arrival", text: "Free play in activity corners" },
      { time: "8:30–9:00", title: "First lesson", text: "Movement games, learning games, perception and motor skills, individual work" },
      { time: "9:00–9:30", title: "Breakfast", text: "Brushing teeth and washing hands", meal: true },
      { time: "9:30–10:00", title: "Main lesson", text: "Maths, nature, arts and crafts, music and movement, language" },
      { time: "10:00–10:30", title: "Indoor play", text: "Led by the children, guided by the teacher" },
      { time: "10:30–11:30", title: "Garden or walk", text: "Indoor play when the weather is bad" },
      { time: "11:35–11:50", title: "Back inside", text: "Getting ready for lunch" },
      { time: "11:50–12:30", title: "Lunch", text: "Changing into pyjamas", meal: true },
      { time: "12:30–14:45", title: "Rest and nap" },
      { time: "14:45–15:00", title: "Getting dressed", text: "Washing up" },
      { time: "15:00–15:30", title: "Afternoon snack", meal: true },
      { time: "15:30–16:00", title: "Third lesson", text: "Games guided by the teacher" },
      { time: "16:00–17:15", title: "Free play", text: "In the garden in spring, summer and autumn; individual work" },
      { time: "17:15–17:30", title: "Second snack", meal: true },
      { time: "17:30–18:00", title: "Children's choice play" },
    ],
    [
      { time: "7:30–8:30", title: "Arrival", text: "Free play in activity corners" },
      { time: "8:30–9:00", title: "First lesson", text: "Movement games, learning games, perception and motor skills, individual work" },
      { time: "9:00–9:30", title: "Breakfast", text: "Brushing teeth and washing hands", meal: true },
      { time: "9:30–11:15", title: "Main lessons", text: "Language, maths, nature, arts and crafts, music and movement, theatre and shows" },
      { time: "11:15–12:00", title: "Theme play and free play indoors" },
      { time: "12:00–12:30", title: "Lunch", text: "Washing up", meal: true },
      { time: "12:30–14:00", title: "Outdoor play" },
      { time: "14:00–15:00", title: "Third lesson", text: "Guided games, individual work, building and experiments" },
      { time: "15:00–15:15", title: "Afternoon snack", meal: true },
      { time: "15:15–17:15", title: "Clubs and extra activities", text: "Free play, in the garden in spring, summer and autumn" },
      { time: "17:15–17:30", title: "Second snack", meal: true },
      { time: "17:30–18:00", title: "Free play" },
    ],
  ],
};

// ---------------------------------------------------------------- sample menu (from the old site, 2019)
export const menu = {
  pl: {
    days: ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek"],
    meals: ["Śniadanie", "Owoce", "Obiad", "Podwieczorek", "II podwieczorek"],
    rows: [
      [
        "Kasza manna, sok malinowy, pieczywo mieszane, masło, ser żółty, wędlina, serek naturalny, ogórek, pomidor, herbatka z cytryną",
        "Jabłka, banany, gruszki, mandarynki",
        "Zupa krupnik, kotlet schabowy, ziemniaki gotowane, surówka z warzyw, kompot wieloowocowy",
        "Naleśniki, serek waniliowy, dżem, herbata z cytryną",
        "Pieczywo mieszane, masło, sałata, wędlina, ser żółty, ogórek, papryka",
      ],
      [
        "Kakao, pieczywo mieszane, masło, ser żółty, dżem, wędlina, ogórek, jajko na twardo, majonez, szczypiorek",
        "Jabłka, banany, gruszki, mandarynki",
        "Barszcz ukraiński, kotlet mielony, ziemniaki puree, buraczki gotowane, kompot",
        "Jabłka duszone z cynamonem, ryż, herbatka z cytryną",
        "Pieczywo mieszane, masło, sałata, wędlina, ser żółty, ogórek, papryka",
      ],
      [
        "Płatki kukurydziane, mleko, pieczywo mieszane, twarożek naturalny, dżem, masło, wędlina, ogórek świeży, herbata",
        "Jabłka, banany, gruszki, mandarynki",
        "Rosół z makaronem, kotlet de volaille, ryż biały, surówka z marchewki, kompot",
        "Chałka drożdżowa, budyń śmietankowy, herbatka z cytryną",
        "Pieczywo mieszane, masło, sałata, wędlina, ser żółty, ogórek, papryka",
      ],
      [
        "Zupa mleczna z kluseczkami, pieczywo mieszane, serek naturalny, masło, wędlina, pomidor, ogórek świeży, papryka, herbata",
        "Jabłka, banany, gruszki, mandarynki",
        "Zupa szczawiowa z jajkiem, krokiety z mięsem, kompot wieloowocowy",
        "Makaron z pesto i kurczakiem, herbatka",
        "Pieczywo mieszane, masło, sałata, wędlina, ser żółty, ogórek, papryka",
      ],
      [
        "Płatki miodowe, mleko, bułka śniadaniowa, masło, wędlina, ser żółty, serek naturalny, papryka, ogórek świeży, herbatka z cytryną",
        "Jabłka, banany, gruszki, mandarynki",
        "Żurek, mintaj panierowany, ziemniaki gotowane, koperek, surówka z kapusty kiszonej z jabłkiem i marchewką, kompot wieloowocowy",
        "Kasza jaglana z owocami, kisiel owocowy",
        "Pieczywo mieszane, masło, sałata, wędlina, ser żółty, ogórek, papryka",
      ],
    ],
  },
  en: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    meals: ["Breakfast", "Fruit", "Lunch", "Afternoon snack", "Second snack"],
    rows: [
      [
        "Semolina, raspberry juice, mixed bread, butter, cheese, cold meat, cream cheese, cucumber, tomato, tea with lemon",
        "Apples, bananas, pears, tangerines",
        "Barley soup (krupnik), pork cutlet, boiled potatoes, vegetable salad, fruit compote",
        "Pancakes, vanilla cream cheese, jam, tea with lemon",
        "Mixed bread, butter, lettuce, cold meat, cheese, cucumber, pepper",
      ],
      [
        "Cocoa, mixed bread, butter, cheese, jam, cold meat, cucumber, hard-boiled egg, mayonnaise, chives",
        "Apples, bananas, pears, tangerines",
        "Ukrainian borscht, meatball cutlet, mashed potatoes, boiled beetroot, compote",
        "Stewed apples with cinnamon, rice, tea with lemon",
        "Mixed bread, butter, lettuce, cold meat, cheese, cucumber, pepper",
      ],
      [
        "Cornflakes, milk, mixed bread, cottage cheese, jam, butter, cold meat, fresh cucumber, tea",
        "Apples, bananas, pears, tangerines",
        "Chicken broth with noodles, chicken Kiev, white rice, carrot salad, compote",
        "Sweet bread (chałka), vanilla pudding, tea with lemon",
        "Mixed bread, butter, lettuce, cold meat, cheese, cucumber, pepper",
      ],
      [
        "Milk soup with dumplings, mixed bread, cream cheese, butter, cold meat, tomato, fresh cucumber, pepper, tea",
        "Apples, bananas, pears, tangerines",
        "Sorrel soup with egg, meat croquettes, fruit compote",
        "Pasta with pesto and chicken, tea",
        "Mixed bread, butter, lettuce, cold meat, cheese, cucumber, pepper",
      ],
      [
        "Honey cereal, milk, bread roll, butter, cold meat, cheese, cream cheese, pepper, fresh cucumber, tea with lemon",
        "Apples, bananas, pears, tangerines",
        "Sour rye soup (żurek), breaded pollock, boiled potatoes, dill, sauerkraut salad with apple and carrot, fruit compote",
        "Millet with fruit, fruit jelly (kisiel)",
        "Mixed bread, butter, lettuce, cold meat, cheese, cucumber, pepper",
      ],
    ],
  },
};

// Photos (from the old gallery) used on the home page. Index = position in gallery.json "everyday-life".
export const heroPhotos = [2, 13, 17, 11, 59];
export const galleryTeaser = [3, 6, 12, 26, 16, 27, 46, 51];
