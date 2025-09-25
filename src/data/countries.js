// data/countries.js
export const countriesData = [
  // EUROPE
  {
    id: 1,
    name: "France",
    welcome: "Bienvenue",
    nativeWelcome: "Bienvenue",
    flag: "🇫🇷",
    landmark: "Tour Eiffel",
    landmarkImage: "/images/landmarks/eiffel-tower.jpg",
    sound: "Bonjour, comment allez-vous ?",
    soundFile: "/sounds/greetings/french.mp3",
    position: { x: 48, y: 35 },
    color: "#00f5ff",
    continent: "Europe",
    cuisine: ["Croissants", "Fromages", "Coq au vin", "Ratatouille"],
    music: ["Chanson française", "Électro", "Variété"],
    language: "Français",
    population: "67,8 millions",
    capital: "Paris",
    currency: "Euro (€)",
    timeZone: "CET (UTC+1)",
    description: "La France, pays des lumières et de l'art de vivre, rayonne par sa culture, sa gastronomie et son patrimoine architectural exceptionnel.",
    culturalFacts: [
      "Berceau des droits de l'homme",
      "Plus de 400 variétés de fromage",
      "44 sites classés UNESCO"
    ]
  },
  {
    id: 2,
    name: "Spain",
    welcome: "¡Bienvenidos!",
    nativeWelcome: "¡Bienvenidos!",
    flag: "🇪🇸",
    landmark: "Sagrada Família",
    landmarkImage: "/images/landmarks/sagrada-familia.jpg",
    sound: "¡Hola! ¿Cómo estás?",
    soundFile: "/sounds/greetings/spanish.mp3",
    position: { x: 45, y: 42 },
    color: "#ff6b35",
    continent: "Europe",
    cuisine: ["Paella", "Tapas", "Jamón ibérico", "Gazpacho"],
    music: ["Flamenco", "Rumba", "Pop espagnol"],
    language: "Español",
    population: "47,4 millions",
    capital: "Madrid",
    currency: "Euro (€)",
    timeZone: "CET (UTC+1)",
    description: "L'Espagne enchante par ses traditions vibrantes, son architecture unique et sa joie de vivre contagieuse.",
    culturalFacts: [
      "Pays du flamenco et de la corrida",
      "17 communautés autonomes",
      "48 sites UNESCO"
    ]
  },
  {
    id: 3,
    name: "Germany",
    welcome: "Willkommen",
    nativeWelcome: "Willkommen",
    flag: "🇩🇪",
    landmark: "Porte de Brandebourg",
    landmarkImage: "/images/landmarks/brandenburg-gate.jpg",
    sound: "Guten Tag! Wie geht es Ihnen?",
    soundFile: "/sounds/greetings/german.mp3",
    position: { x: 52, y: 32 },
    color: "#ffaa00",
    continent: "Europe",
    cuisine: ["Bratwurst", "Sauerkraut", "Bretzel", "Strudel"],
    music: ["Musique classique", "Techno", "Schlager"],
    language: "Deutsch",
    population: "83,2 millions",
    capital: "Berlin",
    currency: "Euro (€)",
    timeZone: "CET (UTC+1)",
    description: "L'Allemagne allie tradition et innovation, reconnue pour son excellence technique et sa richesse culturelle.",
    culturalFacts: [
      "Pays des compositeurs classiques",
      "Leader en énergies renouvelables",
      "46 sites UNESCO"
    ]
  },

  // ASIE
  {
    id: 4,
    name: "Japan",
    welcome: "いらっしゃいませ",
    nativeWelcome: "いらっしゃいませ",
    flag: "🇯🇵",
    landmark: "Mont Fuji",
    landmarkImage: "/images/landmarks/mount-fuji.jpg",
    sound: "こんにちは、元気ですか？",
    soundFile: "/sounds/greetings/japanese.mp3",
    position: { x: 85, y: 45 },
    color: "#ff0080",
    continent: "Asie",
    cuisine: ["Sushi", "Ramen", "Tempura", "Miso"],
    music: ["J-Pop", "Musique traditionnelle", "Taiko"],
    language: "日本語 (Japonais)",
    population: "125,8 millions",
    capital: "Tokyo",
    currency: "Yen (¥)",
    timeZone: "JST (UTC+9)",
    description: "Le Japon fascine par son mélange unique de traditions millénaires et d'innovation technologique de pointe.",
    culturalFacts: [
      "Pays du soleil levant",
      "Art des jardins zen",
      "25 sites UNESCO"
    ]
  },
  {
    id: 5,
    name: "India",
    welcome: "स्वागत है",
    nativeWelcome: "नमस्ते",
    flag: "🇮🇳",
    landmark: "Taj Mahal",
    landmarkImage: "/images/landmarks/taj-mahal.jpg",
    sound: "नमस्ते, आप कैसे हैं?",
    soundFile: "/sounds/greetings/hindi.mp3",
    position: { x: 75, y: 55 },
    color: "#bf00ff",
    continent: "Asie",
    cuisine: ["Curry", "Biryani", "Naan", "Masala chai"],
    music: ["Bollywood", "Musique classique", "Bhangra"],
    language: "हिन्दी (Hindi), English",
    population: "1,38 milliards",
    capital: "New Delhi",
    currency: "Roupie indienne (₹)",
    timeZone: "IST (UTC+5:30)",
    description: "L'Inde éblouit par sa diversité culturelle extraordinaire, ses couleurs vibrantes et sa spiritualité profonde.",
    culturalFacts: [
      "Berceau de quatre religions majeures",
      "Plus de 700 langues parlées",
      "40 sites UNESCO"
    ]
  },
  {
    id: 6,
    name: "China",
    welcome: "欢迎",
    nativeWelcome: "欢迎",
    flag: "🇨🇳",
    landmark: "Grande Muraille",
    landmarkImage: "/images/landmarks/great-wall.jpg",
    sound: "你好，你好吗？",
    soundFile: "/sounds/greetings/chinese.mp3",
    position: { x: 78, y: 48 },
    color: "#ff4080",
    continent: "Asie",
    cuisine: ["Dim sum", "Canard laqué", "Hot pot", "Thé"],
    music: ["Musique traditionnelle", "C-Pop", "Opéra chinois"],
    language: "中文 (Chinois)",
    population: "1,41 milliards",
    capital: "Beijing",
    currency: "Yuan (¥)",
    timeZone: "CST (UTC+8)",
    description: "La Chine impressionne par son histoire millénaire, sa philosophie ancienne et sa modernisation spectaculaire.",
    culturalFacts: [
      "Civilisation de plus de 5000 ans",
      "Inventeur du papier et de la poudre",
      "56 sites UNESCO"
    ]
  },

  // AFRIQUE
  {
    id: 7,
    name: "Morocco",
    welcome: "مرحبا بكم",
    nativeWelcome: "أهلاً وسهلاً",
    flag: "🇲🇦",
    landmark: "Mosquée Hassan II",
    landmarkImage: "/images/landmarks/hassan-mosque.jpg",
    sound: "السلام عليكم، كيف حالك؟",
    soundFile: "/sounds/greetings/arabic.mp3",
    position: { x: 45, y: 48 },
    color: "#00ff80",
    continent: "Afrique",
    cuisine: ["Tagine", "Couscous", "Pastilla", "Thé à la menthe"],
    music: ["Gnawa", "Chaabi", "Andalous"],
    language: "العربية (Arabe), Amazigh",
    population: "37,5 millions",
    capital: "Rabat",
    currency: "Dirham (MAD)",
    timeZone: "WET (UTC+0)",
    description: "Le Maroc enchante par ses couleurs chatoyantes, ses marchés animés et l'hospitalité légendaire de son peuple.",
    culturalFacts: [
      "Carrefour entre l'Afrique et l'Europe",
      "Artisanat traditionnel raffiné",
      "9 sites UNESCO"
    ]
  },
  {
    id: 8,
    name: "Egypt",
    welcome: "أهلاً وسهلاً",
    nativeWelcome: "أهلاً وسهلاً",
    flag: "🇪🇬",
    landmark: "Pyramides de Gizeh",
    landmarkImage: "/images/landmarks/pyramids.jpg",
    sound: "أهلاً، إزيك؟",
    soundFile: "/sounds/greetings/egyptian.mp3",
    position: { x: 55, y: 52 },
    color: "#ffaa00",
    continent: "Afrique",
    cuisine: ["Koshari", "Ful medames", "Molokhia", "Baklava"],
    music: ["Musique arabe", "Folk", "Pop arabe"],
    language: "العربية (Arabe)",
    population: "104,3 millions",
    capital: "Le Caire",
    currency: "Livre égyptienne (EGP)",
    timeZone: "EET (UTC+2)",
    description: "L'Égypte fascine par son héritage pharaonique extraordinaire et sa position de berceau de la civilisation.",
    culturalFacts: [
      "Berceau de l'une des plus anciennes civilisations",
      "Trésor archéologique mondial",
      "7 sites UNESCO"
    ]
  },
  {
    id: 9,
    name: "South Africa",
    welcome: "Welcome / Welkom",
    nativeWelcome: "Sawubona",
    flag: "🇿🇦",
    landmark: "Table Mountain",
    landmarkImage: "/images/landmarks/table-mountain.jpg",
    sound: "Hello, how are you?",
    soundFile: "/sounds/greetings/english-sa.mp3",
    position: { x: 58, y: 78 },
    color: "#00f5ff",
    continent: "Afrique",
    cuisine: ["Braai", "Bobotie", "Biltong", "Rooibos"],
    music: ["Jazz", "Kwaito", "Amapiano"],
    language: "English, Afrikaans, Zulu, Xhosa",
    population: "60,4 millions",
    capital: "Le Cap / Pretoria / Bloemfontein",
    currency: "Rand (ZAR)",
    timeZone: "SAST (UTC+2)",
    description: "L'Afrique du Sud émerveille par sa diversité culturelle, ses paysages spectaculaires et son histoire de réconciliation.",
    culturalFacts: [
      "Nation arc-en-ciel",
      "11 langues officielles",
      "10 sites UNESCO"
    ]
  },

  // AMÉRIQUES
  {
    id: 10,
    name: "Brazil",
    welcome: "Bem-vindos",
    nativeWelcome: "Bem-vindos",
    flag: "🇧🇷",
    landmark: "Christ Rédempteur",
    landmarkImage: "/images/landmarks/christ-redeemer.jpg",
    sound: "Olá, como você está?",
    soundFile: "/sounds/greetings/portuguese.mp3",
    position: { x: 25, y: 65 },
    color: "#00ff40",
    continent: "Amérique du Sud",
    cuisine: ["Feijoada", "Açaí", "Churrasco", "Caipirinha"],
    music: ["Samba", "Bossa Nova", "Funk", "MPB"],
    language: "Português",
    population: "215,3 millions",
    capital: "Brasília",
    currency: "Real (BRL)",
    timeZone: "BRT (UTC-3)",
    description: "Le Brésil rayonne par sa joie de vivre contagieuse, ses rythmes endiablés et sa nature luxuriante.",
    culturalFacts: [
      "Pays du carnaval de Rio",
      "Plus grande biodiversité au monde",
      "23 sites UNESCO"
    ]
  },
  {
    id: 11,
    name: "Mexico",
    welcome: "¡Bienvenidos!",
    nativeWelcome: "¡Bienvenidos!",
    flag: "🇲🇽",
    landmark: "Chichen Itza",
    landmarkImage: "/images/landmarks/chichen-itza.jpg",
    sound: "¡Hola! ¿Cómo están?",
    soundFile: "/sounds/greetings/mexican.mp3",
    position: { x: 15, y: 48 },
    color: "#ff8040",
    continent: "Amérique du Nord",
    cuisine: ["Tacos", "Guacamole", "Mole", "Tequila"],
    music: ["Mariachi", "Banda", "Ranchera"],
    language: "Español",
    population: "128,9 millions",
    capital: "Mexico",
    currency: "Peso mexicain (MXN)",
    timeZone: "CST (UTC-6)",
    description: "Le Mexique captive par ses couleurs flamboyantes, son héritage précolombien et ses traditions festives.",
    culturalFacts: [
      "Berceau des civilisations Maya et Aztèque",
      "Jour des Morts patrimoine UNESCO",
      "35 sites UNESCO"
    ]
  },
  {
    id: 12,
    name: "Canada",
    welcome: "Welcome / Bienvenue",
    nativeWelcome: "Welcome / Bienvenue",
    flag: "🇨🇦",
    landmark: "Chutes du Niagara",
    landmarkImage: "/images/landmarks/niagara-falls.jpg",
    sound: "Hello / Salut, comment ça va ?",
    soundFile: "/sounds/greetings/canadian.mp3",
    position: { x: 18, y: 28 },
    color: "#ff4080",
    continent: "Amérique du Nord",
    cuisine: ["Poutine", "Sirop d'érable", "Tourtière", "Butter tarts"],
    music: ["Folk", "Country", "Indie rock"],
    language: "English, Français",
    population: "38,2 millions",
    capital: "Ottawa",
    currency: "Dollar canadien (CAD)",
    timeZone: "Multiple (UTC-3.5 à UTC-8)",
    description: "Le Canada séduit par ses espaces infinis, son multiculturalisme harmonieux et sa nature préservée.",
    culturalFacts: [
      "Pays bilingue officiel",
      "Plus long littoral au monde",
      "20 sites UNESCO"
    ]
  },

  // OCÉANIE
  {
    id: 13,
    name: "Australia",
    welcome: "G'day mate!",
    nativeWelcome: "G'day mate!",
    flag: "🇦🇺",
    landmark: "Opéra de Sydney",
    landmarkImage: "/images/landmarks/sydney-opera.jpg",
    sound: "Hello, how are you going?",
    soundFile: "/sounds/greetings/australian.mp3",
    position: { x: 82, y: 75 },
    color: "#40ff80",
    continent: "Océanie",
    cuisine: ["BBQ", "Vegemite", "Pavlova", "Lamington"],
    music: ["Rock", "Country", "Musique aborigène"],
    language: "English",
    population: "25,7 millions",
    capital: "Canberra",
    currency: "Dollar australien (AUD)",
    timeZone: "Multiple (UTC+8 à UTC+11)",
    description: "L'Australie étonne par sa faune unique, ses paysages spectaculaires et la culture aborigène millénaire.",
    culturalFacts: [
      "Plus ancienne culture continue au monde",
      "Continent-pays unique",
      "20 sites UNESCO"
    ]
  },
  {
    id: 14,
    name: "New Zealand",
    welcome: "Kia ora",
    nativeWelcome: "Kia ora",
    flag: "🇳🇿",
    landmark: "Milford Sound",
    landmarkImage: "/images/landmarks/milford-sound.jpg",
    sound: "Kia ora, how are you?",
    soundFile: "/sounds/greetings/maori.mp3",
    position: { x: 88, y: 82 },
    color: "#8040ff",
    continent: "Océanie",
    cuisine: ["Hangi", "Pavlova", "Fish and chips", "Kiwi"],
    music: ["Folk", "Reggae", "Musique maorie"],
    language: "English, Te reo Māori",
    population: "5,1 millions",
    capital: "Wellington",
    currency: "Dollar néo-zélandais (NZD)",
    timeZone: "NZST (UTC+12)",
    description: "La Nouvelle-Zélande enchante par ses fjords majestueux, sa culture maorie authentique et son mode de vie paisible.",
    culturalFacts: [
      "Premier pays à accorder le droit de vote aux femmes",
      "Terre du haka et des All Blacks",
      "3 sites UNESCO"
    ]
  }
]

// Données groupées par continent
export const countryByContinent = {
  "Europe": countriesData.filter(country => country.continent === "Europe"),
  "Asie": countriesData.filter(country => country.continent === "Asie"),
  "Afrique": countriesData.filter(country => country.continent === "Afrique"),
  "Amérique du Nord": countriesData.filter(country => country.continent === "Amérique du Nord"),
  "Amérique du Sud": countriesData.filter(country => country.continent === "Amérique du Sud"),
  "Océanie": countriesData.filter(country => country.continent === "Océanie")
}

// Statistiques des pays
export const countriesStats = {
  totalCountries: countriesData.length,
  totalPopulation: countriesData.reduce((sum, country) => {
    const pop = parseFloat(country.population.replace(/[^\d,]/g, '').replace(',', '.'))
    return sum + (isNaN(pop) ? 0 : pop)
  }, 0),
  totalLanguages: new Set(countriesData.flatMap(country => 
    country.language.split(', ')
  )).size,
  continentCount: Object.keys(countryByContinent).length
}

// Fonctions utilitaires
export const getCountryById = (id) => {
  return countriesData.find(country => country.id === id)
}

export const getCountriesByContinent = (continent) => {
  return countriesData.filter(country => country.continent === continent)
}

export const searchCountries = (query) => {
  const searchTerm = query.toLowerCase()
  return countriesData.filter(country =>
    country.name.toLowerCase().includes(searchTerm) ||
    country.continent.toLowerCase().includes(searchTerm) ||
    country.language.toLowerCase().includes(searchTerm) ||
    country.cuisine.some(dish => dish.toLowerCase().includes(searchTerm))
  )
}

export const getRandomCountry = () => {
  return countriesData[Math.floor(Math.random() * countriesData.length)]
}

export default countriesData