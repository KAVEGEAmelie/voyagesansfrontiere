// data/music.js
export const musicByContinent = {
  africa: {
    name: "Afrique",
    color: "#ff6b35",
    icon: "🌍",
    description: "Berceau de l'humanité et des rythmes originels qui ont influencé toute la musique mondiale",
    culturalSignificance: "La musique africaine utilise des rythmes complexes et des instruments traditionnels comme le djembé, la kalimba et la kora.",
    tracks: [
      {
        id: 1,
        title: "Afrobeat Spirit",
        artist: "Kuti Legacy",
        duration: "4:23",
        region: "Nigeria",
        genre: "Afrobeat",
        description: "Rythmes hypnotiques inspirés de Fela Kuti, père de l'Afrobeat",
        instruments: ["Saxophone", "Guitare", "Percussions", "Cuivres"],
        year: 2023,
        audioFile: "/audio/africa/afrobeat-spirit.mp3",
        coverImage: "/images/music/afrobeat-spirit.jpg"
      },
      {
        id: 2,
        title: "Desert Dreams",
        artist: "Sahara Winds",
        duration: "3:45",
        region: "Morocco",
        genre: "Gnawa",
        description: "Mélodie mystique du désert du Sahara avec influences berbères",
        instruments: ["Oud", "Qarqaba", "Sintir", "Bendir"],
        year: 2023,
        audioFile: "/audio/africa/desert-dreams.mp3",
        coverImage: "/images/music/desert-dreams.jpg"
      },
      {
        id: 3,
        title: "Ubuntu Soul",
        artist: "Cape Town Collective",
        duration: "5:12",
        region: "South Africa",
        genre: "Jazz africain",
        description: "L'esprit Ubuntu exprimé en mélodie jazz moderne",
        instruments: ["Piano", "Saxophone", "Contrebasse", "Marimba"],
        year: 2023,
        audioFile: "/audio/africa/ubuntu-soul.mp3",
        coverImage: "/images/music/ubuntu-soul.jpg"
      },
      {
        id: 4,
        title: "Nile Rhythms",
        artist: "Cairo Sessions",
        duration: "4:01",
        region: "Egypt",
        genre: "Musique arabe moderne",
        description: "Fusion entre traditions pharaoniques et sonorités contemporaines",
        instruments: ["Ney", "Darbuka", "Qanun", "Violon"],
        year: 2023,
        audioFile: "/audio/africa/nile-rhythms.mp3",
        coverImage: "/images/music/nile-rhythms.jpg"
      }
    ]
  },

  asia: {
    name: "Asie",
    color: "#ff0080",
    icon: "🎋",
    description: "Continent de la sagesse millénaire et de l'innovation musicale, mélange de spiritualité et de modernité",
    culturalSignificance: "La musique asiatique privilégie l'harmonie et l'équilibre, avec des gammes pentatoniques et des philosophies profondes.",
    tracks: [
      {
        id: 5,
        title: "Sakura Meditation",
        artist: "Zen Garden",
        duration: "6:18",
        region: "Japan",
        genre: "Ambient japonais",
        description: "Sérénité des cerisiers en fleurs capturée en musique contemplative",
        instruments: ["Koto", "Shakuhachi", "Bol tibétain", "Synthétiseur"],
        year: 2023,
        audioFile: "/audio/asia/sakura-meditation.mp3",
        coverImage: "/images/music/sakura-meditation.jpg"
      },
      {
        id: 6,
        title: "Bollywood Fusion",
        artist: "Mumbai Express",
        duration: "4:35",
        region: "India",
        genre: "World Fusion",
        description: "Explosion de couleurs musicales entre tradition et modernité",
        instruments: ["Sitar", "Tabla", "Synthétiseur", "Violon"],
        year: 2023,
        audioFile: "/audio/asia/bollywood-fusion.mp3",
        coverImage: "/images/music/bollywood-fusion.jpg"
      },
      {
        id: 7,
        title: "Silk Road",
        artist: "Ancient Paths",
        duration: "7:22",
        region: "China",
        genre: "Musique traditionnelle chinoise",
        description: "Voyage musical sur l'ancienne route de la soie",
        instruments: ["Erhu", "Guzheng", "Pipa", "Dizi"],
        year: 2023,
        audioFile: "/audio/asia/silk-road.mp3",
        coverImage: "/images/music/silk-road.jpg"
      },
      {
        id: 8,
        title: "K-Pop Revolution",
        artist: "Seoul Stars",
        duration: "3:28",
        region: "South Korea",
        genre: "K-Pop",
        description: "Énergie coréenne moderne qui conquiert le monde",
        instruments: ["Synthétiseur", "Guitare électrique", "Batterie", "Voix"],
        year: 2023,
        audioFile: "/audio/asia/kpop-revolution.mp3",
        coverImage: "/images/music/kpop-revolution.jpg"
      }
    ]
  },

  europe: {
    name: "Europe",
    color: "#00f5ff",
    icon: "🏰",
    description: "Berceau de la musique classique et de nombreux genres modernes, riche d'une diversité culturelle exceptionnelle",
    culturalSignificance: "L'Europe a donné naissance à la musique classique, l'opéra, et a influencé le développement de la plupart des genres musicaux modernes.",
    tracks: [
      {
        id: 9,
        title: "Flamenco Passion",
        artist: "Andalusian Fire",
        duration: "4:55",
        region: "Spain",
        genre: "Flamenco",
        description: "Passion espagnole exprimée à travers la danse et la guitare",
        instruments: ["Guitare flamenca", "Castagnettes", "Cajón", "Voix"],
        year: 2023,
        audioFile: "/audio/europe/flamenco-passion.mp3",
        coverImage: "/images/music/flamenco-passion.jpg"
      },
      {
        id: 10,
        title: "Alpine Echoes",
        artist: "Mountain Strings",
        duration: "5:33",
        region: "Switzerland",
        genre: "Folk alpin",
        description: "Échos des montagnes suisses portés par l'accordéon et le cor des Alpes",
        instruments: ["Accordéon", "Cor des Alpes", "Violon", "Dulcimer"],
        year: 2023,
        audioFile: "/audio/europe/alpine-echoes.mp3",
        coverImage: "/images/music/alpine-echoes.jpg"
      },
      {
        id: 11,
        title: "Celtic Winds",
        artist: "Irish Mist",
        duration: "4:17",
        region: "Ireland",
        genre: "Musique celtique",
        description: "Vents mystiques des terres celtes portés par la cornemuse et le fiddle",
        instruments: ["Cornemuse", "Fiddle", "Bodhrán", "Tin whistle"],
        year: 2023,
        audioFile: "/audio/europe/celtic-winds.mp3",
        coverImage: "/images/music/celtic-winds.jpg"
      },
      {
        id: 12,
        title: "Midnight in Paris",
        artist: "Seine Café",
        duration: "3:52",
        region: "France",
        genre: "Chanson française",
        description: "Nostalgie parisienne dans l'esprit de la chanson française intemporelle",
        instruments: ["Accordéon", "Piano", "Contrebasse", "Voix"],
        year: 2023,
        audioFile: "/audio/europe/midnight-paris.mp3",
        coverImage: "/images/music/midnight-paris.jpg"
      }
    ]
  },

  america: {
    name: "Amériques",
    color: "#bf00ff",
    icon: "🗽",
    description: "Creuset musical du monde moderne, des rythmes indigènes au jazz, en passant par la salsa et le rock",
    culturalSignificance: "Les Amériques ont créé des genres révolutionnaires comme le jazz, le blues, la salsa, le tango et le rock, influençant toute la musique contemporaine.",
    tracks: [
      {
        id: 13,
        title: "Jazz Legends",
        artist: "Harlem Nights",
        duration: "6:45",
        region: "USA",
        genre: "Jazz",
        description: "Hommage aux légendes du jazz dans l'esprit des clubs de Harlem",
        instruments: ["Saxophone", "Trompette", "Piano", "Contrebasse", "Batterie"],
        year: 2023,
        audioFile: "/audio/america/jazz-legends.mp3",
        coverImage: "/images/music/jazz-legends.jpg"
      },
      {
        id: 14,
        title: "Samba Carnival",
        artist: "Rio Beats",
        duration: "4:12",
        region: "Brazil",
        genre: "Samba",
        description: "Énergie explosive du carnaval de Rio portée par les percussions",
        instruments: ["Surdo", "Tamborim", "Cuíca", "Agogô", "Cavaquinho"],
        year: 2023,
        audioFile: "/audio/america/samba-carnival.mp3",
        coverImage: "/images/music/samba-carnival.jpg"
      },
      {
        id: 15,
        title: "Tango Argentino",
        artist: "Buenos Aires",
        duration: "5:28",
        region: "Argentina",
        genre: "Tango",
        description: "Passion argentine exprimée dans la danse la plus sensuelle au monde",
        instruments: ["Bandonéon", "Violon", "Piano", "Guitare", "Contrebasse"],
        year: 2023,
        audioFile: "/audio/america/tango-argentino.mp3",
        coverImage: "/images/music/tango-argentino.jpg"
      },
      {
        id: 16,
        title: "Reggae Vibes",
        artist: "Kingston Roots",
        duration: "4:33",
        region: "Jamaica",
        genre: "Reggae",
        description: "Messages de paix et d'amour portés par les rythmes reggae authentiques",
        instruments: ["Guitare", "Basse", "Batterie", "Orgue", "Voix"],
        year: 2023,
        audioFile: "/audio/america/reggae-vibes.mp3",
        coverImage: "/images/music/reggae-vibes.jpg"
      }
    ]
  },

  oceania: {
    name: "Océanie",
    color: "#00ff80",
    icon: "🏄‍♂️",
    description: "Traditions musicales ancestrales des peuples du Pacifique mélangées aux influences modernes",
    culturalSignificance: "La musique océanienne préserve des traditions de 60 000 ans tout en s'adaptant aux influences contemporaines.",
    tracks: [
      {
        id: 17,
        title: "Didgeridoo Dreams",
        artist: "Outback Sounds",
        duration: "8:15",
        region: "Australia",
        genre: "Musique aborigène",
        description: "Sons hypnotiques du plus ancien instrument à vent du monde",
        instruments: ["Didgeridoo", "Clap sticks", "Bullroarer"],
        year: 2023,
        audioFile: "/audio/oceania/didgeridoo-dreams.mp3",
        coverImage: "/images/music/didgeridoo-dreams.jpg"
      },
      {
        id: 18,
        title: "Island Paradise",
        artist: "Pacific Waves",
        duration: "4:07",
        region: "Fiji",
        genre: "Musique des îles",
        description: "Paradis tropical exprimé en mélodies douces et percussions océaniennes",
        instruments: ["Ukulélé", "Steel guitar", "Percussions", "Conque"],
        year: 2023,
        audioFile: "/audio/oceania/island-paradise.mp3",
        coverImage: "/images/music/island-paradise.jpg"
      },
      {
        id: 19,
        title: "Maori Chants",
        artist: "Aotearoa Spirit",
        duration: "5:44",
        region: "New Zealand",
        genre: "Musique maorie",
        description: "Chants traditionnels maoris célébrant la terre et les ancêtres",
        instruments: ["Pūtōrino", "Kōauau", "Voix traditionnelles"],
        year: 2023,
        audioFile: "/audio/oceania/maori-chants.mp3",
        coverImage: "/images/music/maori-chants.jpg"
      },
      {
        id: 20,
        title: "Tropical Sunset",
        artist: "Polynesian Dreams",
        duration: "3:59",
        region: "Tahiti",
        genre: "Musique polynésienne",
        description: "Couchers de soleil tropicaux accompagnés de mélodies polynésiennes envoûtantes",
        instruments: ["Ukulélé tahitien", "To'ere", "Guitare", "Voix polynésiennes"],
        year: 2023,
        audioFile: "/audio/oceania/tropical-sunset.mp3",
        coverImage: "/images/music/tropical-sunset.jpg"
      }
    ]
  }
}

// Tous les morceaux dans un seul tableau
export const allTracks = Object.values(musicByContinent)
  .flatMap(continent => continent.tracks)

// Statistiques musicales
export const musicStats = {
  totalTracks: allTracks.length,
  totalDuration: allTracks.reduce((sum, track) => {
    const [minutes, seconds] = track.duration.split(':').map(Number)
    return sum + (minutes * 60) + seconds
  }, 0),
  continentsCount: Object.keys(musicByContinent).length,
  genresCount: new Set(allTracks.map(track => track.genre)).size,
  artistsCount: new Set(allTracks.map(track => track.artist)).size,
  regionsCount: new Set(allTracks.map(track => track.region)).size
}

// Genres musicaux par popularité
export const genresByPopularity = allTracks
  .reduce((acc, track) => {
    acc[track.genre] = (acc[track.genre] || 0) + 1
    return acc
  }, {})

// Fonctions utilitaires
export const getTrackById = (id) => {
  return allTracks.find(track => track.id === id)
}

export const getTracksByContinent = (continentKey) => {
  return musicByContinent[continentKey]?.tracks || []
}

export const getTracksByGenre = (genre) => {
  return allTracks.filter(track => 
    track.genre.toLowerCase().includes(genre.toLowerCase())
  )
}

export const getTracksByRegion = (region) => {
  return allTracks.filter(track => 
    track.region.toLowerCase().includes(region.toLowerCase())
  )
}

export const searchTracks = (query) => {
  const searchTerm = query.toLowerCase()
  return allTracks.filter(track =>
    track.title.toLowerCase().includes(searchTerm) ||
    track.artist.toLowerCase().includes(searchTerm) ||
    track.genre.toLowerCase().includes(searchTerm) ||
    track.region.toLowerCase().includes(searchTerm) ||
    track.description.toLowerCase().includes(searchTerm) ||
    track.instruments.some(instrument => 
      instrument.toLowerCase().includes(searchTerm)
    )
  )
}

export const getRandomTrack = () => {
  return allTracks[Math.floor(Math.random() * allTracks.length)]
}

export const getTracksByInstrument = (instrument) => {
  return allTracks.filter(track =>
    track.instruments.some(inst => 
      inst.toLowerCase().includes(instrument.toLowerCase())
    )
  )
}

// Playlists thématiques
export const thematicPlaylists = {
  "Détente et Méditation": [1, 5, 7, 17, 19],
  "Énergie et Danse": [2, 6, 8, 14, 16],
  "Traditions Ancestrales": [3, 7, 9, 17, 19],
  "Fusion Moderne": [4, 6, 8, 12, 15],
  "Spiritualité": [5, 11, 17, 19],
  "Fête et Célébration": [1, 6, 9, 14, 18]
}

export const getPlaylist = (playlistName) => {
  const trackIds = thematicPlaylists[playlistName] || []
  return trackIds.map(id => getTrackById(id)).filter(Boolean)
}

// Export par défaut
export default musicByContinent