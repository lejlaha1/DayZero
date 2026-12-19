// Things to do during a craving. The Cravings page picks a few of these
// based on where the person is, what they're feeling, and how strong it is.
//
// places:   where it can be done without drawing attention
// feelings: the feelings it helps with most
// calming:  brings the body down fast (preferred when the craving is strong)
// gentle:   needs some focus, better when the craving is milder

export const PLACES = [
  { id: 'home', label: 'At home' },
  { id: 'work', label: 'At work' },
  { id: 'public', label: 'Out in public' },
  { id: 'friends', label: 'With friends' },
  { id: 'bed', label: 'In bed' },
]

export const FEELINGS = [
  { id: 'stressed', label: 'Stressed' },
  { id: 'bored', label: 'Bored' },
  { id: 'lonely', label: 'Lonely' },
  { id: 'angry', label: 'Angry' },
  { id: 'overwhelmed', label: 'Overwhelmed' },
  { id: 'anxious', label: 'Anxious' },
  { id: 'sad', label: 'Sad' },
  { id: 'tired', label: 'Tired' },
  { id: 'ashamed', label: 'Ashamed' },
  { id: 'restless', label: 'Restless' },
  // Good moods bring cravings too: celebrating is a common trigger.
  { id: 'celebrating', label: 'In a good mood' },
  { id: 'unsure', label: 'Not sure' },
]

const EVERYWHERE = ['home', 'work', 'public', 'friends', 'bed']

export const activities = [
  {
    id: 'delay',
    title: 'Wait ten minutes first',
    body: 'You don’t have to decide anything now. Just agree to wait ten minutes. Cravings rise, peak and fade, often faster than it feels.',
    places: EVERYWHERE,
    feelings: ['stressed', 'bored', 'lonely', 'angry', 'overwhelmed', 'unsure', 'anxious', 'sad', 'tired', 'ashamed', 'restless', 'celebrating'],
    calming: true,
  },
  {
    id: 'kind-words',
    title: 'Talk to yourself like a friend would',
    body: 'What would you say to a friend who felt like this right now? Say that to yourself, in your head or out loud. It may feel awkward. Do it anyway.',
    places: EVERYWHERE,
    feelings: ['ashamed', 'sad'],
  },
  {
    id: 'rest-first',
    title: 'Rest before you decide anything',
    body: 'Tiredness makes every urge louder. Sit or lie down with your eyes closed for ten minutes. If it’s late, the best next step may simply be sleep.',
    places: ['home', 'bed'],
    feelings: ['tired', 'sad'],
    calming: true,
  },
  {
    id: 'celebrate-differently',
    title: 'Celebrate another way',
    body: 'Good news deserves a reward. Pick one that won’t cost you tomorrow: your favourite food, a call to someone who’ll be happy for you, or something small you’ve been wanting.',
    places: EVERYWHERE,
    feelings: ['celebrating'],
  },
  {
    id: 'long-exhale',
    title: 'Breathe out longer than you breathe in',
    body: 'In through your nose for four. Out slowly for six. Do it five times. Nobody around you will notice.',
    places: EVERYWHERE,
    feelings: ['stressed', 'angry', 'overwhelmed', 'unsure', 'anxious', 'restless'],
    calming: true,
    link: { to: '/quiet-room', label: 'Breathe in the Quiet Room', places: ['home', 'bed'] },
  },
  {
    id: 'grounding',
    title: 'Five things you can see',
    body: 'Name five things you can see, four you can hear, three you can touch. Say them in your head, slowly. It pulls your attention back into the room.',
    places: EVERYWHERE,
    feelings: ['overwhelmed', 'stressed', 'unsure', 'anxious', 'restless'],
    calming: true,
  },
  {
    id: 'cold-water',
    title: 'Cold water on your hands and face',
    body: 'Run cold water over your wrists for thirty seconds, then splash your face. The shock of cold slows your heart rate down.',
    places: ['home', 'work', 'public', 'friends'],
    feelings: ['angry', 'overwhelmed', 'stressed', 'anxious', 'restless'],
    calming: true,
  },
  {
    id: 'urge-surf',
    title: 'Watch the craving like a wave',
    body: 'Where do you feel it: chest, throat, hands? Don’t fight it. Notice it, give it a number, and check again in a minute. Watch it change.',
    places: EVERYWHERE,
    feelings: ['unsure', 'stressed', 'bored', 'restless'],
    gentle: true,
  },
  {
    id: 'move',
    title: 'Change where you are',
    body: 'Stand up and go somewhere else, even just another room or the other side of the street. A short walk is better. Cravings are often tied to a place.',
    places: ['home', 'work', 'public'],
    feelings: ['bored', 'angry', 'stressed', 'unsure', 'restless', 'sad'],
  },
  {
    id: 'step-away',
    title: 'Step away for a few minutes',
    body: 'Go to the bathroom or outside for some air. Get a drink you’re comfortable with. You don’t owe anyone an explanation.',
    places: ['friends'],
    feelings: ['stressed', 'overwhelmed', 'angry', 'unsure', 'bored', 'lonely', 'anxious', 'celebrating', 'ashamed'],
    calming: true,
    link: { to: '/experience-room', label: 'Practise what to say' },
  },
  {
    id: 'message',
    title: 'Send someone a message',
    body: 'It doesn’t have to be about the craving. “Hey, how’s your day?” is enough. Being in touch with someone helps.',
    places: EVERYWHERE,
    feelings: ['lonely', 'overwhelmed', 'bored', 'sad', 'celebrating'],
  },
  {
    id: 'call',
    title: 'Talk to someone now',
    body: 'Plavi telefon is free and anonymous. You can say as little as you want, and you can hang up whenever you like.',
    places: ['home', 'bed', 'public'],
    feelings: ['lonely', 'overwhelmed', 'sad', 'anxious', 'ashamed'],
    calming: true,
    call: true,
  },
  {
    id: 'hands-busy',
    title: 'Give your hands something to do',
    body: 'Wash a few dishes, tidy one surface, fold some clothes. Pick something small you can finish in five minutes.',
    places: ['home'],
    feelings: ['bored', 'stressed', 'angry', 'restless'],
  },
  {
    id: 'water',
    title: 'Drink a glass of water slowly',
    body: 'And eat something if you haven’t for a while. Hunger and tiredness can feel a lot like a craving.',
    places: ['home', 'work', 'friends'],
    feelings: ['unsure', 'bored', 'stressed', 'tired', 'anxious'],
  },
  {
    id: 'write',
    title: 'Write three lines',
    body: 'In your phone’s notes: what happened just before this, what you’re feeling, what you actually need right now. No one else will read it.',
    places: ['home', 'work', 'bed', 'public'],
    feelings: ['angry', 'stressed', 'lonely', 'unsure', 'sad', 'ashamed', 'anxious'],
    gentle: true,
  },
  {
    id: 'muscles',
    title: 'Tense and release',
    body: 'Squeeze your feet for five seconds, then let go. Then your legs, your hands, your shoulders. Move up slowly and notice the difference.',
    places: ['bed', 'home'],
    feelings: ['stressed', 'overwhelmed', 'angry', 'unsure', 'anxious', 'restless'],
    calming: true,
  },
  {
    id: 'get-up',
    title: 'Get up for a little while',
    body: 'If you can’t sleep, don’t lie there fighting it. Turn on a soft light, go to another room, and come back when you feel heavier.',
    places: ['bed'],
    feelings: ['bored', 'lonely', 'unsure', 'stressed', 'restless', 'anxious'],
  },
  {
    id: 'tape-forward',
    title: 'Think about tomorrow morning',
    body: 'Not the first ten minutes after giving in, but the morning after. How would you want to feel when you wake up?',
    places: EVERYWHERE,
    feelings: ['bored', 'unsure', 'lonely', 'celebrating', 'tired'],
    gentle: true,
  },
  {
    id: 'one-song',
    title: 'Listen to one song all the way through',
    body: 'Put your headphones in and choose something you know well. Listen properly, not as background. When it ends, check the craving again.',
    places: ['home', 'bed', 'public', 'work'],
    feelings: ['lonely', 'bored', 'stressed', 'sad', 'tired', 'restless'],
  },
  {
    id: 'push',
    title: 'Push against a wall',
    body: 'Put both hands on a wall and push as hard as you can for ten seconds. Rest, then do it twice more. It gives the anger somewhere to go.',
    places: ['home', 'work'],
    feelings: ['angry', 'restless'],
    calming: true,
  },
]

// The most feelings someone can pick at once.
export const MAX_FEELINGS = 3

// Score every activity that works here, best first.
// feelings: the ids they picked (up to MAX_FEELINGS). Helping with one of them
// counts most; helping with more of them moves an activity a little higher.
export function rankActivities(place, feelings, intensity) {
  return activities
    .filter((activity) => activity.places.includes(place))
    .map((activity) => {
      const matches = feelings.filter((feeling) => activity.feelings.includes(feeling)).length
      let score = matches > 0 ? 3 + (matches - 1) : 0
      if (intensity >= 7 && activity.calming) score += 2
      if (intensity >= 7 && activity.gentle) score -= 2
      if (intensity <= 4 && activity.gentle) score += 1
      return { activity, score }
    })
    .sort((a, b) => b.score - a.score)
    .map(({ activity }) => activity)
}
