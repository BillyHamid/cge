const PROPERTIES = [
  {
    id: 1,
    ref: "Lotus-F4",
    title: "Villa Lotus F4",
    type: "neuf",
    transaction: "vente",
    price: 61400000,
    currency: "XOF",
    city: "Ouagadougou",
    neighborhood: "Ville Nouvelle de Yennenga",
    surface: 165.65,
    land: 300,
    rooms: 4,
    bedrooms: 3,
    bathrooms: 2,
    garage: true,
    pool: false,
    description: "La Lotus est disponible sur la résidence Yelba Prestige, nichée au Sud de la Ville Nouvelle de Yennenga en F4 et F5. Finitions haut de gamme, cadre verdoyant, sécurité 24h/24.",
    images: [
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163433/163433035_1.jpg?1722441899",
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163433/163433035_2.jpg?1722441899"
    ],
    features: ["Cuisine équipée","Terrasse","Parking","Sécurité 24h","Eau & Électricité"],
    badge: "Nouveau",
    badgeColor: "gold"
  },
  {
    id: 2,
    ref: "Papyrus-F4",
    title: "Villa Papyrus F4",
    type: "neuf",
    transaction: "vente",
    price: 41500000,
    currency: "XOF",
    city: "Ouagadougou",
    neighborhood: "Ville Nouvelle de Yennenga",
    surface: 125.7,
    land: 300,
    rooms: 4,
    bedrooms: 3,
    bathrooms: 2,
    garage: false,
    pool: false,
    description: "La Papyrus est disponible sur la résidence Yelba Prestige. Conception moderne alliant confort et praticité pour la famille africaine.",
    images: [
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163432/163432941_1.jpg?1722440707",
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163432/163432941_2.jpg?1722440707"
    ],
    features: ["Terrasse","Parking","Jardin","Eau & Électricité"],
    badge: "Populaire",
    badgeColor: "blue"
  },
  {
    id: 3,
    ref: "Vanille-F3",
    title: "Villa Vanille F3",
    type: "neuf",
    transaction: "vente",
    price: 32200000,
    currency: "XOF",
    city: "Ouagadougou",
    neighborhood: "Yelba Confort",
    surface: 95.9,
    land: 310,
    rooms: 4,
    bedrooms: 3,
    bathrooms: 1,
    garage: false,
    pool: false,
    description: "La Vanille est disponible en version senior et junior sur la résidence Yelba Confort, au Sud Est de la Ville Nouvelle de Yennenga. Idéale pour primo-accédants.",
    images: [
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163406/163406680_1.jpg?1722442365",
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163406/163406680_2.jpg?1722442365"
    ],
    features: ["Parking","Jardin","Eau & Électricité"],
    badge: "Accessible",
    badgeColor: "green"
  },
  {
    id: 4,
    ref: "Baobab-F5",
    title: "Villa Baobab F5",
    type: "neuf",
    transaction: "vente",
    price: 78500000,
    currency: "XOF",
    city: "Ouagadougou",
    neighborhood: "Cité Baobab",
    surface: 210,
    land: 400,
    rooms: 6,
    bedrooms: 5,
    bathrooms: 3,
    garage: true,
    pool: true,
    description: "La Villa Baobab offre un cadre de vie exceptionnel avec piscine privée, double garage et grand jardin paysager. Idéale pour les grandes familles.",
    images: [
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163406/163406680_3.jpg?1722442365",
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163406/163406680_4.jpg?1722442365"
    ],
    features: ["Piscine","Double garage","Cuisine équipée","Terrasse","Jardin","Sécurité 24h"],
    badge: "Premium",
    badgeColor: "purple"
  },
  {
    id: 5,
    ref: "Jasmin-F3",
    title: "Appartement Jasmin F3",
    type: "neuf",
    transaction: "vente",
    price: 22800000,
    currency: "XOF",
    city: "Ouagadougou",
    neighborhood: "Tour CGE",
    surface: 78,
    land: null,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 1,
    garage: false,
    pool: false,
    description: "Appartement moderne au sein de La Tour CGE, le premier immeuble résidentiel de standing à Ouagadougou. Vue panoramique sur la ville.",
    images: [
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163433/163433035_2.jpg?1722441899",
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163432/163432941_2.jpg?1722440707"
    ],
    features: ["Ascenseur","Gardiennage","Vue panoramique","Parking sous-sol"],
    badge: "En hauteur",
    badgeColor: "teal"
  },
  {
    id: 6,
    ref: "Manguier-F4",
    title: "Villa Manguier F4",
    type: "maison",
    transaction: "vente",
    price: 55000000,
    currency: "XOF",
    city: "Ouagadougou",
    neighborhood: "Cité Jardin",
    surface: 140,
    land: 350,
    rooms: 5,
    bedrooms: 4,
    bathrooms: 2,
    garage: true,
    pool: false,
    description: "Belle villa dans la Cité Jardin, un cadre calme et verdoyant. Architecture africaine moderne avec finitions soignées et espace de vie généreux.",
    images: [
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163432/163432941_1.jpg?1722440707",
      "https://medias.consortium-immobilier.fr/photos_immo_formats/451_339/163406/163406680_1.jpg?1722442365"
    ],
    features: ["Garage","Jardin","Terrasse","Cuisine équipée","Eau & Électricité"],
    badge: null,
    badgeColor: null
  }
];

const PROGRAMS = [
  {
    id: 1,
    name: "Ville Nouvelle de Yennenga",
    slug: "yennenga",
    description: "Un projet urbain d'envergure au sud de Ouagadougou. Plus de 3000 logements répartis sur 300 hectares avec commerces, écoles et espaces verts.",
    image: "https://www.cgeimmobilier.com/assets/images/efficacite.jpg",
    count: 12,
    status: "En cours",
    location: "Sud de Ouagadougou"
  },
  {
    id: 2,
    name: "Cité Baobab",
    slug: "baobab",
    description: "Un ensemble résidentiel haut standing avec des villas spacieuses et sécurisées dans un cadre verdoyant, idéal pour les familles aisées.",
    image: "https://www.cgeimmobilier.com/assets/images/equipe.jpg",
    count: 8,
    status: "Livraison imminente",
    location: "Secteur 15, Ouagadougou"
  },
  {
    id: 3,
    name: "La Tour CGE",
    slug: "tour-cge",
    description: "Premier immeuble résidentiel de standing à Ouagadougou. Des appartements modernes avec vue panoramique sur la ville, au cœur du quartier d'affaires.",
    image: "https://www.cgeimmobilier.com/assets/images/creativite.jpg",
    count: 24,
    status: "Pré-vente",
    location: "Centre-ville, Ouagadougou"
  },
  {
    id: 4,
    name: "Cité Jardin",
    slug: "cite-jardin",
    description: "Des villas de caractère au milieu d'espaces verts luxuriants. Un cadre de vie exceptionnel alliant nature et modernité pour votre famille.",
    image: "https://www.cgeimmobilier.com/assets/images/relation.jpg",
    count: 6,
    status: "Disponible",
    location: "Secteur 28, Ouagadougou"
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Aminata Ouédraogo",
    role: "Propriétaire - Villa Lotus",
    text: "CGE Immobilier a transformé notre rêve en réalité. Un suivi professionnel de A à Z, une qualité de construction irréprochable. Nous sommes très satisfaits de notre villa.",
    rating: 5,
    avatar: "AO"
  },
  {
    id: 2,
    name: "Moussa Traoré",
    role: "Propriétaire - Appartement Tour CGE",
    text: "Un investissement sûr et rentable. L'équipe est disponible, réactive et transparente. Je recommande vivement CGE Immobilier à tous ceux qui veulent investir dans la pierre.",
    rating: 5,
    avatar: "MT"
  },
  {
    id: 3,
    name: "Fatimata Sawadogo",
    role: "Propriétaire - Cité Jardin",
    text: "Nous avons acquis notre maison grâce au programme de financement CGE. Les mensualités sont adaptées à notre budget. Merci pour cet accompagnement personnalisé.",
    rating: 4,
    avatar: "FS"
  },
  {
    id: 4,
    name: "Ibrahim Kaboré",
    role: "Propriétaire - Villa Papyrus",
    text: "La qualité des matériaux et le respect des délais nous ont agréablement surpris. Une entreprise sérieuse qui tient ses engagements. Je suis un client satisfait.",
    rating: 5,
    avatar: "IK"
  }
];

const STATS = [
  { value: "10 000+", label: "Familles accompagnées", icon: "users" },
  { value: "30+", label: "Années d'expérience", icon: "building" },
  { value: "5 000+", label: "Logements livrés", icon: "home" },
  { value: "3", label: "Agences à Ouagadougou", icon: "map-pin" }
];
