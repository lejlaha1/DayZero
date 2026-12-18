import { services } from './supportServices.js'

// Towns people can search for on Find Support, with rough map coordinates
// (only used to find the nearest town; nothing is sent anywhere).
// A town with no services of its own points people to the nearest one that has some.
export const TOWNS = [
  { id: 'sarajevo', name: 'Sarajevo', lat: 43.856, lon: 18.413 },
  { id: 'banja-luka', name: 'Banja Luka', lat: 44.772, lon: 17.191 },
  { id: 'mostar', name: 'Mostar', lat: 43.344, lon: 17.808 },
  { id: 'tuzla', name: 'Tuzla', lat: 44.538, lon: 18.667 },
  { id: 'zenica', name: 'Zenica', lat: 44.202, lon: 17.908 },
  { id: 'bihac', name: 'Bihać', lat: 44.817, lon: 15.871 },
  { id: 'bijeljina', name: 'Bijeljina', lat: 44.757, lon: 19.214 },
  { id: 'doboj', name: 'Doboj', lat: 44.735, lon: 18.084 },
  { id: 'travnik', name: 'Travnik', lat: 44.226, lon: 17.666 },
  { id: 'bugojno', name: 'Bugojno', lat: 44.057, lon: 17.451 },
  // No services listed yet: people here see the nearest town that has some.
  { id: 'brcko', name: 'Brčko', lat: 44.873, lon: 18.811 },
  { id: 'cazin', name: 'Cazin', lat: 44.967, lon: 15.943 },
  { id: 'capljina', name: 'Čapljina', lat: 43.121, lon: 17.685 },
  { id: 'derventa', name: 'Derventa', lat: 44.978, lon: 17.908 },
  { id: 'foca', name: 'Foča', lat: 43.506, lon: 18.774 },
  { id: 'gorazde', name: 'Goražde', lat: 43.668, lon: 18.976 },
  { id: 'gracanica', name: 'Gračanica', lat: 44.703, lon: 18.308 },
  { id: 'gradiska', name: 'Gradiška', lat: 45.145, lon: 17.255 },
  { id: 'istocno-sarajevo', name: 'Istočno Sarajevo', lat: 43.823, lon: 18.357 },
  { id: 'jajce', name: 'Jajce', lat: 44.342, lon: 17.271 },
  { id: 'kakanj', name: 'Kakanj', lat: 44.131, lon: 18.12 },
  { id: 'konjic', name: 'Konjic', lat: 43.652, lon: 17.961 },
  { id: 'laktasi', name: 'Laktaši', lat: 44.908, lon: 17.301 },
  { id: 'livno', name: 'Livno', lat: 43.827, lon: 17.008 },
  { id: 'ljubuski', name: 'Ljubuški', lat: 43.197, lon: 17.545 },
  { id: 'lukavac', name: 'Lukavac', lat: 44.542, lon: 18.527 },
  { id: 'maglaj', name: 'Maglaj', lat: 44.548, lon: 18.1 },
  { id: 'neum', name: 'Neum', lat: 42.923, lon: 17.616 },
  { id: 'pale', name: 'Pale', lat: 43.817, lon: 18.57 },
  { id: 'prijedor', name: 'Prijedor', lat: 44.98, lon: 16.713 },
  { id: 'prnjavor', name: 'Prnjavor', lat: 44.87, lon: 17.663 },
  { id: 'sanski-most', name: 'Sanski Most', lat: 44.767, lon: 16.667 },
  { id: 'siroki-brijeg', name: 'Široki Brijeg', lat: 43.383, lon: 17.594 },
  { id: 'srebrenica', name: 'Srebrenica', lat: 44.106, lon: 19.297 },
  { id: 'stolac', name: 'Stolac', lat: 43.084, lon: 17.958 },
  { id: 'tesanj', name: 'Tešanj', lat: 44.611, lon: 17.986 },
  { id: 'teslic', name: 'Teslić', lat: 44.606, lon: 17.86 },
  { id: 'tomislavgrad', name: 'Tomislavgrad', lat: 43.719, lon: 17.226 },
  { id: 'trebinje', name: 'Trebinje', lat: 42.712, lon: 18.344 },
  { id: 'velika-kladusa', name: 'Velika Kladuša', lat: 45.184, lon: 15.806 },
  { id: 'visegrad', name: 'Višegrad', lat: 43.783, lon: 19.292 },
  { id: 'visoko', name: 'Visoko', lat: 43.989, lon: 18.178 },
  { id: 'vitez', name: 'Vitez', lat: 44.157, lon: 17.79 },
  { id: 'zavidovici', name: 'Zavidovići', lat: 44.446, lon: 18.15 },
  { id: 'zivinice', name: 'Živinice', lat: 44.449, lon: 18.65 },
  { id: 'zvornik', name: 'Zvornik', lat: 44.387, lon: 19.103 },
]

export function getTown(id) {
  return TOWNS.find((town) => town.id === id) ?? null
}

// Towns that have at least one local service.
const SERVICE_TOWN_IDS = new Set(services.map((service) => service.city).filter(Boolean))
export const SERVICE_TOWNS = TOWNS.filter((town) => SERVICE_TOWN_IDS.has(town.id))

export function hasServices(town) {
  return SERVICE_TOWN_IDS.has(town.id)
}

// Straight-line distance in km between two points on the map.
export function distanceKm(a, b) {
  const rad = (degrees) => (degrees * Math.PI) / 180
  const dLat = rad(b.lat - a.lat)
  const dLon = rad(b.lon - a.lon)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2
  return 6371 * 2 * Math.asin(Math.sqrt(h))
}

// The closest town in `towns` to a point, with its distance.
export function nearest(point, towns = TOWNS) {
  let best = null
  for (const town of towns) {
    const km = distanceKm(point, town)
    if (!best || km < best.km) best = { town, km }
  }
  return best
}

// Where to look for someone in `town`: the town itself if it has services,
// otherwise the nearest town that does (and how far it is).
export function serviceTownFor(town) {
  if (hasServices(town)) return { town, km: 0 }
  return nearest(town, SERVICE_TOWNS)
}

// "Bihać" matches "bihac", "BIHAC", "biha" and so on.
export function simplify(text) {
  return text
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
}

// Towns whose name starts with (or contains) what was typed, best matches first.
export function searchTowns(query) {
  const typed = simplify(query)
  if (!typed) return SERVICE_TOWNS
  const starts = TOWNS.filter((town) => simplify(town.name).startsWith(typed))
  const contains = TOWNS.filter((town) => !starts.includes(town) && simplify(town.name).includes(typed))
  return [...starts, ...contains].slice(0, 8)
}
