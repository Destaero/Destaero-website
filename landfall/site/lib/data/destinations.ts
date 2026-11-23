/* =====================================================================
   travel-booking (Landfall, working name, a placeholder): home destinations
   Mock data (content/copy.md, "Popular destinations" and the mock data
   set): the lowest return fare for one adult from London. The Lisbon
   fare matches the cheapest Lisbon offer ($824.00 for 2 adults).
   image: Landfall's own photo keys (public/images/destinations/, credits
   in public/images/credits.md). alt: landfall/content/copy.md, Popular
   destinations, for where the photo appears on its own (confirmation,
   My bookings, no-results panel); inside the home card link it is
   decorative. REGIONS stays for the data only: Landfall shows no region
   pills (copy.md, What I left out).
   ===================================================================== */
import { DEFAULT_ORIGIN } from '@/lib/site';
import { AIRPORTS } from '@/lib/data/places';

export const REGIONS = ['All', 'Europe', 'Americas', 'Asia and Pacific', 'Africa and Middle East'] as const;
export type Region = (typeof REGIONS)[number];

export type Destination = { city: string; code: string; region: Exclude<Region, 'All'>; from: string; image: string; alt: string };

export const DESTINATIONS: Destination[] = [
  { city: 'Lisbon', code: 'LIS', region: 'Europe', from: '$412', image: 'destinations/lisbon-tagus-golden', alt: "Lisbon's hillside of pale houses and red roofs falling to the wide Tagus in late golden light" },
  { city: 'Rome', code: 'FCO', region: 'Europe', from: '$389', image: 'destinations/rome-colosseum', alt: "The Colosseum's stone arches against white clouds and a blue sky in Rome" },
  { city: 'New York', code: 'JFK', region: 'Americas', from: '$684', image: 'destinations/new-york-one-wtc', alt: 'One World Trade Center above the towers of Lower Manhattan across the Hudson, white clouds in a blue sky' },
  { city: 'Mexico City', code: 'MEX', region: 'Americas', from: '$1,046', image: 'home/mexico-city-bellas-artes', alt: 'The Palacio de Bellas Artes and its golden domes seen from above, the city and far hills behind at dusk' },
  { city: 'Tokyo', code: 'HND', region: 'Asia and Pacific', from: '$1,212', image: 'destinations/tokyo-tower-day', alt: 'Tokyo Tower in red and white rising over green parks and city blocks under a bright, cloudy sky' },
  { city: 'Cape Town', code: 'CPT', region: 'Africa and Middle East', from: '$1,138', image: 'destinations/cape-town-camps-bay', alt: "Camps Bay's white beach and houses under the Twelve Apostles at sunset" }
];

/* The destination's own photo by airport code or city name (confirmation strip, My bookings, no results) */
export function destinationPhoto(codeOrCity: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.code === codeOrCity || d.city === codeOrCity);
}

/* Without JS the whole card is a link to flight results for that city, from the default origin */
export function destinationHref(d: Destination): string {
  return `/flights?from=${DEFAULT_ORIGIN.code}&to=${d.code}`;
}

/* Landfall's own photos per city (public/images/credits.md), the first one that exists is the lead.
   Round 5 (refine-r5.md 11.2): daylight landmarks where the water photo was dark; the rails lead never
   repeats the city's Trending photo (DESTINATIONS) except Lisbon and Cape Town, whose second photo is their deal banner's.
   Cities with no photo yet stay off the photo surfaces (banners, rails, tiles) and appear in the text lists. */
export const CITY_PHOTOS: Record<string, { name: string; alt: string }[]> = {
  LIS: [{ name: 'destinations/lisbon-tagus-golden', alt: "Lisbon's hillside of pale houses and red roofs falling to the wide Tagus in late golden light" }, { name: 'home/lisbon-tram-baixa', alt: "A yellow tram on a sunlit street of pale arcades in Lisbon's Baixa" }],
  FCO: [{ name: 'home/rome-colosseum-golden', alt: 'The Colosseum in early light under a clear, pale sky' }],
  JFK: [{ name: 'home/new-york-hudson', alt: "Lower Manhattan's skyline across the Hudson under a blue sky with light clouds" }],
  MEX: [{ name: 'home/mexico-city-bellas-artes', alt: 'The Palacio de Bellas Artes and its golden domes seen from above, the city and far hills behind at dusk' }, { name: 'destinations/mexico-city-xochimilco', alt: 'A painted trajinera boat moored on a Xochimilco canal, trees reflected in the still water' }],
  HND: [{ name: 'home/tokyo-tower-golden', alt: 'Tokyo Tower in red and white against a clear evening sky, the towers around it lit by low sun' }],
  CPT: [{ name: 'destinations/cape-town-camps-bay', alt: "Camps Bay's white beach and houses under the Twelve Apostles at sunset" }, { name: 'home/cape-town-bloubergstrand', alt: 'Table Mountain across a wide turquoise bay from Bloubergstrand, a white dune beach in front' }],
  BCN: [{ name: 'home/barcelona-sea', alt: 'The beach and promenade at Barceloneta, the city and two towers along the sea behind' }],
  CDG: [{ name: 'home/paris-pont-neuf', alt: 'The Pont Neuf over the Seine in Paris, stone houses lit by late sun behind it' }],
  AMS: [{ name: 'home/amsterdam-canal', alt: 'A row of tall canal houses in Amsterdam, a red boat moored on the canal below' }],
  SIN: [{ name: 'home/singapore-merlion', alt: "The Merlion fountain in front of Singapore's towers under a blue sky" }],
  SYD: [{ name: 'home/sydney-opera-house', alt: 'The Sydney Opera House and the Harbour Bridge from above, a ferry crossing the blue harbour' }],
  ATH: [{ name: 'home/athens-mikrolimano', alt: 'White yachts moored in the Mikrolimano marina at Piraeus, seen from above' }],
  MIA: [{ name: 'home/miami-ocean-drive', alt: 'Art deco hotels and palm trees along Ocean Drive in Miami Beach on a sunny day' }],
  BKK: [{ name: 'home/bangkok-river', alt: 'River boats on the Chao Phraya in Bangkok, the city towers behind' }],
  YYZ: [{ name: 'home/toronto-lake', alt: 'Toronto towers and autumn trees on the shore of Lake Ontario at sunrise' }],
  LAX: [{ name: 'home/los-angeles-pier', alt: 'The Santa Monica pier and its Ferris wheel over the beach at sunset, Los Angeles' }],
  CUN: [{ name: 'home/cancun-hotel-zone', alt: "Cancún's Hotel Zone from above: white sand, resort pools and a turquoise sea" }],
  GIG: [{ name: 'home/rio-sugarloaf-day', alt: 'Sugarloaf Mountain over Botafogo Bay and its moored boats, Rio de Janeiro in sunshine' }],
  EZE: [{ name: 'home/buenos-aires-madero', alt: 'Towers at Puerto Madero in Buenos Aires mirrored in the dock at dusk' }],
  CPH: [{ name: 'home/copenhagen-nyhavn', alt: 'Old boats moored along the Nyhavn canal in Copenhagen, painted houses behind' }],
  KEF: [{ name: 'home/reykjavik-harpa', alt: 'Boats in Reykjavik harbour in front of the glass Harpa concert hall' }],
  DXB: [{ name: 'home/dubai-marina', alt: 'Towers of Dubai Marina over the water, boats moored below' }],
  RAK: [{ name: 'home/marrakech-riad-pool', alt: 'A long pool in the courtyard of a riad in Marrakech' }],
  NBO: [{ name: 'home/nairobi-park', alt: 'A giraffe on the grass of Nairobi National Park, the city towers on the horizon' }]
};

/* A photo for any destination card (My bookings' recent and popular searches): the city's own water
   photo, by airport code or, for a hotel search, by city name through the airport list. Cities with no
   photo yet get a neutral wing-over-mountains photo, so every card keeps the same shape (own: false says so, and
   its alt stays empty: it shows no particular place). */
const NEUTRAL_PHOTO = { name: 'pages/wing-over-mountains', alt: '' };
export function placePhoto(code?: string | null, city?: string | null): { name: string; alt: string; own: boolean } {
  const byCode = code ? CITY_PHOTOS[code]?.[0] ?? (destinationPhoto(code) && { name: destinationPhoto(code)!.image, alt: destinationPhoto(code)!.alt }) : undefined;
  const cityCode = !byCode && city ? AIRPORTS.find((a) => a.city === city)?.code : undefined;
  const byCity = cityCode ? CITY_PHOTOS[cityCode]?.[0] : undefined;
  const hit = byCode || byCity;
  return hit ? { ...hit, own: true } : { ...NEUTRAL_PHOTO, own: false };
}
