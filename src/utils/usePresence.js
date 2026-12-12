// How many OTHER people are in the Quiet Room right now.
//
// Returns null while DayZero has no server: we simply don't know, and we never
// show a made-up number. Showing fake people to someone who is struggling would
// break their trust the moment they found out.
//
// TODO (later): connect a small realtime service (e.g. Supabase or Firebase)
// that only counts anonymous visitors (no names, no messages) and return that
// number here. The Quiet Room page will then show the dots and the count by itself.
export function usePresence() {
  return null
}
