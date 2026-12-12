// The addictions a user can choose from.
// defaultDailyCost is only a starting suggestion; the user can change it.
// We deliberately use no pictures of cigarettes, drinks etc. because they can trigger cravings.
export const addictions = [
  { id: 'smoking', label: 'Smoking', phrase: 'smoking', defaultDailyCost: 6 },
  { id: 'alcohol', label: 'Alcohol', phrase: 'alcohol', defaultDailyCost: 10 },
  { id: 'gambling', label: 'Gambling', phrase: 'gambling', defaultDailyCost: 20 },
  { id: 'other', label: 'Other', phrase: 'your addiction', defaultDailyCost: 0 },
]

// Bosnia and Herzegovina convertible mark. Written after the amount, e.g. "12.00 KM".
export const CURRENCY = 'KM'

export function getAddiction(id) {
  return addictions.find((addiction) => addiction.id === id) ?? addictions[addictions.length - 1]
}
