// The Quiet Room's scenes, in two sets: the sun (summer) and the moon (night).
// The breathing exercises are the same in every scene.
// Sun scenes are photos; `position` says which part of the photo stays in view
// when the room is wider than the picture (e.g. keep the sun on the horizon).
export const QUIET_MOODS = {
  sun: [
    { id: 'beach', label: { en: 'Beach', bs: 'Plaža' }, photo: '/images/quiet/beach.jpg', position: 'center 60%' },
    { id: 'tropical', label: { en: 'Tropical', bs: 'Tropski vrt' }, photo: '/images/quiet/tropical.jpg', position: 'center' },
    { id: 'meadow', label: { en: 'Meadow', bs: 'Livada' }, photo: '/images/quiet/meadow.jpg', position: 'center 48%' },
  ],
  moon: [
    { id: 'night', label: { en: 'Night', bs: 'Noć' } },
    { id: 'rain', label: { en: 'Rain', bs: 'Kiša' } },
    { id: 'water', label: { en: 'Water', bs: 'Voda' } },
  ],
}

export const SUN_MOODS = QUIET_MOODS.sun.map((mood) => mood.id)

export function sideOf(mood) {
  return SUN_MOODS.includes(mood) ? 'sun' : 'moon'
}
