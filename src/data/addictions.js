// The addictions a user can choose from.
// defaultDailyCost is only a starting suggestion; the user can change it.
// We deliberately use no pictures of cigarettes, drinks etc. because they can trigger cravings.
// phrase: as in "free from smoking"; in Bosnian it's the form used after "bez" (bez pušenja).
export const addictions = [
  { id: 'smoking', label: { en: 'Smoking', bs: 'Pušenje' }, phrase: { en: 'smoking', bs: 'pušenja' }, defaultDailyCost: 6 },
  { id: 'alcohol', label: { en: 'Alcohol', bs: 'Alkohol' }, phrase: { en: 'alcohol', bs: 'alkohola' }, defaultDailyCost: 10 },
  { id: 'gambling', label: { en: 'Gambling', bs: 'Kockanje' }, phrase: { en: 'gambling', bs: 'kockanja' }, defaultDailyCost: 20 },
  { id: 'other', label: { en: 'Other', bs: 'Drugo' }, phrase: { en: 'your addiction', bs: 'ovisnosti' }, defaultDailyCost: 0 },
]

// Bosnia and Herzegovina convertible mark. Written after the amount, e.g. "12.00 KM".
export const CURRENCY = 'KM'

export function getAddiction(id) {
  return addictions.find((addiction) => addiction.id === id) ?? addictions[addictions.length - 1]
}
