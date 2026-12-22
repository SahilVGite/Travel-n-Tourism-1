// wiki = Wikipedia article slug (images + descriptions are fetched live from Wikipedia)
// region: india | world   theme: historical | modern | nature | beach | spiritual | adventure
const P = (wiki, name, country, region, theme, lat, lng, best, tag) => ({ wiki, name, country, region, theme, lat, lng, best, tag })

export const places = [
  // ---------- INDIA ----------
  P('Taj_Mahal', 'Taj Mahal', 'Agra, India', 'india', 'historical', 27.175, 78.042, 'Oct – Mar', 'A teardrop of marble on the Yamuna'),
  P('Amer_Fort', 'Amer Fort', 'Jaipur, India', 'india', 'historical', 26.985, 75.851, 'Nov – Feb', 'Sandstone ramparts over the Pink City'),
  P('Hawa_Mahal', 'Hawa Mahal', 'Jaipur, India', 'india', 'historical', 26.924, 75.827, 'Oct – Mar', 'The palace of a thousand windows'),
  P('Varanasi', 'Varanasi', 'Uttar Pradesh, India', 'india', 'spiritual', 25.317, 82.973, 'Oct – Mar', 'Dawn rituals on the oldest living ghats'),
  P('Golden_Temple', 'Golden Temple', 'Amritsar, India', 'india', 'spiritual', 31.62, 74.876, 'Oct – Mar', 'A shrine of gold floating on still water'),
  P('Hampi', 'Hampi', 'Karnataka, India', 'india', 'historical', 15.335, 76.462, 'Oct – Feb', 'Boulder-strewn ruins of an empire'),
  P('Khajuraho_Group_of_Monuments', 'Khajuraho', 'Madhya Pradesh, India', 'india', 'historical', 24.852, 79.92, 'Oct – Mar', 'Temples carved with the poetry of life'),
  P('Konark_Sun_Temple', 'Konark Sun Temple', 'Odisha, India', 'india', 'historical', 19.887, 86.094, 'Oct – Feb', 'A chariot of stone for the sun god'),
  P('Ajanta_Caves', 'Ajanta Caves', 'Maharashtra, India', 'india', 'historical', 20.552, 75.703, 'Nov – Mar', 'Painted monasteries carved into a gorge'),
  P('Meenakshi_Temple', 'Meenakshi Temple', 'Madurai, India', 'india', 'spiritual', 9.919, 78.119, 'Oct – Mar', 'Towers that burst with colour'),
  P('Rishikesh', 'Rishikesh', 'Uttarakhand, India', 'india', 'adventure', 30.087, 78.268, 'Sep – Nov', 'Yoga, rapids and the Ganges at youth'),
  P('Ladakh', 'Ladakh', 'Himalaya, India', 'india', 'nature', 34.152, 77.577, 'Jun – Sep', 'High deserts and monasteries in the sky'),
  P('Munnar', 'Munnar', 'Kerala, India', 'india', 'nature', 10.089, 77.06, 'Sep – Mar', 'Rolling tea hills wrapped in mist'),
  P('Kerala_backwaters', 'Kerala Backwaters', 'Kerala, India', 'india', 'nature', 9.498, 76.338, 'Nov – Feb', 'Houseboats on a green labyrinth'),
  P('Goa', 'Goa', 'India', 'india', 'beach', 15.299, 74.124, 'Nov – Feb', 'Portuguese lanes and sunset shacks'),
  P('Andaman_and_Nicobar_Islands', 'Andaman Islands', 'Bay of Bengal, India', 'india', 'beach', 11.74, 92.66, 'Nov – Apr', 'Turquoise lagoons far from everything'),
  P('Valley_of_Flowers_National_Park', 'Valley of Flowers', 'Uttarakhand, India', 'india', 'nature', 30.728, 79.605, 'Jul – Sep', 'A Himalayan meadow in monsoon bloom'),
  P('Kaziranga_National_Park', 'Kaziranga', 'Assam, India', 'india', 'nature', 26.576, 93.171, 'Nov – Apr', 'Home of the one-horned rhino'),
  P('Jaisalmer_Fort', 'Jaisalmer Fort', 'Rajasthan, India', 'india', 'historical', 26.912, 70.913, 'Oct – Mar', 'The golden living fort of the Thar'),
  P('Mumbai', 'Mumbai', 'Maharashtra, India', 'india', 'modern', 19.076, 72.878, 'Nov – Feb', 'The city that never stops dreaming'),
  P('Darjeeling', 'Darjeeling', 'West Bengal, India', 'india', 'nature', 27.036, 88.263, 'Mar – May', 'Toy trains and Kanchenjunga sunrises'),

  // ---------- WORLD · HISTORICAL ----------
  P('Machu_Picchu', 'Machu Picchu', 'Peru', 'world', 'historical', -13.163, -72.545, 'May – Sep', 'The lost city of the Incas'),
  P('Colosseum', 'Colosseum', 'Rome, Italy', 'world', 'historical', 41.89, 12.492, 'Apr – Jun', 'Where Rome roared'),
  P('Great_Wall_of_China', 'Great Wall of China', 'China', 'world', 'historical', 40.432, 116.57, 'Apr – May', 'A dragon of stone across mountains'),
  P('Petra', 'Petra', 'Jordan', 'world', 'historical', 30.329, 35.444, 'Mar – May', 'The rose-red city carved in cliffs'),
  P('Giza_pyramid_complex', 'Pyramids of Giza', 'Egypt', 'world', 'historical', 29.979, 31.134, 'Oct – Apr', 'Four thousand years of silence'),
  P('Angkor_Wat', 'Angkor Wat', 'Cambodia', 'world', 'historical', 13.412, 103.867, 'Nov – Mar', 'A temple city swallowed by jungle'),
  P('Acropolis_of_Athens', 'Acropolis', 'Athens, Greece', 'world', 'historical', 37.971, 23.726, 'Apr – Jun', 'The citadel of democracy'),
  P('Chichen_Itza', 'Chichén Itzá', 'Mexico', 'world', 'historical', 20.684, -88.568, 'Nov – Mar', 'The Mayan pyramid that tracks the sun'),
  P('Stonehenge', 'Stonehenge', 'England', 'world', 'historical', 51.179, -1.826, 'Jun – Sep', 'Stones aligned to the solstice'),
  P('Alhambra', 'Alhambra', 'Granada, Spain', 'world', 'historical', 37.176, -3.588, 'Mar – May', 'A palace of lace and water'),
  P('Hagia_Sophia', 'Hagia Sophia', 'Istanbul, Türkiye', 'world', 'historical', 41.008, 28.98, 'Apr – May', 'A dome that bridged two worlds'),
  P('Easter_Island', 'Easter Island', 'Chile', 'world', 'historical', -27.113, -109.35, 'Dec – Mar', 'Silent giants staring at the sea'),

  // ---------- WORLD · MODERN ----------
  P('Burj_Khalifa', 'Burj Khalifa', 'Dubai, UAE', 'world', 'modern', 25.197, 55.274, 'Nov – Mar', 'The tallest needle on Earth'),
  P('Tokyo', 'Tokyo', 'Japan', 'world', 'modern', 35.676, 139.65, 'Mar – May', 'Neon, tradition and perfect noodles'),
  P('Gardens_by_the_Bay', 'Gardens by the Bay', 'Singapore', 'world', 'modern', 1.282, 103.864, 'Feb – Apr', 'Supertrees of a garden city'),
  P('New_York_City', 'New York City', 'USA', 'world', 'modern', 40.713, -74.006, 'Sep – Nov', 'A skyline that never sleeps'),
  P('Eiffel_Tower', 'Eiffel Tower', 'Paris, France', 'world', 'modern', 48.858, 2.294, 'Apr – Jun', 'Iron lace over the City of Light'),
  P('Sydney_Opera_House', 'Sydney Opera House', 'Australia', 'world', 'modern', -33.857, 151.215, 'Sep – Nov', 'Sails on a sparkling harbour'),
  P('Sagrada_Família', 'Sagrada Família', 'Barcelona, Spain', 'world', 'modern', 41.404, 2.174, 'May – Jun', 'Gaudí’s unfinished forest of stone'),
  P('Venice', 'Venice', 'Italy', 'world', 'modern', 45.44, 12.316, 'Apr – Jun', 'A city afloat on a lagoon'),

  // ---------- WORLD · NATURE / ADVENTURE ----------
  P('Grand_Canyon', 'Grand Canyon', 'Arizona, USA', 'world', 'nature', 36.107, -112.113, 'Mar – May', 'Two billion years in layers of stone'),
  P('Niagara_Falls', 'Niagara Falls', 'Canada / USA', 'world', 'nature', 43.096, -79.037, 'Jun – Aug', 'A thundering wall of water'),
  P('Victoria_Falls', 'Victoria Falls', 'Zambia / Zimbabwe', 'world', 'nature', -17.925, 25.857, 'Feb – May', 'The smoke that thunders'),
  P('Serengeti', 'Serengeti', 'Tanzania', 'world', 'nature', -2.333, 34.833, 'Jun – Oct', 'The greatest migration on Earth'),
  P('Banff_National_Park', 'Banff', 'Canada', 'world', 'nature', 51.496, -115.928, 'Jun – Sep', 'Turquoise lakes under Rocky peaks'),
  P('Matterhorn', 'Matterhorn', 'Switzerland', 'world', 'adventure', 45.976, 7.658, 'Jun – Sep', 'The Alps’ most famous summit'),
  P('Mount_Fuji', 'Mount Fuji', 'Japan', 'world', 'nature', 35.361, 138.727, 'Jul – Sep', 'Japan’s perfect sacred cone'),
  P('Geirangerfjord', 'Geirangerfjord', 'Norway', 'world', 'nature', 62.101, 7.205, 'May – Sep', 'Waterfalls tumbling into a fjord'),
  P('Blue_Lagoon_(Iceland)', 'Blue Lagoon', 'Iceland', 'world', 'adventure', 63.88, -22.449, 'Sep – Mar', 'Steaming milky waters in black lava'),
  P('Cappadocia', 'Cappadocia', 'Türkiye', 'world', 'adventure', 38.643, 34.829, 'Apr – Jun', 'Balloons over fairy chimneys'),
  P('Zhangjiajie_National_Forest_Park', 'Zhangjiajie', 'China', 'world', 'nature', 29.317, 110.434, 'Apr – Oct', 'The floating mountains of Avatar'),
  P('Galápagos_Islands', 'Galápagos', 'Ecuador', 'world', 'nature', -0.953, -90.966, 'Jun – Dec', 'Evolution’s living laboratory'),
  P('Torres_del_Paine_National_Park', 'Torres del Paine', 'Chile', 'world', 'adventure', -50.942, -73.406, 'Nov – Mar', 'Granite towers at the end of the world'),

  // ---------- WORLD · BEACH & ISLANDS / SPIRITUAL ----------
  P('Maldives', 'Maldives', 'Indian Ocean', 'world', 'beach', 3.202, 73.221, 'Nov – Apr', 'Overwater villas on glass-clear lagoons'),
  P('Santorini', 'Santorini', 'Greece', 'world', 'beach', 36.393, 25.462, 'Apr – Oct', 'White domes on a volcanic rim'),
  P('Bora_Bora', 'Bora Bora', 'French Polynesia', 'world', 'beach', -16.5, -151.741, 'May – Oct', 'A lagoon in impossible blues'),
  P('Bali', 'Bali', 'Indonesia', 'world', 'spiritual', -8.34, 115.092, 'Apr – Oct', 'Rice terraces, temples and surf'),
  P('Great_Barrier_Reef', 'Great Barrier Reef', 'Australia', 'world', 'beach', -18.287, 147.7, 'Jun – Oct', 'The largest living structure on Earth'),
  P('Halong_Bay', 'Hạ Long Bay', 'Vietnam', 'world', 'beach', 20.91, 107.184, 'Mar – May', 'Emerald waters and limestone towers'),
  P('Fushimi_Inari-taisha', 'Fushimi Inari', 'Kyoto, Japan', 'world', 'spiritual', 34.967, 135.773, 'Mar – May', 'A tunnel of ten thousand red gates'),
  P('Lake_Louise_(Alberta)', 'Lake Louise', 'Alberta, Canada', 'world', 'nature', 51.417, -116.226, 'Jun – Sep', 'A glacier-fed jewel'),
]

export const themes = [
  ['all', 'All'], ['india', 'India'], ['world', 'International'], ['historical', 'Historical'],
  ['modern', 'Modern'], ['nature', 'Nature'], ['beach', 'Beach & Islands'], ['spiritual', 'Spiritual'], ['adventure', 'Adventure'],
]

const T = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/'
// Free-licence clips from Wikimedia Commons (720p transcodes)
export const CLIPS = {
  coast: T + 'a/a7/Big-sur.webm/Big-sur.webm.720p.vp9.webm',
  india: T + 'a/a0/Athirapally_falls.webm/Athirapally_falls.webm.720p.vp9.webm',
  drone: T + '1/1c/Diving_V%C3%B8ringsfossen_waterfall_by_drone.webm/Diving_V%C3%B8ringsfossen_waterfall_by_drone.webm.720p.vp9.webm',
}

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
// "Oct – Mar" -> [9,10,11,0,1,2]
export const bestMonths = (best) => {
  const [a, b] = best.split('–').map((x) => MONTHS.indexOf(x.trim()))
  const out = []
  for (let i = a; ; i = (i + 1) % 12) { out.push(i); if (i === b || out.length > 12) break }
  return out
}

// Hand-picked videos for specific places
export const VIDEOS = {
  Grand_Canyon: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/2010_08_18_Grand_Canyon_Video_Aerial_%284908347418%29.webm',
  Geirangerfjord: CLIPS.drone,
}
