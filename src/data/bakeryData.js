export const BAKERY_IMAGES = {
  heroBg: 'https://framerusercontent.com/images/nsfCNkgTea0J6GGSqSCDF3YfEE.jpg?width=1800&height=1200',
  heroRollBack: 'https://framerusercontent.com/images/qjkBMk9Mjd1Dzdqb9iz2KrLCoqc.png?width=1536&height=1024',
  heroRollFront: 'https://framerusercontent.com/images/DKxPzmUWfMjs9TivT2iizDJTtA.png?width=1536&height=1024',
  featuredFavorite: 'https://framerusercontent.com/images/cAFppD70ETwbBivlhPvAm9RxbA.jpg?width=1400&height=933',
  aboutPreview: 'https://framerusercontent.com/images/ed2Q6vGjlG3jPzRmsCojAum4nQ.jpg?width=1200&height=1800',
  craftExperience: 'https://framerusercontent.com/images/vd7xTmMpf1WuuVirh06qOCvD7M.jpg?width=1400&height=933',
  supportHighlight: 'https://framerusercontent.com/images/9veAfLg1H10DkdMSYALDzEqnKuU.jpg?width=1400&height=933',
  aboutHero: 'https://framerusercontent.com/images/FJ2Yp1FywxSpeiRDu1FzywxqGw.jpg?width=1400&height=933',
  aboutCrew: 'https://framerusercontent.com/images/Fw1cE683PY28PND2o3obLcEpTqg.jpg?width=1400&height=933',
  teamHero: 'https://framerusercontent.com/images/NeoCtXoMUaPDw1Rc5ZtrOXiPGGo.jpg?width=1400&height=933',
  contactForm: 'https://framerusercontent.com/images/wFD5dEmMnf37fpkVcP3aM1fROgM.jpg?width=1400&height=1750',
  contactVisit: 'https://framerusercontent.com/images/JGLQD7gaM5UFIXRchKrL4mNQeGw.jpg?width=1400&height=2100',
  cakesHero: 'https://framerusercontent.com/images/aDQwHNmAbPm5cRtXpispFjbWs6E.jpg?width=1400&height=933',
  cakesSpread: 'https://framerusercontent.com/images/jlebu6kbto6UyFFJXEyRudMuWg.jpg?width=1400&height=933',
  journalHero: 'https://framerusercontent.com/images/ytVKCFJ9kTRwvXN6TtVazbP0qjk.jpg?width=1400&height=933',
  journalCoffee: 'https://framerusercontent.com/images/81KjztRiWkp7TNW6Yo52AOeQJE.jpg?width=1400&height=933',
  journalMorning: 'https://framerusercontent.com/images/QDkDL3bupitc8upXd4lcK8MKo.jpg?width=1400&height=933',
};

export const CATEGORIES = [
  {
    id: 'coffee',
    image: 'https://framerusercontent.com/images/X3vj1qG3duUy2d8GMYU45Tbo.jpg?width=1400&height=2100',
    title: { en: 'Coffee', sq: 'Kafe' },
    description: {
      en: 'Smooth, bold and brewed to brighten your day.',
      sq: 'E butë, e pasur dhe e përgatitur për t’ju zbukuruar ditën.',
    },
  },
  {
    id: 'pastries',
    image: 'https://framerusercontent.com/images/cNBZFVt7W5xhpVZ8lIi1hWbpa8.jpg?width=1400&height=2100',
    title: { en: 'Pastries', sq: 'Pastiçeri' },
    description: {
      en: 'Golden layers, delicate crumbs and fresh-baked comfort.',
      sq: 'Shtresa të arta, brumë delikat dhe ngrohtësi e sapopjekur.',
    },
  },
  {
    id: 'sweets',
    image: 'https://framerusercontent.com/images/k3JOy96hgBF7YIFb6Q0KODSwag.jpg?width=1400&height=1870',
    title: { en: 'Cakes & Sweets', sq: 'Torta & Ëmbëlsira' },
    description: {
      en: 'Little celebrations, made one slice at a time.',
      sq: 'Festa të vogla, të krijuara fetë pas fete me dashuri.',
    },
  },
];

export const MENU_PRODUCTS = [
  {
    slug: 'butter-croissant',
    category: 'pastries',
    featured: true,
    price: 3.5,
    rating: 4.9,
    images: [
      'https://framerusercontent.com/images/PkPNvyIkhl5S9IhmUL1KmxFBk.jpg?width=1400&height=1612',
      'https://framerusercontent.com/images/Tbn45GnJxmeGLkNNUfgXVjMTau8.jpg?width=1400&height=934',
      'https://framerusercontent.com/images/ytVKCFJ9kTRwvXN6TtVazbP0qjk.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/I0qDEIRhY5YX96xNe61WlwF0MhI.jpg?width=1400&height=1867',
    ],
    name: { en: 'Butter Croissant', sq: 'Kroasant me Gjalpë' },
    shortDesc: {
      en: 'Crisp, golden layers with a soft buttery center.',
      sq: 'Shtresa krokante e të arta me zemër të butë gjalpi.',
    },
    fullIntro: {
      en: 'A classic for a reason. Our butter croissant is baked until beautifully golden, with delicate crisp layers and a soft, buttery center.',
      sq: 'Një klasik me arsye. Kroasanti ynë me gjalpë piqet derisa merr ngjyrë të artë, me shtresa krokante dhe qendër të butë e aromatike.',
    },
    storyHeading: {
      en: 'Layers worth slowing down for.',
      sq: 'Shtresa që meritojnë të shijohen ngadalë.',
    },
    storyBody: {
      en: 'Made with carefully prepared dough and cultured European butter, each croissant is folded, rested and baked for a crisp outside and tender center. Enjoy it on its own or pair it with your favorite coffee.',
      sq: 'Përgatitur me brumë të palosur me kujdes dhe gjalpë cilësor, çdo kroasant piqet çdo mëngjes për një kore krokante dhe zemër të lehtë.',
    },
    availability: { en: 'Baked fresh daily at 7:00 AM', sq: 'Piqet freskët çdo ditë në 07:00' },
    allergen: {
      en: 'Contains wheat, milk and may contain traces of nuts.',
      sq: 'Përmban grurë, qumësht dhe mund të ketë gjurmë arrorësh.',
    },
    details: {
      ingredients: {
        en: 'Stone-milled wheat flour, cultured butter, fresh milk, yeast, sugar and sea salt.',
        sq: 'Miell gruri, gjalpë i freskët, qumësht, maja natyrale, sheqer dhe kripë deti.',
      },
      serving: {
        en: 'Best enjoyed fresh from the tray. Warm gently for 2 minutes if desired.',
        sq: 'Shijohet më së miri i freskët. Ngroheni lehtë për 2 minuta sipas dëshirës.',
      },
      dietary: {
        en: 'Vegetarian-friendly recipe; contains gluten and dairy.',
        sq: 'I përshtatshëm për vegjetarianë; përmban gluten dhe bulmet.',
      },
      storage: {
        en: 'Store covered and enjoy the same day for peak crispness.',
        sq: 'Ruajeni të mbuluar dhe konsumojeni brenda ditës për shije maksimale.',
      },
    },
    review: {
      quote: {
        en: '“Flaky, buttery and perfectly baked. I always get one with my morning coffee.”',
        sq: '“Krokant, plot gjalpë dhe i pjekur në perfeksion. E marr çdo mëngjes me kafen time.”',
      },
      author: 'Arta L.',
    },
  },
  {
    slug: 'cinnamon-roll',
    category: 'pastries',
    featured: true,
    price: 4.25,
    rating: 4.9,
    images: [
      'https://framerusercontent.com/images/zXPoUdRnonF8KnrxK3tVOTGSI.jpg?width=1400&height=1960',
      'https://framerusercontent.com/images/kjVB51yVmuUXpkSFz49sgIbFLjU.jpg?width=1400&height=2097',
      'https://framerusercontent.com/images/QDkDL3bupitc8upXd4lcK8MKo.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/PkPNvyIkhl5S9IhmUL1KmxFBk.jpg?width=1400&height=1612',
    ],
    name: { en: 'Cinnamon Roll', sq: 'Role me Kanellë' },
    shortDesc: {
      en: 'Soft dough swirled with cinnamon and finished with vanilla glaze.',
      sq: 'Brumë i butë me kanellë dhe glazurë vaniljeje.',
    },
    fullIntro: {
      en: 'Soft, generous and warmly spiced. Our cinnamon roll is finished with a smooth vanilla bean glaze while still warm from the oven.',
      sq: 'E butë, e bollshme dhe plot aromë. Rolja jonë me kanellë spërkatet me glazurë vaniljeje sa del nga furra.',
    },
    storyHeading: {
      en: 'One swirl and you’re home.',
      sq: 'Një rrotullim dhe ndiheni si në shtëpi.',
    },
    storyBody: {
      en: 'We roll tender brioche dough with brown sugar and Ceylon cinnamon, give it time to rise slowly, and bake until pillowy soft.',
      sq: 'Brumin e butë briosh e mbushim me sheqer kaf dhe kanellë, e lëmë të vijë ngadalë dhe e pjekim derisa të bëhet si pambuk.',
    },
    availability: { en: 'Warm batches throughout the morning', sq: 'Pjekje të ngrohta gjatë gjithë mëngjesit' },
    allergen: {
      en: 'Contains wheat, milk and egg.',
      sq: 'Përmban grurë, qumësht dhe vezë.',
    },
    details: {
      ingredients: {
        en: 'Wheat flour, butter, milk, brown sugar, Ceylon cinnamon, egg, vanilla bean and sea salt.',
        sq: 'Miell gruri, gjalpë, qumësht, sheqer kaf, kanellë, vezë, vanilje dhe kripë.',
      },
      serving: { en: 'Best enjoyed slightly warm.', sq: 'Shijohet më së miri e ngrohtë.' },
      dietary: {
        en: 'Vegetarian-friendly; contains gluten, dairy and egg.',
        sq: 'Vegjetariane; përmban gluten, bulmet dhe vezë.',
      },
      storage: {
        en: 'Keep covered and warm for 15 seconds the next day.',
        sq: 'Ruajeni të mbuluar dhe ngroheni lehtë të nesërmen.',
      },
    },
    review: {
      quote: {
        en: '“Soft in the middle and just sweet enough. Completely unreal.”',
        sq: '“E butë në mes dhe e ëmbël sa duhet. Thjesht fantastike.”',
      },
      author: 'Daniel M.',
    },
  },
  {
    slug: 'classic-chocolate-cookie',
    category: 'sweets',
    featured: true,
    price: 2.75,
    rating: 4.9,
    images: [
      'https://framerusercontent.com/images/fZ95byoKpSb88MptYz258UjZPE.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/cZ5ToTgTZqKbiWk4JBF3D63U0.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/8WIDNSMjQP0ZsbZHi1egA760vE.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/klGPQ3qDkCrkkybA4H4BFDxu5D0.jpg?width=1400&height=1867',
    ],
    name: { en: 'Classic Chocolate Cookie', sq: 'Biskotë Klasike me Çokollatë' },
    shortDesc: {
      en: 'Crisp edges, a tender middle and generous chocolate chunks.',
      sq: 'Skaje krokante, zemër e butë dhe copa bujare çokollate.',
    },
    fullIntro: {
      en: 'Crisp at the edges, tender in the middle and loaded with generous chunks of dark Belgian chocolate.',
      sq: 'Krokante anash, e butë në qendër dhe plot copa çokollate të zezë.',
    },
    storyHeading: {
      en: 'The cookie you’ll come back for.',
      sq: 'Biskota për të cilën do të riktheheni.',
    },
    storyBody: {
      en: 'We chill our dough overnight for caramel depth, then bake in small trays so every cookie emerges with golden edges and melty chocolate pockets.',
      sq: 'Brumin e lëmë të pushojë për shije më të thellë dhe e pjekim në tava të vogla me çokollatë të shkrirë.',
    },
    availability: { en: 'Baked fresh every morning & afternoon', sq: 'Piqet freskët në mëngjes dhe pasdite' },
    allergen: {
      en: 'Contains wheat, milk, egg and soy.',
      sq: 'Përmban grurë, qumësht, vezë dhe sojë.',
    },
    details: {
      ingredients: {
        en: 'Wheat flour, brown butter, muscovado sugar, dark chocolate chunks, egg, vanilla and flaky salt.',
        sq: 'Miell gruri, gjalpë, sheqer kaf, çokollatë e zezë, vezë, vanilje dhe kripë deti.',
      },
      serving: { en: 'Delicious as is or warmed for 10 seconds.', sq: 'Shijohet menjëherë ose pak e ngrohur.' },
      dietary: {
        en: 'Vegetarian-friendly; contains gluten, dairy and egg.',
        sq: 'Vegjetariane; përmban gluten, bulmet dhe vezë.',
      },
      storage: { en: 'Store airtight for up to 3 days.', sq: 'Ruajeni të mbyllur mirë deri në 3 ditë.' },
    },
    review: {
      quote: {
        en: '“Warm, gooey and the perfect size. I never leave without one.”',
        sq: '“E ngrohtë, e shkrifët dhe madhësia ideale. Nuk dal kurrë pa marrë njërën.”',
      },
      author: 'Era C.',
    },
  },
  {
    slug: 'vanilla-berry-cake',
    category: 'sweets',
    featured: true,
    price: 6.5,
    rating: 5.0,
    images: [
      'https://framerusercontent.com/images/klGPQ3qDkCrkkybA4H4BFDxu5D0.jpg?width=1400&height=1867',
      'https://framerusercontent.com/images/B4NxrllANLGzUC1Bbly8tT7H6Fw.jpg?width=1400&height=2100',
      'https://framerusercontent.com/images/aDQwHNmAbPm5cRtXpispFjbWs6E.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/iPeF92t7H2SU0b3gV6khHhYgnG0.jpg?width=1400&height=933',
    ],
    name: { en: 'Vanilla Berry Cake', sq: 'Tortë me Vanilje dhe Fruta Pylli' },
    shortDesc: {
      en: 'Light vanilla sponge layered with berry cream.',
      sq: 'Pandispanjë e lehtë vaniljeje me krem frutash pylli.',
    },
    fullIntro: {
      en: 'Light, pretty and made for sharing. Soft vanilla sponge is layered with a fresh whipped berry mascarpone cream.',
      sq: 'E lehtë, elegante dhe e krijuar për t’u ndarë. Pandispanjë vaniljeje me krem të freskët frutash pylli.',
    },
    storyHeading: {
      en: 'A little celebration on a plate.',
      sq: 'Një festë e vogël në pjatë.',
    },
    storyBody: {
      en: 'Each slice balances airy vanilla sponge with bright seasonal berries. Just as welcome on an ordinary Tuesday as on a birthday.',
      sq: 'Çdo fetë kombinon butësinë e vaniljes me freskinë e frutave të pyllit. Ideale si për ditë të zakonshme ashtu edhe për festa.',
    },
    availability: { en: 'Slices daily; whole cakes on pre-order', sq: 'Feta çdo ditë; torta të plota me porosi' },
    allergen: {
      en: 'Contains wheat, milk and egg.',
      sq: 'Përmban grurë, qumësht dhe vezë.',
    },
    details: {
      ingredients: {
        en: 'Wheat flour, sugar, butter, free-range egg, whipping cream, mixed berries and Madagascar vanilla.',
        sq: 'Miell gruri, sheqer, gjalpë, vezë, pana e freskët, fruta pylli dhe vanilje.',
      },
      serving: { en: 'Serve chilled or at cool room temperature.', sq: 'Shërbehet e ftohur lehtë.' },
      dietary: {
        en: 'Vegetarian-friendly; contains gluten, dairy and egg.',
        sq: 'Vegjetariane; përmban gluten, bulmet dhe vezë.',
      },
      storage: { en: 'Keep refrigerated and enjoy within 2 days.', sq: 'Mbajeni në frigorifer deri në 2 ditë.' },
    },
    review: {
      quote: {
        en: '“Light, fresh and beautiful. Everyone at the table asked where it came from.”',
        sq: '“E lehtë, e freskët dhe e mrekullueshme. Të gjithë pyetën ku e kishim marrë.”',
      },
      author: 'Sophie K.',
    },
  },
  {
    slug: 'iced-latte',
    category: 'coffee',
    featured: true,
    price: 4.75,
    rating: 4.9,
    images: [
      'https://framerusercontent.com/images/KJW5IHMnfhvP32fp62ReFu27M.jpg?width=1400&height=2100',
      'https://framerusercontent.com/images/IMykWPF8yo0dbfko21oohvSdqU.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/tUy4oeZqgGoGDo6wIoVOccOBnI.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/Kf6UwLN3Rmdl95jNAADr7PXbQkk.jpg?width=1400&height=2100',
    ],
    name: { en: 'Iced Latte', sq: 'Latte e Ftohtë' },
    shortDesc: {
      en: 'Chilled espresso with smooth milk over ice.',
      sq: 'Ekspres i ftohtë me qumësht të freskët mbi akull.',
    },
    fullIntro: {
      en: 'Cool, creamy and easy to love. Double-shot espresso poured over cold milk and crystal ice.',
      sq: 'E freskët, kremoze dhe plot shije. Ekspres i dyfishtë i hedhur mbi qumësht të ftohtë dhe akull.',
    },
    storyHeading: {
      en: 'Your warm-weather ritual, all year long.',
      sq: 'Rituali juaj freskues në çdo stinë.',
    },
    storyBody: {
      en: 'We pull fresh espresso directly over cold milk and ice for a smooth, caramel-toned drink that pairs effortlessly with flaky pastry.',
      sq: 'Ekspresi i sapo nxjerrë përzihet me qumështin e ftohtë duke krijuar ekuilibër perfekt me pastiçerinë.',
    },
    availability: { en: 'Crafted to order all day', sq: 'Përgatitet në çast gjatë gjithë ditës' },
    allergen: {
      en: 'Contains milk. Oat & almond milk available.',
      sq: 'Përmban qumësht. Disponohet me qumësht tërshëre ose bajameje.',
    },
    details: {
      ingredients: {
        en: 'Single-origin espresso, fresh cold milk, filtered ice.',
        sq: 'Ekspres specialiteti, qumësht i freskët i ftohtë, akull i filtruar.',
      },
      serving: { en: 'Served cold over ice. Stir gently before sipping.', sq: 'Shërbehet e ftohtë me akull.' },
      dietary: {
        en: 'Vegetarian-friendly; vegan with oat or almond milk.',
        sq: 'Vegjetariane; vegane me qumësht bimor.',
      },
      storage: { en: 'Best enjoyed fresh within 45 minutes.', sq: 'Shijohet e freskët menjëherë.' },
    },
    review: {
      quote: {
        en: '“Refreshing without being too sweet. I order it every visit.”',
        sq: '“Shumë freskuese dhe pa tepri sheqeri. E porosis në çdo vizitë.”',
      },
      author: 'Hana W.',
    },
  },
  {
    slug: 'almond-danish',
    category: 'pastries',
    featured: true,
    price: 4.5,
    rating: 4.9,
    images: [
      'https://framerusercontent.com/images/I0qDEIRhY5YX96xNe61WlwF0MhI.jpg?width=1400&height=1867',
      'https://framerusercontent.com/images/kfKu6TgUT43wHqZooC5JeeG3Znc.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/90W1jlNlpOSFkKj8p1wqgIlR1w.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/PkPNvyIkhl5S9IhmUL1KmxFBk.jpg?width=1400&height=1612',
    ],
    name: { en: 'Almond Danish', sq: 'Danish me Bajame' },
    shortDesc: {
      en: 'Flaky pastry filled with almond cream.',
      sq: 'Brumë sfogliat me krem bajamesh të pjekura.',
    },
    fullIntro: {
      en: 'Buttery laminated pastry meets a soft, fragrant frangipane almond filling and toasted sliced almonds.',
      sq: 'Brumë gjalpi i hollë me mbushje kremoze bajamesh dhe feta bajamesh të pjekura.',
    },
    storyHeading: {
      en: 'Nutty, flaky and a little bit indulgent.',
      sq: 'E shkrifët, aromatike dhe e parezistueshme.',
    },
    storyBody: {
      en: 'We fold our pastry by hand, pipe in silky roasted-almond cream and bake until the edges turn crisp and golden.',
      sq: 'Palosim brumin me dorë, e mbushim me krem bajamesh dhe e pjekim derisa skajet të marrin ngjyrë të artë.',
    },
    availability: { en: 'Baked fresh daily; limited morning batches', sq: 'Piqet freskët çdo mëngjes' },
    allergen: {
      en: 'Contains wheat, milk, egg and almonds.',
      sq: 'Përmban grurë, qumësht, vezë dhe bajame.',
    },
    details: {
      ingredients: {
        en: 'Wheat flour, cultured butter, blanched almonds, sugar, egg, milk and yeast.',
        sq: 'Miell gruri, gjalpë, bajame, sheqer, vezë, qumësht dhe maja.',
      },
      serving: { en: 'Lovely slightly warm with a flat white.', sq: 'Perfekte e ngrohtë me një Flat White.' },
      dietary: {
        en: 'Vegetarian-friendly; contains gluten, dairy, egg and tree nuts.',
        sq: 'Vegjetariane; përmban gluten, bulmet, vezë dhe bajame.',
      },
      storage: { en: 'Enjoy the same day for flakiest texture.', sq: 'Shijohet brenda ditës.' },
    },
    review: {
      quote: {
        en: '“The almond filling is dreamy. It sells out fast for a reason.”',
        sq: '“Mbushja me bajame është mrekulli. Për çudi mbaron shpejt çdo ditë!”',
      },
      author: 'Tom B.',
    },
  },
  {
    slug: 'espresso',
    category: 'coffee',
    featured: false,
    price: 3.0,
    rating: 4.9,
    images: [
      'https://framerusercontent.com/images/Kf6UwLN3Rmdl95jNAADr7PXbQkk.jpg?width=1400&height=2100',
      'https://framerusercontent.com/images/ML2uEngWFn4dmWEiAE3ZU2oxHhc.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/81KjztRiWkp7TNW6Yo52AOeQJE.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/QdLEywWgL8ApLVfH1y09OudRhNQ.jpg?width=1400&height=1750',
    ],
    name: { en: 'Espresso', sq: 'Ekspres' },
    shortDesc: {
      en: 'Rich, balanced and full of character.',
      sq: 'I pasur, i balancuar dhe plot karakter.',
    },
    fullIntro: {
      en: 'Small, bright and deeply satisfying. Our espresso is pulled to order for a balanced cup with velvety crema.',
      sq: 'I vogël, i pastër dhe plot shije. Ekspresi ynë përgatitet në çast me kremë të mëndafshtë.',
    },
    storyHeading: {
      en: 'A small cup with a big personality.',
      sq: 'Një filxhan i vogël me karakter të madh.',
    },
    storyBody: {
      en: 'We dial in our grind throughout the day so every extraction delivers chocolate notes, gentle sweetness and a clean finish.',
      sq: 'Rregullojmë bluarjen gjatë gjithë ditës për nota çokollate dhe ëmbëlsi natyrale në çdo filxhan.',
    },
    availability: { en: 'Pulled fresh all day', sq: 'Përgatitet në çast gjithë ditën' },
    allergen: { en: 'No common allergens.', sq: 'Pa alergjenë.' },
    details: {
      ingredients: { en: '100% Arabica specialty roast & filtered water.', sq: '100% kafe Arabica dhe ujë i filtruar.' },
      serving: { en: 'Best enjoyed right away at the counter.', sq: 'Shijohet menjëherë i ngrohtë.' },
      dietary: { en: 'Vegan and gluten-free.', sq: 'Vegane dhe pa gluten.' },
      storage: { en: 'Serve immediately for optimal crema.', sq: 'Shërbehet menjëherë.' },
    },
    review: {
      quote: {
        en: '“Clean, balanced and exactly what I need at 8 AM.”',
        sq: '“I pastër, i balancuar dhe pikërisht ajo që dua në orën 8 të mëngjesit.”',
      },
      author: 'Mark T.',
    },
  },
  {
    slug: 'flat-white',
    category: 'coffee',
    featured: false,
    price: 4.25,
    rating: 4.9,
    images: [
      'https://framerusercontent.com/images/QdLEywWgL8ApLVfH1y09OudRhNQ.jpg?width=1400&height=1750',
      'https://framerusercontent.com/images/mMC0Rnx4vK6vOPvsAMnc33rDCbc.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/V8nEXpJSz5NTgUrdZk1rC4dZjw.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/Kf6UwLN3Rmdl95jNAADr7PXbQkk.jpg?width=1400&height=2100',
    ],
    name: { en: 'Flat White', sq: 'Flat White' },
    shortDesc: {
      en: 'Velvety steamed milk over a double espresso.',
      sq: 'Qumësht i avulluar si mëndafsh mbi ekspres të dyfishtë.',
    },
    fullIntro: {
      en: 'A quiet favorite among regulars. Two shots of espresso meet silky microfoam milk for a bold, smooth cup.',
      sq: 'E preferuara e klientëve tanë. Ekspres i dyfishtë me mikro-shkumë qumështi të mëndafshtë.',
    },
    storyHeading: {
      en: 'Silky, simple and beautifully strong.',
      sq: 'E mëndafshtë, e thjeshtë dhe plot forcë.',
    },
    storyBody: {
      en: 'We steam fresh milk to a glossy microfoam and pour over a double espresso so coffee depth stays front and center.',
      sq: 'Avullojmë qumështin derisa bëhet shkëlqyes dhe e bashkojmë me ekspresin e dyfishtë.',
    },
    availability: { en: 'Made to order during opening hours', sq: 'Përgatitet me porosi gjatë gjithë orarit' },
    allergen: {
      en: 'Contains milk. Oat & almond milk available.',
      sq: 'Përmban qumësht. Ka alternativë me tërshërë ose bajame.',
    },
    details: {
      ingredients: { en: 'Double espresso, steamed whole or plant milk.', sq: 'Ekspres i dyfishtë, qumësht i freskët ose bimor.' },
      serving: { en: 'Served hot in stoneware or to go.', sq: 'Shërbehet e ngrohtë në filxhan ose me vete.' },
      dietary: { en: 'Vegetarian; vegan with plant milk.', sq: 'Vegjetariane; vegane me qumësht bimor.' },
      storage: { en: 'Enjoy promptly while microfoam is silky.', sq: 'Shijohet menjëherë.' },
    },
    review: {
      quote: {
        en: '“The smoothest flat white in Tirana.”',
        sq: '“Flat White më i butë dhe më i shijshëm në Tiranë.”',
      },
      author: 'Priya N.',
    },
  },
  {
    slug: 'matcha-latte',
    category: 'coffee',
    featured: false,
    price: 5.0,
    rating: 4.8,
    images: [
      'https://framerusercontent.com/images/LbHOGaSArS5eYQfHNqZlPufv2XU.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/4UVYNopJtoGqThoLtSvryHFyADk.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/mutssSXKZiIOqwzK5u46qBbtA.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/Kf6UwLN3Rmdl95jNAADr7PXbQkk.jpg?width=1400&height=2100',
    ],
    name: { en: 'Matcha Latte', sq: 'Matcha Latte' },
    shortDesc: {
      en: 'Smooth matcha with your choice of milk.',
      sq: 'Matcha ceremoniale me qumështin tuaj të preferuar.',
    },
    fullIntro: {
      en: 'Gentle, earthy and softly balanced. Ceremonial-grade matcha whisked by hand with steamed or iced milk.',
      sq: 'E butë, natyrale dhe plot qetësi. Matcha e rrahur me dorë me qumësht të ngrohtë ose të ftohtë.',
    },
    storyHeading: {
      en: 'A calm green moment in your day.',
      sq: 'Një moment i qetë jeshil në ditën tuaj.',
    },
    storyBody: {
      en: 'We sift and bamboo-whisk every order for a smooth, velvety cup when you want calm energy without espresso.',
      sq: 'Sitojmë dhe rrahim çdo porosi me kujdes për një pije kremoze e pa kokrriza.',
    },
    availability: { en: 'Available hot or iced all day', sq: 'E ngrohtë ose e ftohtë gjatë gjithë ditës' },
    allergen: {
      en: 'Contains milk unless ordered with oat/almond milk.',
      sq: 'Përmban qumësht nëse nuk zgjidhet qumësht bimor.',
    },
    details: {
      ingredients: { en: 'Ceremonial matcha green tea, milk and filtered water.', sq: 'Matcha ceremoniale, qumësht dhe ujë i filtruar.' },
      serving: { en: 'Available hot or over ice.', sq: 'Shërbehet e ngrohtë ose me akull.' },
      dietary: { en: 'Vegetarian; vegan with oat/almond milk.', sq: 'Vegjetariane; vegane me qumësht bimor.' },
      storage: { en: 'Enjoy fresh for brightest flavor.', sq: 'Shijohet menjëherë.' },
    },
    review: {
      quote: {
        en: '“Perfectly whisked and never bitter. A lovely afternoon treat.”',
        sq: '“E përgatitur me mjeshtëri dhe aspak e hidhur. Ideale për pasdite.”',
      },
      author: 'Greta H.',
    },
  },
  {
    slug: 'iced-caramel-latte',
    category: 'coffee',
    featured: false,
    price: 5.25,
    rating: 4.9,
    images: [
      'https://framerusercontent.com/images/17YzZb1W1Hlimk9bHvqigx4HT4.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/TDj9WvahmG2C6MPhu8iPxsWpeo.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/I0sGBISbFDjrz29nIVhbDVOO4s.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/Kf6UwLN3Rmdl95jNAADr7PXbQkk.jpg?width=1400&height=2100',
    ],
    name: { en: 'Iced Caramel Latte', sq: 'Latte e Ftohtë me Karamel' },
    shortDesc: {
      en: 'Espresso, milk, ice and a hint of caramel.',
      sq: 'Ekspres, qumësht, akull dhe një prekje karameli.',
    },
    fullIntro: {
      en: 'Sweet, chilled and smooth. Espresso and cold milk meet house-made salted caramel over ice.',
      sq: 'E ëmbël, e ftohtë dhe kremoze. Ekspres dhe qumësht me karamel shtëpie mbi akull.',
    },
    storyHeading: {
      en: 'A little caramel goes a long way.',
      sq: 'Pak karamel bën diferencën.',
    },
    storyBody: {
      en: 'We keep the caramel restrained so the espresso aroma shines through in every refreshing sip.',
      sq: 'E mbajmë karamelin të lehtë që aroma e kafes të mbetet protagoniste.',
    },
    availability: { en: 'Made to order all day', sq: 'Përgatitet në çast gjithë ditën' },
    allergen: {
      en: 'Contains milk. Non-dairy options available.',
      sq: 'Përmban qumësht. Ka opsione pa laktozë.',
    },
    details: {
      ingredients: { en: 'Double espresso, cold milk, house caramel and ice.', sq: 'Ekspres, qumësht, karamel dhe akull.' },
      serving: { en: 'Served over ice. Stir gently.', sq: 'Shërbehet me akull.' },
      dietary: { en: 'Vegetarian-friendly.', sq: 'E përshtatshme për vegjetarianë.' },
      storage: { en: 'Enjoy promptly.', sq: 'Shijohet e freskët.' },
    },
    review: {
      quote: {
        en: '“Just the right amount of sweet. My go-to treat.”',
        sq: '“Ëmbëlsia perfekte. Pija ime e preferuar.”',
      },
      author: 'Klea D.',
    },
  },
  {
    slug: 'blueberry-muffin',
    category: 'pastries',
    featured: false,
    price: 3.75,
    rating: 4.8,
    images: [
      'https://framerusercontent.com/images/fdot1E5bmKbNT7gsyCM3DJRTTc.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/nnNRcps35GOZLq7LyHTGVFEWQ.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/EzfJ1EyVlskGhqQgkDYDFa2KmUY.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/PkPNvyIkhl5S9IhmUL1KmxFBk.jpg?width=1400&height=1612',
    ],
    name: { en: 'Blueberry Muffin', sq: 'Mafin me Boronica' },
    shortDesc: {
      en: 'Tender crumb with juicy blueberries and a sugared dome.',
      sq: 'Brumë i shkrifët me boronica të freskëta e kore të artë.',
    },
    fullIntro: {
      en: 'A tender, golden muffin packed with juicy wild blueberries and a lightly sparkling sugar crust.',
      sq: 'Mafin i artë e i butë, plot boronica të freskëta dhe kore krokante me sheqer.',
    },
    storyHeading: {
      en: 'A little burst of morning sunshine.',
      sq: 'Një shpërthim freskie për mëngjes.',
    },
    storyBody: {
      en: 'Mixed lightly so the crumb stays cloud-soft, folded with plump blueberries and baked high and golden.',
      sq: 'Përzihet lehtë për butësi maksimale dhe piqet derisa maja të marrë ngjyrë të artë.',
    },
    availability: { en: 'Baked fresh every morning', sq: 'Piqet freskët çdo mëngjes' },
    allergen: {
      en: 'Contains wheat, milk and egg.',
      sq: 'Përmban grurë, qumësht dhe vezë.',
    },
    details: {
      ingredients: { en: 'Wheat flour, blueberries, butter, milk, egg, raw sugar.', sq: 'Miell gruri, boronica, gjalpë, qumësht, vezë dhe sheqer.' },
      serving: { en: 'Wonderful warm with butter or espresso.', sq: 'Shkëlqen me një kafe ekspres.' },
      dietary: { en: 'Vegetarian; contains gluten, dairy and egg.', sq: 'Vegjetariane; përmban gluten, bulmet dhe vezë.' },
      storage: { en: 'Store airtight for up to 2 days.', sq: 'Mbajeni të mbyllur deri në 2 ditë.' },
    },
    review: {
      quote: {
        en: '“Bursting with berries and so soft. My kids love them.”',
        sq: '“Plot boronica dhe shumë i butë. Fëmijët e adhurojnë.”',
      },
      author: 'Nina P.',
    },
  },
  {
    slug: 'chocolate-fudge-slice',
    category: 'sweets',
    featured: false,
    price: 6.75,
    rating: 5.0,
    images: [
      'https://framerusercontent.com/images/iPeF92t7H2SU0b3gV6khHhYgnG0.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/jlebu6kbto6UyFFJXEyRudMuWg.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/BpinFkTQXNQoAgaZpxOcI8oFRU.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/klGPQ3qDkCrkkybA4H4BFDxu5D0.jpg?width=1400&height=1867',
    ],
    name: { en: 'Chocolate Fudge Slice', sq: 'Fetë Torta me Çokollatë' },
    shortDesc: {
      en: 'Dense, velvety cocoa sponge with rich fudge frosting.',
      sq: 'Pandispanjë e pasur kakaoje me krem çokollate të zezë.',
    },
    fullIntro: {
      en: 'For serious chocolate lovers. A moist, velvety chocolate cake layered with glossy dark fudge ganache.',
      sq: 'Për adhuruesit e vërtetë të çokollatës. Shtresa të buta kakaoje me krem ganache të pasur.',
    },
    storyHeading: {
      en: 'Rich, glossy and worth every bite.',
      sq: 'E pasur, shkëlqyese dhe e paharrueshme.',
    },
    storyBody: {
      en: 'Crafted with 70% dark chocolate and Dutch cocoa, balanced to pair deeply with an espresso or cappuccino.',
      sq: 'E krijuar me çokollatë të zezë 70% dhe kakao të pastër, perfekte pranë një ekspresi.',
    },
    availability: { en: 'Daily slices; whole cakes by request', sq: 'Feta çdo ditë; torta me porosi' },
    allergen: {
      en: 'Contains wheat, milk, egg and soy.',
      sq: 'Përmban grurë, qumësht, vezë dhe sojë.',
    },
    details: {
      ingredients: { en: 'Dark chocolate, cocoa, wheat flour, butter, cream and egg.', sq: 'Çokollatë e zezë, kakao, miell, gjalpë, pana dhe vezë.' },
      serving: { en: 'Best at room temperature.', sq: 'Shërbehet në temperaturë dhome.' },
      dietary: { en: 'Vegetarian; contains gluten, dairy and egg.', sq: 'Vegjetariane; përmban gluten, bulmet dhe vezë.' },
      storage: { en: 'Refrigerate up to 3 days.', sq: 'Ruhet në frigorifer deri në 3 ditë.' },
    },
    review: {
      quote: {
        en: '“Rich without being heavy. The best chocolate cake in town.”',
        sq: '“E pasur pa rënduar. Torta më e mirë me çokollatë në qytet.”',
      },
      author: 'Leo S.',
    },
  },
  {
    slug: 'lemon-loaf',
    category: 'sweets',
    featured: false,
    price: 4.0,
    rating: 4.8,
    images: [
      'https://framerusercontent.com/images/iCfzgLzKZXA9fVqXkyxdLxOTDHU.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/qMrFhbJkHZMXFTAGRQSAne88MzU.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/FQFckDJtv65duCARwRIs3qiCeuc.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/klGPQ3qDkCrkkybA4H4BFDxu5D0.jpg?width=1400&height=1867',
    ],
    name: { en: 'Lemon Loaf', sq: 'Kek me Limon' },
    shortDesc: {
      en: 'Zesty, tender loaf finished with bright citrus glaze.',
      sq: 'Kek i butë e aromatik me glazurë freskuese limoni.',
    },
    fullIntro: {
      en: 'Zesty, tender and beautifully simple. A fragrant butter-lemon loaf topped with a crisp citrus glaze.',
      sq: 'Freski agrumesh në çdo kafshatë. Kek i butë me lëkurë limoni dhe glazurë të hollë.',
    },
    storyHeading: {
      en: 'Sunshine, sliced thick.',
      sq: 'Diell në çdo fetë.',
    },
    storyBody: {
      en: 'Fresh lemon zest and juice go straight into the batter before a delicate glaze locks in the moisture.',
      sq: 'Lëngu dhe lëkura e freskët e limonit i japin aromë të gjallë e teksturë të lagësht.',
    },
    availability: { en: 'Baked fresh daily', sq: 'Piqet freskët çdo ditë' },
    allergen: {
      en: 'Contains wheat, milk and egg.',
      sq: 'Përmban grurë, qumësht dhe vezë.',
    },
    details: {
      ingredients: { en: 'Wheat flour, fresh lemons, butter, sugar, egg and milk.', sq: 'Miell, limonë të freskët, gjalpë, sheqer, vezë dhe qumësht.' },
      serving: { en: 'Lovely with tea or a flat white.', sq: 'Perfekt me çaj ose Flat White.' },
      dietary: { en: 'Vegetarian; contains gluten, dairy and egg.', sq: 'Vegjetariane; përmban gluten, bulmet dhe vezë.' },
      storage: { en: 'Store covered up to 3 days.', sq: 'Ruhet e mbuluar deri në 3 ditë.' },
    },
    review: {
      quote: {
        en: '“Perfectly tangy and so moist. My favorite afternoon slice.”',
        sq: '“Freskues dhe kaq i butë. E preferuara ime për pasdite.”',
      },
      author: 'Elisa J.',
    },
  },
];

export const ARTISAN_PAIRINGS = [
  {
    id: 'morning-classic',
    badge: { en: '07:00 AM Ritual', sq: 'Rituali i Mëngjesit' },
    title: { en: 'The Tirana Morning Duo', sq: 'Dyshja e Mëngjesit' },
    subtitle: {
      en: 'Flaky Butter Croissant + Velvety Flat White pulled to order.',
      sq: 'Kroasant krokant me gjalpë + Flat White e mëndafshtë.',
    },
    price: 7.25,
    savings: { en: 'Save €0.50 as a pairing', sq: 'Kurseni €0.50 si kombinim' },
    pastrySlug: 'butter-croissant',
    drinkSlug: 'flat-white',
    images: [
      'https://framerusercontent.com/images/ytVKCFJ9kTRwvXN6TtVazbP0qjk.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/mMC0Rnx4vK6vOPvsAMnc33rDCbc.jpg?width=1400&height=933',
    ],
  },
  {
    id: 'sweet-afternoon',
    badge: { en: 'Afternoon Pick-Me-Up', sq: 'Pushimi i Pasdites' },
    title: { en: 'Swirl & Chill Set', sq: 'Ëmbëlsi & Freski' },
    subtitle: {
      en: 'Warm glazed Cinnamon Roll paired with an Iced Caramel Latte.',
      sq: 'Role e ngrohtë me kanellë shoqëruar me Latte Karamel të ftohtë.',
    },
    price: 8.9,
    savings: { en: 'Save €0.60 as a pairing', sq: 'Kurseni €0.60 si kombinim' },
    pastrySlug: 'cinnamon-roll',
    drinkSlug: 'iced-caramel-latte',
    images: [
      'https://framerusercontent.com/images/QDkDL3bupitc8upXd4lcK8MKo.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/TDj9WvahmG2C6MPhu8iPxsWpeo.jpg?width=1400&height=933',
    ],
  },
  {
    id: 'weekend-celebration',
    badge: { en: 'Table Favorite', sq: 'E Preferuara e Tryezës' },
    title: { en: 'Berry & Matcha Moment', sq: 'Moment me Fruta & Matcha' },
    subtitle: {
      en: 'Airy Vanilla Berry Cake slice alongside hand-whisked Matcha Latte.',
      sq: 'Fetë Torte me Vanilje e Fruta Pylli pranë një Matcha Latte.',
    },
    price: 10.75,
    savings: { en: 'Save €0.75 as a pairing', sq: 'Kurseni €0.75 si kombinim' },
    pastrySlug: 'vanilla-berry-cake',
    drinkSlug: 'matcha-latte',
    images: [
      'https://framerusercontent.com/images/aDQwHNmAbPm5cRtXpispFjbWs6E.jpg?width=1400&height=933',
      'https://framerusercontent.com/images/4UVYNopJtoGqThoLtSvryHFyADk.jpg?width=1400&height=933',
    ],
  },
];

export const CUSTOM_CAKE_OPTIONS = {
  occasions: [
    { id: 'birthday', label: { en: 'Birthday Celebration', sq: 'Ditëlindje' } },
    { id: 'wedding', label: { en: 'Intimate Wedding', sq: 'Dasmë Intime' } },
    { id: 'brunch', label: { en: 'Tirana Brunch Box', sq: 'Kuti Brunch Tiranë' } },
    { id: 'corporate', label: { en: 'Studio / Office Box', sq: 'Kuti për Zyrë' } },
  ],
  sizes: [
    { id: 'petite', guests: '6–8', price: 32, label: { en: 'Petite Round (6–8 guests)', sq: 'E Vogël (6–8 persona)' } },
    { id: 'classic', guests: '12–16', price: 54, label: { en: 'Signature Two-Layer (12–16)', sq: 'Klasike me 2 Shtresa (12–16)' } },
    { id: 'tiered', guests: '24–30', price: 88, label: { en: 'Celebration Tiered (24–30)', sq: 'Tortë Festive (24–30)' } },
  ],
  flavors: [
    {
      id: 'vanilla-berry',
      name: { en: 'Madagascar Vanilla & Wild Berries', sq: 'Vanilje & Fruta Pylli' },
      image: 'https://framerusercontent.com/images/klGPQ3qDkCrkkybA4H4BFDxu5D0.jpg?width=1400&height=1867',
      accent: '#c10a10',
    },
    {
      id: 'dark-fudge',
      name: { en: '70% Belgian Chocolate Fudge', sq: 'Çokollatë e Zezë 70% Ganache' },
      image: 'https://framerusercontent.com/images/jlebu6kbto6UyFFJXEyRudMuWg.jpg?width=1400&height=933',
      accent: '#3b2316',
    },
    {
      id: 'citrus-almond',
      name: { en: 'Zesty Lemon & Toasted Almond', sq: 'Limon i Freskët & Bajame' },
      image: 'https://framerusercontent.com/images/qMrFhbJkHZMXFTAGRQSAne88MzU.jpg?width=1400&height=933',
      accent: '#d99a26',
    },
  ],
  cakeGallery: [
    {
      image: 'https://framerusercontent.com/images/aDQwHNmAbPm5cRtXpispFjbWs6E.jpg?width=1400&height=933',
      caption: { en: 'Whipped Berry Mascarpone Finish', sq: 'Krem Frutash Pylli & Maskarpone' },
    },
    {
      image: 'https://framerusercontent.com/images/BpinFkTQXNQoAgaZpxOcI8oFRU.jpg?width=1400&height=933',
      caption: { en: 'Velvet Dark Cocoa Ribbon', sq: 'Shkëlqim Kakaoje të Zezë' },
    },
    {
      image: 'https://framerusercontent.com/images/kfKu6TgUT43wHqZooC5JeeG3Znc.jpg?width=1400&height=933',
      caption: { en: 'Morning Pastry Catering Trays', sq: 'Tabaka me Pastiçeri për Evente' },
    },
  ],
};

export const OVEN_SCHEDULE = [
  {
    hour: 7,
    timeLabel: '07:00',
    title: { en: 'First Croissant Bake', sq: 'Furra e Parë e Kroasantëve' },
    items: { en: 'Butter Croissants, Espresso & Flat Whites', sq: 'Kroasant me Gjalpë, Ekspres & Flat White' },
    image: 'https://framerusercontent.com/images/Tbn45GnJxmeGLkNNUfgXVjMTau8.jpg?width=1400&height=934',
  },
  {
    hour: 9,
    timeLabel: '08:30',
    title: { en: 'Glazed Cinnamon & Almond Trays', sq: 'Rolet me Kanellë & Danish Bajame' },
    items: { en: 'Warm Cinnamon Rolls, Almond Danish & Blueberry Muffins', sq: 'Role me Kanellë, Danish me Bajame & Mafin' },
    image: 'https://framerusercontent.com/images/QDkDL3bupitc8upXd4lcK8MKo.jpg?width=1400&height=933',
  },
  {
    hour: 11,
    timeLabel: '10:30',
    title: { en: 'Sponge Cakes & Citrus Loaves', sq: 'Tortat & Keku me Limon' },
    items: { en: 'Vanilla Berry Cake, Lemon Loaf & Matcha Service', sq: 'Tortë Vaniljeje, Kek Limoni & Matcha' },
    image: 'https://framerusercontent.com/images/FQFckDJtv65duCARwRIs3qiCeuc.jpg?width=1400&height=933',
  },
  {
    hour: 15,
    timeLabel: '14:30',
    title: { en: 'Afternoon Cookie & Fudge Batch', sq: 'Biskotat e Pasdites & Çokollatë' },
    items: { en: 'Classic Chocolate Cookies, Fudge Slices & Iced Lattes', sq: 'Biskota me Çokollatë, Fudge & Latte të Ftohta' },
    image: 'https://framerusercontent.com/images/cZ5ToTgTZqKbiWk4JBF3D63U0.jpg?width=1400&height=933',
  },
];

export const JOURNAL_ARTICLES = [
  {
    id: 'lamination-craft',
    tag: { en: 'Bakehouse Craft', sq: 'Mjeshtëria e Furrës' },
    readTime: { en: '4 min read', sq: '4 min lexim' },
    image: 'https://framerusercontent.com/images/ytVKCFJ9kTRwvXN6TtVazbP0qjk.jpg?width=1400&height=933',
    title: {
      en: 'Why Our Croissant Dough Rests 48 Hours Before Touching Heat',
      sq: 'Pse Brumi i Kroasantëve Pushon 48 Orë Para Pjekjes',
    },
    excerpt: {
      en: 'Cold fermentation unlocks honeyed wheat aroma and crisp honeycomb layers that shatter gently at first bite.',
      sq: 'Fermentimi i ftohtë zgjon aromën natyrale të grurit dhe krijon shtresa krokante që shkrihen në gojë.',
    },
    body: {
      en: 'In our Tirana kitchen, lamination never rushes. We fold cultured butter into chilled dough over two mornings, giving yeast time to build delicate gas pockets. When the tray enters our stone deck oven at 6:15 AM, steam lifts each paper-thin fold into golden perfection.',
      sq: 'Në kuzhinën tonë në Tiranë, laminimi nuk nxitohet kurrë. Palosim gjalpin e freskët në brumin e ftohur përgjatë dy mëngjeseve, duke i dhënë kohë brumit të krijojë shtresa të lehta. Kur tepsia hyn në furrë në 06:15, avulli ngre çdo shtresë në ngjyrë të artë.',
    },
  },
  {
    id: 'coffee-pairing',
    tag: { en: 'Coffee Bar', sq: 'Kafeneja' },
    readTime: { en: '3 min read', sq: '3 min lexim' },
    image: 'https://framerusercontent.com/images/81KjztRiWkp7TNW6Yo52AOeQJE.jpg?width=1400&height=933',
    title: {
      en: 'Dialing In Espresso to Balance Cultured Butter & Citrus',
      sq: 'Si e Balancojmë Ekspresin me Gjalpin dhe Agrumet',
    },
    excerpt: {
      en: 'How roast sweetness, microfoam texture, and grind temperature shape the morning pairing ritual.',
      sq: 'Sekreti i pjekjes së kafes, teksturës së qumështit dhe kombinimit të duhur me pastiçerinë.',
    },
    body: {
      en: 'Our Head Barista Ardit calibrates our espresso every morning before doors open at 7 AM. By highlighting roasted hazelnut and dark cocoa notes with bright caramel finish, a Flat White cuts cleanly through buttery Almond Danish without overpowering delicate vanilla cream.',
      sq: 'Kryebaristi ynë Ardit kalibron mullirin e kafes çdo mëngjes para orës 07:00. Me nota lajthie të pjekur dhe kakaoje, një Flat White plotëson në mënyrë perfekte shijen e Danishit me bajame.',
    },
  },
  {
    id: 'tirana-gatherings',
    tag: { en: 'Community', sq: 'Komuniteti' },
    readTime: { en: '3 min read', sq: '3 min lexim' },
    image: 'https://framerusercontent.com/images/I0sGBISbFDjrz29nIVhbDVOO4s.jpg?width=1400&height=933',
    title: {
      en: 'Slow Mornings on Myslym Shyri: Designing a Warm Neighborhood Table',
      sq: 'Mëngjese të Qeta te Myslym Shyri: Një Tryezë Lagjeje plot Ngrohtësi',
    },
    excerpt: {
      en: 'From sunrise espresso regulars to Saturday family cake pickups, every corner was built for unhurried conversation.',
      sq: 'Që nga ekspresi i parë i mëngjesit te tortat familjare të fundjavës, çdo detaj fton qetësi.',
    },
    body: {
      en: 'We designed Artizan Bakery around warmth you can smell from the sidewalk—open pastry counters, stoneware cups, and playlists tuned to quiet mornings. Thank you to our Tirana neighbors for sharing 340+ kind reviews with us.',
      sq: 'E projektuam Artizan Bakery rreth ngrohtësisë që ndihet që në trotuar—banak të hapur, filxhanë qeramike dhe muzikë të qetë mëngjesi. Faleminderit fqinjëve tanë në Tiranë për mbi 340 vlerësime të ngrohta.',
    },
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'pastries',
    category: 'oven',
    slug: 'butter-croissant',
    image: 'https://framerusercontent.com/images/XEPz4o8TfM4BucHWc2fcoadG2E.jpg?width=1400&height=933',
    title: { en: 'Fresh Pastries', sq: 'Pastiçeri e Freskët' },
  },
  {
    id: 'espresso',
    category: 'coffee',
    slug: 'espresso',
    image: 'https://framerusercontent.com/images/9veAfLg1H10DkdMSYALDzEqnKuU.jpg?width=1400&height=933',
    title: { en: 'Espresso Being Poured', sq: 'Ekspresi duke u Shërbyer' },
  },
  {
    id: 'cakes',
    category: 'cakes',
    slug: 'vanilla-berry-cake',
    image: 'https://framerusercontent.com/images/yAuHsy2i5drZbKQX2QLIeHfxA.jpg?width=1400&height=933',
    title: { en: 'Cake Slices', sq: 'Feta Tortash Artizanale' },
  },
  {
    id: 'counter',
    category: 'space',
    slug: 'cinnamon-roll',
    image: 'https://framerusercontent.com/images/FARSQFt6AXwDrwpXKo8wjYjgU.jpg?width=1400&height=933',
    title: { en: 'The Bakery Counter', sq: 'Banaku i Furrës' },
  },
  {
    id: 'team',
    category: 'space',
    slug: 'flat-white',
    image: 'https://framerusercontent.com/images/g4lWY8xB1s15Pl953nf2HRiWe4.jpg?width=1400&height=933',
    title: { en: 'Team Moments', sq: 'Momente të Ekipit' },
  },
  {
    id: 'seating',
    category: 'space',
    slug: 'iced-latte',
    image: 'https://framerusercontent.com/images/JGLQD7gaM5UFIXRchKrL4mNQeGw.jpg?width=1400&height=2100',
    title: { en: 'Cozy Seating', sq: 'Këndi i Ngrohtë' },
  },
];

export const LOOKBOOK_GALLERY = [
  ...GALLERY_ITEMS,
  {
    id: 'croissant-layers',
    category: 'oven',
    slug: 'butter-croissant',
    image: 'https://framerusercontent.com/images/ytVKCFJ9kTRwvXN6TtVazbP0qjk.jpg?width=1400&height=933',
    title: { en: 'Honeycomb Croissant Crumb', sq: 'Shtresa Kroasanti' },
  },
  {
    id: 'flatwhite-pour',
    category: 'coffee',
    slug: 'flat-white',
    image: 'https://framerusercontent.com/images/mMC0Rnx4vK6vOPvsAMnc33rDCbc.jpg?width=1400&height=933',
    title: { en: 'Silky Microfoam Pour', sq: 'Shkumë e Mëndafshtë' },
  },
  {
    id: 'berry-slice',
    category: 'cakes',
    slug: 'vanilla-berry-cake',
    image: 'https://framerusercontent.com/images/aDQwHNmAbPm5cRtXpispFjbWs6E.jpg?width=1400&height=933',
    title: { en: 'Berry Cream Layer Cake', sq: 'Tortë me Fruta Pylli' },
  },
  {
    id: 'cinnamon-tray',
    category: 'oven',
    slug: 'cinnamon-roll',
    image: 'https://framerusercontent.com/images/QDkDL3bupitc8upXd4lcK8MKo.jpg?width=1400&height=933',
    title: { en: 'Warm Cinnamon Tray', sq: 'Tepsia me Kanellë' },
  },
  {
    id: 'cookie-stack',
    category: 'cakes',
    slug: 'classic-chocolate-cookie',
    image: 'https://framerusercontent.com/images/cZ5ToTgTZqKbiWk4JBF3D63U0.jpg?width=1400&height=933',
    title: { en: 'Chocolate Chunk Stack', sq: 'Biskota me Çokollatë' },
  },
  {
    id: 'matcha-whisk',
    category: 'coffee',
    slug: 'matcha-latte',
    image: 'https://framerusercontent.com/images/4UVYNopJtoGqThoLtSvryHFyADk.jpg?width=1400&height=933',
    title: { en: 'Hand-Whisked Matcha', sq: 'Matcha me Dorë' },
  },
  {
    id: 'fudge-gloss',
    category: 'cakes',
    slug: 'chocolate-fudge-slice',
    image: 'https://framerusercontent.com/images/jlebu6kbto6UyFFJXEyRudMuWg.jpg?width=1400&height=933',
    title: { en: 'Dark Ganache Fudge', sq: 'Ganache Çokollate' },
  },
  {
    id: 'almond-crust',
    category: 'oven',
    slug: 'almond-danish',
    image: 'https://framerusercontent.com/images/kfKu6TgUT43wHqZooC5JeeG3Znc.jpg?width=1400&height=933',
    title: { en: 'Toasted Almond Frangipane', sq: 'Danish me Bajame' },
  },
  {
    id: 'iced-caramel-pour',
    category: 'coffee',
    slug: 'iced-caramel-latte',
    image: 'https://framerusercontent.com/images/TDj9WvahmG2C6MPhu8iPxsWpeo.jpg?width=1400&height=933',
    title: { en: 'Chilled Caramel Swirl', sq: 'Latte me Karamel' },
  },
  {
    id: 'citrus-glaze',
    category: 'cakes',
    slug: 'lemon-loaf',
    image: 'https://framerusercontent.com/images/qMrFhbJkHZMXFTAGRQSAne88MzU.jpg?width=1400&height=933',
    title: { en: 'Glazed Citrus Loaf', sq: 'Kek me Limon' },
  },
  {
    id: 'blueberry-bake',
    category: 'oven',
    slug: 'blueberry-muffin',
    image: 'https://framerusercontent.com/images/nnNRcps35GOZLq7LyHTGVFEWQ.jpg?width=1400&height=933',
    title: { en: 'Wild Blueberry Muffins', sq: 'Mafin me Boronica' },
  },
  {
    id: 'espresso-crema',
    category: 'coffee',
    slug: 'espresso',
    image: 'https://framerusercontent.com/images/81KjztRiWkp7TNW6Yo52AOeQJE.jpg?width=1400&height=933',
    title: { en: 'Golden Espresso Crema', sq: 'Krema e Ekspresit' },
  },
];

export const INITIAL_TESTIMONIALS = [
  {
    id: 'rev-1',
    author: 'Olivia R.',
    rating: 5,
    date: '2 days ago',
    favoriteSlug: 'butter-croissant',
    favorite: { en: 'Butter Croissant', sq: 'Kroasant me Gjalpë' },
    image: 'https://framerusercontent.com/images/Tbn45GnJxmeGLkNNUfgXVjMTau8.jpg?width=1400&height=934',
    quote: {
      en: '“The croissants are beautifully flaky, and the coffee is always just right. My new weekend ritual.”',
      sq: '“Kroasantët janë të mrekullueshëm e krokantë, dhe kafja është gjithmonë perfekte. Rituali im i ri i fundjavës.”',
    },
    source: 'Google',
  },
  {
    id: 'rev-2',
    author: 'Daniel M.',
    rating: 5,
    date: '1 week ago',
    favoriteSlug: 'cinnamon-roll',
    favorite: { en: 'Cinnamon Roll', sq: 'Role me Kanellë' },
    image: 'https://framerusercontent.com/images/kjVB51yVmuUXpkSFz49sgIbFLjU.jpg?width=1400&height=2097',
    quote: {
      en: '“Such a lovely spot in Tirana. The team is welcoming and the cinnamon rolls are unreal.”',
      sq: '“Një vend kaq i ngrohtë në Tiranë. Stafi është shumë mikpritës dhe rolet me kanellë janë të jashtëzakonshme.”',
    },
    source: 'Google',
  },
  {
    id: 'rev-3',
    author: 'Sophie K.',
    rating: 5,
    date: '2 weeks ago',
    favoriteSlug: 'vanilla-berry-cake',
    favorite: { en: 'Vanilla Berry Cake', sq: 'Tortë me Vanilje dhe Fruta Pylli' },
    image: 'https://framerusercontent.com/images/B4NxrllANLGzUC1Bbly8tT7H6Fw.jpg?width=1400&height=2100',
    quote: {
      en: '“Ordered a cake for a family celebration and everyone asked where it came from.”',
      sq: '“Porosita një tortë për festën e familjes dhe të gjithë pyetën se ku e kishim marrë.”',
    },
    source: 'Google',
  },
];

export const EXTRA_GOOGLE_REVIEWS = [
  {
    id: 'rev-4',
    author: 'Klea B.',
    rating: 5,
    date: '3 weeks ago',
    favoriteSlug: 'iced-latte',
    favorite: { en: 'Iced Latte', sq: 'Latte e Ftohtë' },
    quote: {
      en: '“Warmest atmosphere on Myslym Shyri. Best almond danish & iced latte pairing in the city.”',
      sq: '“Atmosfera më e ngrohtë te Myslym Shyri. Kombinimi më i mirë i danishit me bajame dhe latte-s së ftohtë.”',
    },
    source: 'Google',
  },
  {
    id: 'rev-5',
    author: 'Endri K.',
    rating: 5,
    date: '1 month ago',
    favoriteSlug: 'flat-white',
    favorite: { en: 'Flat White', sq: 'Flat White' },
    quote: {
      en: '“You can smell the fresh butter croissants from down the street. Never disappoints.”',
      sq: '“Aroma e kroasantëve të freskët ndihet që nga rruga. Nuk të zhgënjen asnjëherë.”',
    },
    source: 'Google',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'elena',
    photo: 'https://framerusercontent.com/images/1ZHigYeVdGAxmSjUVh7hRhrHqH0.jpg?width=1400&height=1800',
    name: 'Elena Hoxha',
    role: { en: 'Head Baker', sq: 'Kryepjekësja' },
    bio: {
      en: 'Leads our bakehouse with a love for slow fermentation and classic laminated pastry.',
      sq: 'Udhëheq furrën tonë me pasion për fermentimin e ngadaltë dhe pastiçerinë klasike.',
    },
  },
  {
    id: 'ardit',
    photo: 'https://framerusercontent.com/images/rsiPi5aBMULntUcQYQ18lmE5GGQ.jpg?width=1400&height=1800',
    name: 'Ardit Kola',
    role: { en: 'Head Barista', sq: 'Kryebaristi' },
    bio: {
      en: 'Brings care, curiosity and precision to every single espresso extraction.',
      sq: 'Sjell kujdes, kureshtje dhe saktësi në çdo filxhan ekspresi dhe pije.',
    },
  },
  {
    id: 'sara',
    photo: 'https://framerusercontent.com/images/odiOWaGDUrrYPrUwB0pI5QLA.jpg?width=1400&height=1800',
    name: 'Sara Basha',
    role: { en: 'Pastry Chef', sq: 'Shefe Pastiçerie' },
    bio: {
      en: 'Creates seasonal tarts, celebration cakes and delicate morning treats.',
      sq: 'Krijon torte sezonale, ëmbëlsira festive dhe shije delikate mëngjesi.',
    },
  },
  {
    id: 'noel',
    photo: 'https://framerusercontent.com/images/qiVcdtGo2JUHuQxQ9WZ25vxic.jpg?width=1400&height=1800',
    name: 'Noel Dervishi',
    role: { en: 'Kitchen Lead', sq: 'Përgjegjës Kuzhine' },
    bio: {
      en: 'Keeps every batch thoughtful, balanced and consistently fresh.',
      sq: 'Siguron që çdo pjekje të jetë e balancuar dhe gjithmonë e freskët.',
    },
  },
  {
    id: 'lira',
    photo: 'https://framerusercontent.com/images/JLF1lEoiUMGPH4tH4EwpbsrwO3g.jpg?width=1400&height=1800',
    name: 'Lira Marku',
    role: { en: 'Guest Experience', sq: 'Mikpritja e Klientëve' },
    bio: {
      en: 'Makes every visitor feel right at home from the very first hello.',
      sq: 'Bën që çdo vizitor të ndihet si në shtëpi që nga përshëndetja e parë.',
    },
  },
  {
    id: 'dorian',
    photo: 'https://framerusercontent.com/images/RH7Pq4AMn1qvxq6i2MzAfhZmhao.jpg?width=1400&height=1800',
    name: 'Dorian Leka',
    role: { en: 'Bakery Assistant', sq: 'Asistent Furre' },
    bio: {
      en: 'Prepares, glazes and presents the warm favorites you love every day.',
      sq: 'Ndihmon në përgatitjen dhe servirjen e ëmbëlsirave tuaja të preferuara.',
    },
  },
];

export const ABOUT_TIMELINE = [
  {
    year: '2022',
    title: { en: 'The First Batch', sq: 'Pjekja e Parë' },
    description: {
      en: 'Artizan Bakery began as a small-batch baking dream built around timeless butter pastry recipes.',
      sq: 'Artizan Bakery lindi si një ide artizanale rreth disa recetave të dashura të brumit me gjalpë.',
    },
  },
  {
    year: '2024',
    title: { en: 'A Place to Gather', sq: 'Një Vend Takimi' },
    description: {
      en: 'We opened our neighborhood bakehouse in Tirana, bringing fresh pastries and specialty coffee under one roof.',
      sq: 'Hapëm dyqanin tonë të lagjes në Tiranë, duke bashkuar pastiçerinë e freskët dhe kafen e veçantë.',
    },
  },
  {
    year: '2026',
    title: { en: 'More to Share', sq: 'Më Shumë për të Ndarë' },
    description: {
      en: 'We continue to grow our seasonal menu, welcome new faces and celebrate everyday moments.',
      sq: 'Vazhdojmë të zgjerojmë menunë sezonale, të mirëpresim miq të rinj dhe të festojmë çdo ditë.',
    },
  },
];

export const ABOUT_FAQS = [
  {
    q: { en: 'Do you bake fresh daily?', sq: 'A piqni freskët çdo ditë?' },
    a: {
      en: 'Yes. Our menu is prepared in small batches from 5:30 AM, with fresh bakes coming out throughout the day.',
      sq: 'Po. Menuja jonë përgatitet në sasi të vogla që në 05:30 të mëngjesit, me pjekje të freskëta gjatë gjithë ditës.',
    },
  },
  {
    q: { en: 'Do you offer vegetarian options?', sq: 'A keni opsione vegjetariane?' },
    a: {
      en: 'All of our pastries, cookies and cakes are vegetarian-friendly. Ask our team anytime for full ingredient details.',
      sq: 'Të gjitha pastat, biskotat dhe tortat tona janë vegjetariane. Pyesni ekipin tonë për përbërësit e detajuar.',
    },
  },
  {
    q: { en: 'Can I order a custom cake?', sq: 'A mund të porosis një tortë të personalizuar?' },
    a: {
      en: 'We welcome custom celebration cake orders. Use our Custom Cakes builder or contact us 48 hours ahead.',
      sq: 'Mirëpresim porosi për torta festash. Përdorni faqen Tortat Speciale ose na kontaktoni 48 orë më parë.',
    },
  },
  {
    q: { en: 'Do you have non-dairy milk?', sq: 'A dispononi qumësht bimor?' },
    a: {
      en: 'Yes, creamy oat milk and almond milk are available for all espresso, matcha and iced coffee drinks.',
      sq: 'Po, kemi qumësht tërshëre dhe bajameje për çdo ekspres, matcha apo pije të ftohtë.',
    },
  },
  {
    q: { en: 'Can I place a large or event order?', sq: 'A bëni porosi për evente ose grupe të mëdha?' },
    a: {
      en: 'Absolutely. Send us your event date, guest count and pastry selection via our Custom Cakes or Contact page.',
      sq: 'Patjetër. Na dërgoni datën e eventit dhe numrin e personave në faqen Tortat Speciale ose Kontakt.',
    },
  },
];

export const CONTACT_FAQS = [
  {
    q: { en: 'What are your opening hours?', sq: 'Cili është orari juaj i punës?' },
    a: {
      en: 'Monday to Friday 7:00 AM–8:00 PM, and Saturday to Sunday 8:00 AM–7:00 PM.',
      sq: 'E Hënë – E Premte 07:00–20:00, dhe E Shtunë – E Diel 08:00–19:00.',
    },
  },
  {
    q: { en: 'Can I reserve a cake or pastry box?', sq: 'A mund të rezervoj një tortë ose kuti me ëmbëlsira?' },
    a: {
      en: 'Yes! Use the Order Now bag or Custom Cakes studio and we will confirm promptly.',
      sq: 'Po! Përdorni shportën Porosit Tani ose studion e Tortave Speciale dhe do t’ju konfirmojmë menjëherë.',
    },
  },
  {
    q: { en: 'Where in Tirana are you located?', sq: 'Ku ndodheni në Tiranë?' },
    a: {
      en: 'You can find us at Rruga Myslym Shyri 42, Tirana — just a short walk from the center.',
      sq: 'Na gjeni në Rrugën Myslym Shyri 42, Tiranë — pak hapa larg qendrës.',
    },
  },
  {
    q: { en: 'How quickly do you reply to messages?', sq: 'Sa shpejt ktheni përgjigje?' },
    a: {
      en: 'Our front-of-house team replies to every message within the same business day.',
      sq: 'Ekipi ynë i kthen përgjigje çdo mesazhi brenda të njëjtës ditë pune.',
    },
  },
];
