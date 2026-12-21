import { supabase } from './supabase.js'
import { loadData, STORAGE_KEYS } from './storage.js'
import { daysBetween } from './time.js'

// Everything the Community pages need from the database (see the Community
// part of supabase/schema.sql). People appear only by the pen name they choose.

export const POST_KINDS = [
  { id: 'experience', label: { en: 'Experience', bs: 'Iskustvo' }, plural: { en: 'Experiences', bs: 'Iskustva' } },
  { id: 'advice', label: { en: 'Advice', bs: 'Savjet' }, plural: { en: 'Advice', bs: 'Savjeti' } },
  { id: 'journey', label: { en: 'My journey', bs: 'Moj put' }, plural: { en: 'Journeys', bs: 'Putevi' } },
  { id: 'question', label: { en: 'Question', bs: 'Pitanje' }, plural: { en: 'Questions', bs: 'Pitanja' } },
]

export function getKind(id) {
  return POST_KINDS.find((kind) => kind.id === id) ?? POST_KINDS[0]
}

export const LIMITS = { name: [2, 30], title: [3, 120], body: 5000, reply: 3000 }

// What's shown next to a pen name when someone shares their progress.
// Deliberately small: no money, no daily spending, no exact start time.
export function buildJourney() {
  const profile = loadData(STORAGE_KEYS.profile, null)
  if (!profile?.startDate) return null
  const past = (profile.pastStreaks ?? []).map((streak) => daysBetween(streak.start, streak.end))
  return {
    addictionId: profile.addictionId,
    startDate: profile.startDate,
    pastLongest: past.length ? Math.max(...past) : 0,
    pastTotal: past.reduce((sum, days) => sum + days, 0),
    restarts: past.length,
  }
}

// The author fields every post and reply comes with.
const AUTHOR = 'author:community_profiles(display_name, share_progress, journey)'

function check({ data, error }) {
  if (error) throw error
  return data
}

export async function getMyProfile(userId) {
  return check(await supabase.from('community_profiles').select('*').eq('user_id', userId).maybeSingle())
}

export async function saveMyProfile(userId, { displayName, shareProgress }) {
  return check(
    await supabase
      .from('community_profiles')
      .upsert({
        user_id: userId,
        display_name: displayName.trim(),
        share_progress: shareProgress,
        journey: shareProgress ? buildJourney() : null,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single(),
  )
}

// Keep the shared progress current after a change on the My Progress page.
// Does nothing for people who don't share (the filter matches no row).
export async function refreshSharedJourney(userId) {
  check(
    await supabase
      .from('community_profiles')
      .update({ journey: buildJourney(), updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('share_progress', true),
  )
}

export async function listPosts(kind) {
  let query = supabase
    .from('forum_posts')
    .select(`id, kind, title, body, created_at, user_id, ${AUTHOR}, replies:forum_replies(count)`)
    .order('created_at', { ascending: false })
    .limit(100)
  if (kind) query = query.eq('kind', kind)
  return check(await query)
}

export async function getPost(id) {
  return check(
    await supabase
      .from('forum_posts')
      .select(`id, kind, title, body, created_at, user_id, ${AUTHOR}`)
      .eq('id', id)
      .maybeSingle(),
  )
}

export async function createPost(userId, { kind, title, body }) {
  return check(
    await supabase
      .from('forum_posts')
      .insert({ user_id: userId, kind, title: title.trim(), body: body.trim() })
      .select('id')
      .single(),
  )
}

export async function deletePost(id) {
  check(await supabase.from('forum_posts').delete().eq('id', id))
}

export async function listReplies(postId) {
  return check(
    await supabase
      .from('forum_replies')
      .select(`id, body, created_at, user_id, ${AUTHOR}`)
      .eq('post_id', postId)
      .order('created_at', { ascending: true }),
  )
}

export async function createReply(userId, postId, body) {
  check(await supabase.from('forum_replies').insert({ user_id: userId, post_id: postId, body: body.trim() }))
}

export async function deleteReply(id) {
  check(await supabase.from('forum_replies').delete().eq('id', id))
}

export async function report(userId, { postId = null, replyId = null }) {
  check(await supabase.from('forum_reports').insert({ reporter_id: userId, post_id: postId, reply_id: replyId }))
}

// Database messages are written for developers; these are for people.
// Returns { en, bs }: show it with t(friendlyCommunityError(error)).
export function friendlyCommunityError(error) {
  const message = error?.message ?? ''
  if (error?.code === '23505' || /duplicate key/i.test(message))
    return { en: 'That pen name is already taken. Try another.', bs: 'To ime je već zauzeto. Pokušaj s drugim.' }
  if (/fetch|network/i.test(message))
    return {
      en: 'Couldn’t reach DayZero. Check your internet connection.',
      bs: 'DayZero trenutno nije dostupan. Provjeri internetsku vezu.',
    }
  if (/relation .* does not exist|schema cache/i.test(message))
    return {
      en: 'The community isn’t set up yet. (Run the Community part of supabase/schema.sql.)',
      bs: 'Zajednica još nije postavljena. (Pokreni dio Community u supabase/schema.sql.)',
    }
  return { en: 'Something went wrong. Please try again.', bs: 'Nešto nije u redu. Pokušaj ponovo.' }
}
