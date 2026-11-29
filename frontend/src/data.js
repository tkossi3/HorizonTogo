const photo = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const hotels = [
  { id: "h1", type: "hotel", name: "Hôtel 2 Février", city: "Lomé", emoji: "🏨", img: photo("photo-1566073771259-6a8506099945"), rating: 4.8, reviews: 320, price: 85000, desc: "Une adresse emblématique au cœur de Lomé, avec chambres élégantes, piscine et vue sur la ville." },
  { id: "h2", type: "hotel", name: "ONOMO Hotel Lomé", city: "Lomé", emoji: "🏨", img: photo("photo-1542314831-068cd1dbfeeb"), rating: 4.1, reviews: 210, price: 70000, desc: "Un hôtel contemporain entre centre-ville et océan, idéal pour un séjour confortable." },
  { id: "h3", type: "hotel", name: "Oasis Hôtel", city: "Lomé", emoji: "🌴", img: photo("photo-1571896349842-33c89424de2d"), rating: 4.6, reviews: 185, price: 45000, desc: "Un havre de paix avec piscine, jardin tropical et cuisine aux saveurs locales." },
  { id: "h4", type: "hotel", name: "Hôtel Parc Résidence", city: "Kpalimé", emoji: "⛰️", img: photo("photo-1564013799919-ab600027ffc6"), rating: 4.7, reviews: 210, price: 38000, desc: "Des chambres lumineuses au pied des montagnes, parfaites pour explorer la région des Plateaux." },
  { id: "h5", type: "hotel", name: "Hôtel Luxembourg", city: "Atakpamé", emoji: "🌿", img: photo("photo-1566073771259-6a8506099945"), rating: 3.2, reviews: 110, price: 32000, desc: "Un refuge paisible et accueillant, situé à proximité des commerces et des promenades." },
  { id: "r1", type: "restaurant", name: "Restaurant Table du DG", city: "Lomé", emoji: "🍽️", img: photo("photo-1414235077428-338989a2e8c0"), rating: 4.6, reviews: 87, price: 15000, desc: "Une cuisine raffinée et des spécialités locales revisitées, servies dans un cadre chaleureux." },
  { id: "r2", type: "restaurant", name: "Restaurant Café Sud", city: "Lomé", emoji: "🍲", img: photo("photo-1517248135467-4c7edcad34c4"), rating: 4.7, reviews: 94, price: 9000, desc: "Une belle terrasse, des produits frais et une carte généreuse à partager en famille." },
  { id: "r3", type: "restaurant", name: "Restaurant Songhaï", city: "Lomé", emoji: "☕", img: photo("photo-1514933651103-005eec06c04b"), rating: 3.6, reviews: 102, price: 6000, desc: "Des plats du jour inspirés des cuisines du monde et une ambiance conviviale." },
  { id: "r4", type: "restaurant", name: "Akwaba Pool Bar & Grill", city: "Lomé", emoji: "🥗", img: photo("photo-1547592180-85f173990554"), rating: 4.7, reviews: 256, price: 12000, desc: "Grillades, cocktails et piscine pour profiter d'une journée ensoleillée." },
  { id: "r5", type: "restaurant", name: "Restaurant Dumenu", city: "Aného", emoji: "🍛", img: photo("photo-1555396273-367ea4eb4db5"), rating: 3.9, reviews: 102, price: 7000, desc: "Une cuisine de saison à déguster dans un cadre paisible et plein de charme." },
  { id: "r6", type: "restaurant", name: "Les Délices d'Agbémigan", city: "Kpalimé", emoji: "🥘", img: photo("photo-1559339352-11d035aa65de"), rating: 2.9, reviews: 62, price: 5000, desc: "Des recettes généreuses et des produits du terroir au cœur de Kpalimé." },
  { id: "r7", type: "restaurant", name: "Restaurant Chez Fanny", city: "Kpalimé", emoji: "🍴", img: photo("photo-1517248135467-4c7edcad34c4"), rating: 3.9, reviews: 110, price: 8000, desc: "Une adresse simple et chaleureuse pour découvrir les saveurs de la région." },
  { id: "r8", type: "restaurant", name: "Restaurant Sahelien", city: "Atakpamé", emoji: "🥘", img: photo("photo-1414235077428-338989a2e8c0"), rating: 3.6, reviews: 300, price: 6000, desc: "Une table conviviale qui met à l'honneur les recettes traditionnelles." },
];

export const sites = [
  { id: "s1", type: "site", name: "Palais de Lomé", city: "Lomé", emoji: "🏛️", img: photo("photo-1511818966892-d7d671e672a2"), rating: 4.3, reviews: 676, desc: "Situé en bord de mer, au cœur d'un parc de onze hectares, le Palais de Lomé est un lieu vivant de culture et de patrimoine." },
  { id: "s2", type: "site", name: "Maison des Esclaves", city: "Aného", emoji: "🕯️", img: photo("photo-1518709268805-4e9042af9f23"), rating: 4.5, reviews: 373, desc: "Un lieu de mémoire poignant et essentiel à l'histoire de la traite négrière sur la côte togolaise." },
  { id: "s3", type: "site", name: "Château Vial", city: "Kpalimé", emoji: "🏰", img: photo("photo-1511818966892-d7d671e672a2"), rating: 4.1, reviews: 277, desc: "Perché sur les hauteurs verdoyantes d'Agomé-Yoh, le Château Vial est un lieu chargé d'histoire." },
  { id: "s4", type: "site", name: "Cascade de Kpimé", city: "Kpalimé", emoji: "💧", img: photo("photo-1433086966358-54859d0ed716"), rating: 4.5, reviews: 114, desc: "Une chute d'eau nichée dans la forêt, idéale pour une journée au grand air." },
  { id: "s5", type: "site", name: "Tour de l'Amour", city: "Atakpamé", emoji: "🗼", img: photo("photo-1519681393784-d120267933ba"), rating: 4.0, reviews: 120, desc: "Un point de vue remarquable sur les collines et les paysages des Plateaux." },
  { id: "s6", type: "site", name: "Cascade d'Yikpa", city: "Kpalimé", emoji: "🌊", img: photo("photo-1433086966358-54859d0ed716"), rating: 4.7, reviews: 111, desc: "Une cascade impressionnante au cœur d'un environnement naturel préservé." },
  { id: "s7", type: "site", name: "Togoville", city: "Togoville", emoji: "🛶", img: photo("photo-1500375592092-40eb2168fd21"), rating: 4.6, reviews: 198, desc: "Village historique au bord du lac Togo, connu pour son patrimoine et ses traversées en pirogue." },
];

export const articles = [
  {
    id: "a1", cat: "Nature & Aventure", title: "24h à Lomé, entre plage et marché", read: 6,
    img: photo("photo-1500530855697-b586d89ba3ee"), secondaryImg: photo("photo-1507525428034-b723cf961d3e"),
    excerpt: "Lomé, capitale animée du Togo, se vit au rythme de ses marchés, de ses plages et de sa douceur de vivre.",
    sections: [
      ["Matin : douceur et soleil chaud", "Commencez votre journée face à l'océan. Laissez-vous porter par les couleurs du Grand Marché, les étals d'épices et les sourires des artisans."],
      ["Midi : immersion dans l'authenticité", "Goûtez aux spécialités locales dans une petite adresse du centre-ville, puis prenez le temps de découvrir les quartiers à votre rythme."],
      ["Après-midi : culture et détente", "Le Palais de Lomé et ses jardins offrent une belle parenthèse culturelle avant une promenade au bord de l'eau."],
      ["Soirée : saveurs et rythme de la ville", "Terminez la journée autour d'un plat togolais et profitez de l'atmosphère chaleureuse de la capitale."],
    ],
  },
  {
    id: "a2", cat: "Histoire & culture", title: "Aného, la mémoire et le bord de plage", read: 8,
    img: photo("photo-1519681393784-d120267933ba"), secondaryImg: photo("photo-1500375592092-40eb2168fd21"),
    excerpt: "Ancienne capitale, Aného conjugue patrimoine, récits et paysages de la côte.",
    sections: [
      ["Un passé colonial palpable", "Parcourez les rues anciennes et découvrez les lieux qui racontent l'histoire de cette ville côtière."],
      ["Le marché et la vie locale", "Au marché, les couleurs, les produits du quotidien et les échanges racontent la vie d'Aného."],
      ["La plage : mémoire et tranquillité", "La côte invite à ralentir, à écouter l'océan et à découvrir un autre visage du littoral togolais."],
    ],
  },
  {
    id: "a3", cat: "Gastronomie locale", title: "Ayimolou, le plat qui rassemble", read: 5,
    img: photo("photo-1547592180-85f173990554"),
    excerpt: "Du riz, des haricots et une généreuse touche de piment : cap sur un classique de la cuisine togolaise.",
    sections: [
      ["Un plat populaire, un goût unique", "L'ayimolou accompagne les journées togolaises. Sa recette simple est sublimée par les sauces et condiments de chaque quartier."],
      ["Pour quel moment ?", "Au petit-déjeuner ou pour une pause gourmande, ce plat généreux se partage volontiers."],
    ],
  },
  {
    id: "a4", cat: "Tradition & vie locale", title: "Le lac Togo, au rythme du village", read: 7,
    img: photo("photo-1500375592092-40eb2168fd21"),
    excerpt: "Un autre visage du voyage, entre pirogues, villages lacustres et douceur de vivre.",
    sections: [
      ["Les villages lacustres : un mode de vie traditionnel", "Sur le lac Togo, les communautés vivent au rythme de l'eau et de la pêche. Une rencontre respectueuse permet de mieux comprendre leurs traditions."],
      ["Cuisine et vie quotidienne", "Prenez le temps d'échanger, de goûter aux produits locaux et d'observer les paysages qui changent au fil de la journée."],
    ],
  },
];

export const heroPhotos = [
  { img: photo("photo-1500530855697-b586d89ba3ee", 600), alt: "Paysage de montagne au coucher du soleil" },
  { img: photo("photo-1507525428034-b723cf961d3e", 600), alt: "Plage ensoleillée" },
  { img: photo("photo-1511818966892-d7d671e672a2", 600), alt: "Architecture patrimoniale" },
  { img: photo("photo-1547592180-85f173990554", 600), alt: "Cuisine aux couleurs du voyage" },
  { img: photo("photo-1517248135467-4c7edcad34c4", 600), alt: "Restaurant convivial" },
  { img: photo("photo-1433086966358-54859d0ed716", 600), alt: "Cascade dans la forêt" },
];

export const team = [
  { name: "Salomé WODOMÉ", role: "Designer Web & Tech", img: photo("photo-1534528741775-53994a69daeb", 500) },
  { name: "Kossivi Tinè KOSSI", role: "Développeur Web", img: photo("photo-1500648767791-00dcc994a43e", 500) },
];

export const partners = [
  { name: "Ministère de la Culture du Tourisme et des Loisirs", img: photo("photo-1486406146926-c627a92ad1ab", 600) },
  { name: "Le Palais des Gouverneurs du Togo", img: photo("photo-1511818966892-d7d671e672a2", 600) },
];

export const fmt = (n) => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
