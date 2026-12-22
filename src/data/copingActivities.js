// Things to do during a craving. The Cravings page picks a few of these
// based on where the person is, what they're feeling, and how strong it is.
//
// places:   where it can be done without drawing attention
// feelings: the feelings it helps with most
// calming:  brings the body down fast (preferred when the craving is strong)
// gentle:   needs some focus, better when the craving is milder
//
// Text is written in both languages: { en: '…', bs: '…' } (see src/i18n).

export const PLACES = [
  { id: 'home', label: { en: 'At home', bs: 'Kod kuće' } },
  { id: 'work', label: { en: 'At work', bs: 'Na poslu' } },
  { id: 'public', label: { en: 'Out in public', bs: 'Na javnom mjestu' } },
  { id: 'friends', label: { en: 'With friends', bs: 'S prijateljima' } },
  { id: 'bed', label: { en: 'In bed', bs: 'U krevetu' } },
]

export const FEELINGS = [
  { id: 'stressed', label: { en: 'Stressed', bs: 'Stres' } },
  { id: 'bored', label: { en: 'Bored', bs: 'Dosada' } },
  { id: 'lonely', label: { en: 'Lonely', bs: 'Usamljenost' } },
  { id: 'angry', label: { en: 'Angry', bs: 'Ljutnja' } },
  { id: 'overwhelmed', label: { en: 'Overwhelmed', bs: 'Sve mi je previše' } },
  { id: 'anxious', label: { en: 'Anxious', bs: 'Anksioznost' } },
  { id: 'sad', label: { en: 'Sad', bs: 'Tuga' } },
  { id: 'tired', label: { en: 'Tired', bs: 'Umor' } },
  { id: 'ashamed', label: { en: 'Ashamed', bs: 'Stid' } },
  { id: 'restless', label: { en: 'Restless', bs: 'Nemir' } },
  // Good moods bring cravings too: celebrating is a common trigger.
  { id: 'celebrating', label: { en: 'In a good mood', bs: 'Dobro raspoloženje' } },
  { id: 'unsure', label: { en: 'Not sure', bs: 'Ne znam' } },
]

const EVERYWHERE = ['home', 'work', 'public', 'friends', 'bed']

export const activities = [
  {
    id: 'delay',
    title: { en: 'Wait ten minutes first', bs: 'Prvo sačekaj deset minuta' },
    body: {
      en: 'You don’t have to decide anything now. Just agree to wait ten minutes. Cravings rise, peak and fade, often faster than it feels.',
      bs: 'Ne moraš sada ništa odlučivati. Samo pristani da sačekaš deset minuta. Kriza raste, dođe do vrhunca i onda splasne, često brže nego što misliš.',
    },
    places: EVERYWHERE,
    feelings: ['stressed', 'bored', 'lonely', 'angry', 'overwhelmed', 'unsure', 'anxious', 'sad', 'tired', 'ashamed', 'restless', 'celebrating'],
    calming: true,
  },
  {
    id: 'kind-words',
    title: { en: 'Talk to yourself like a friend would', bs: 'Razgovaraj sa sobom kao s prijateljem' },
    body: {
      en: 'What would you say to a friend who felt like this right now? Say that to yourself, in your head or out loud. It may feel awkward. Do it anyway.',
      bs: 'Kakve riječi bi pomogle prijatelju koji se sada ovako osjeća? Reci ih sebi, u sebi ili naglas. Možda će ti biti čudno, ali uradi to svejedno.',
    },
    places: EVERYWHERE,
    feelings: ['ashamed', 'sad'],
  },
  {
    id: 'rest-first',
    title: { en: 'Rest before you decide anything', bs: 'Odmori se prije nego što išta odlučiš' },
    body: {
      en: 'Tiredness makes every urge louder. Sit or lie down with your eyes closed for ten minutes. If it’s late, the best next step may simply be sleep.',
      bs: 'Umor pojača svaku krizu. Sjedni ili lezi deset minuta zatvorenih očiju. Ako je kasno, najbolje je možda jednostavno otići na spavanje.',
    },
    places: ['home', 'bed'],
    feelings: ['tired', 'sad'],
    calming: true,
  },
  {
    id: 'celebrate-differently',
    title: { en: 'Celebrate another way', bs: 'Proslavi na drugi način' },
    body: {
      en: 'Good news deserves a reward. Pick one that won’t cost you tomorrow: your favourite food, a call to someone who’ll be happy for you, or something small you’ve been wanting.',
      bs: 'Dobre vijesti zaslužuju nagradu. Odaberi onu koja te sutra neće koštati: omiljeno jelo, poziv nekome ko će se radovati s tobom ili nešto sitno što odavno želiš.',
    },
    places: EVERYWHERE,
    feelings: ['celebrating'],
  },
  {
    id: 'long-exhale',
    title: { en: 'Breathe out longer than you breathe in', bs: 'Izdahni duže nego što udahneš' },
    body: {
      en: 'In through your nose for four. Out slowly for six. Do it five times. Nobody around you will notice.',
      bs: 'Udahni kroz nos dok brojiš do četiri. Polahko izdahni dok brojiš do šest. Ponovi pet puta. Niko oko tebe neće primijetiti.',
    },
    places: EVERYWHERE,
    feelings: ['stressed', 'angry', 'overwhelmed', 'unsure', 'anxious', 'restless'],
    calming: true,
    link: { to: '/quiet-room', label: { en: 'Breathe in the Quiet Room', bs: 'Diši u Mirnoj sobi' }, places: ['home', 'bed'] },
  },
  {
    id: 'grounding',
    title: { en: 'Five things you can see', bs: 'Pet stvari koje vidiš' },
    body: {
      en: 'Name five things you can see, four you can hear, three you can touch. Say them in your head, slowly. It pulls your attention back into the room.',
      bs: 'Imenuj pet stvari koje vidiš, četiri koje čuješ i tri koje možeš dodirnuti. Izgovori ih u sebi, polahko. Tako se pažnja vraća u sobu.',
    },
    places: EVERYWHERE,
    feelings: ['overwhelmed', 'stressed', 'unsure', 'anxious', 'restless'],
    calming: true,
  },
  {
    id: 'cold-water',
    title: { en: 'Cold water on your hands and face', bs: 'Hladna voda na ruke i lice' },
    body: {
      en: 'Run cold water over your wrists for thirty seconds, then splash your face. The shock of cold slows your heart rate down.',
      bs: 'Pusti hladnu vodu niz zapešća pola minute, pa se umij. Nagla hladnoća smiruje srce.',
    },
    places: ['home', 'work', 'public', 'friends'],
    feelings: ['angry', 'overwhelmed', 'stressed', 'anxious', 'restless'],
    calming: true,
  },
  {
    id: 'urge-surf',
    title: { en: 'Watch the craving like a wave', bs: 'Posmatraj krizu kao talas' },
    body: {
      en: 'Where do you feel it: chest, throat, hands? Don’t fight it. Notice it, give it a number, and check again in a minute. Watch it change.',
      bs: 'Gdje je osjećaš: u grudima, grlu, rukama? Ne bori se s njom. Primijeti je, daj joj ocjenu od 1 do 10 i provjeri opet za minutu. Gledaj kako se mijenja.',
    },
    places: EVERYWHERE,
    feelings: ['unsure', 'stressed', 'bored', 'restless'],
    gentle: true,
  },
  {
    id: 'move',
    title: { en: 'Change where you are', bs: 'Promijeni mjesto' },
    body: {
      en: 'Stand up and go somewhere else, even just another room or the other side of the street. A short walk is better. Cravings are often tied to a place.',
      bs: 'Ustani i idi negdje drugdje, makar u drugu sobu ili na drugu stranu ulice. Kratka šetnja je još bolja. Kriza je često vezana za mjesto.',
    },
    places: ['home', 'work', 'public'],
    feelings: ['bored', 'angry', 'stressed', 'unsure', 'restless', 'sad'],
  },
  {
    id: 'step-away',
    title: { en: 'Step away for a few minutes', bs: 'Skloni se na par minuta' },
    body: {
      en: 'Go to the bathroom or outside for some air. Get a drink you’re comfortable with. You don’t owe anyone an explanation.',
      bs: 'Idi do toaleta ili izađi na zrak. Uzmi nešto bezalkoholno. Nikome ništa ne moraš objašnjavati.',
    },
    places: ['friends'],
    feelings: ['stressed', 'overwhelmed', 'angry', 'unsure', 'bored', 'lonely', 'anxious', 'celebrating', 'ashamed'],
    calming: true,
    link: { to: '/experience-room', label: { en: 'Practise what to say', bs: 'Uvježbaj šta ćeš reći' } },
  },
  {
    id: 'message',
    title: { en: 'Send someone a message', bs: 'Pošalji nekome poruku' },
    body: {
      en: 'It doesn’t have to be about the craving. “Hey, how’s your day?” is enough. Being in touch with someone helps.',
      bs: 'Ne mora biti o krizi. „Hej, šta ima?” je sasvim dovoljno. Pomaže već i to da se nekome javiš.',
    },
    places: EVERYWHERE,
    feelings: ['lonely', 'overwhelmed', 'bored', 'sad', 'celebrating'],
  },
  {
    id: 'call',
    title: { en: 'Talk to someone now', bs: 'Razgovaraj s nekim odmah' },
    body: {
      en: 'Plavi telefon is free and anonymous. You can say as little as you want, and you can hang up whenever you like.',
      bs: 'Plavi telefon je besplatan i anoniman. Možeš reći samo onoliko koliko želiš i prekinuti kad god hoćeš.',
    },
    places: ['home', 'bed', 'public'],
    feelings: ['lonely', 'overwhelmed', 'sad', 'anxious', 'ashamed'],
    calming: true,
    call: true,
  },
  {
    id: 'hands-busy',
    title: { en: 'Give your hands something to do', bs: 'Uposli ruke' },
    body: {
      en: 'Wash a few dishes, tidy one surface, fold some clothes. Pick something small you can finish in five minutes.',
      bs: 'Operi malo suđa, pospremi sto, složi malo veša. Nešto sitno što možeš završiti za pet minuta.',
    },
    places: ['home'],
    feelings: ['bored', 'stressed', 'angry', 'restless'],
  },
  {
    id: 'water',
    title: { en: 'Drink a glass of water slowly', bs: 'Polahko popij čašu vode' },
    body: {
      en: 'And eat something if you haven’t for a while. Hunger and tiredness can feel a lot like a craving.',
      bs: 'I pojedi nešto ako je prošlo dosta od zadnjeg obroka. Glad i umor znaju se osjećati baš kao kriza.',
    },
    places: ['home', 'work', 'friends'],
    feelings: ['unsure', 'bored', 'stressed', 'tired', 'anxious'],
  },
  {
    id: 'write',
    title: { en: 'Write three lines', bs: 'Napiši tri rečenice' },
    body: {
      en: 'In your phone’s notes: what happened just before this, what you’re feeling, what you actually need right now. No one else will read it.',
      bs: 'U bilješke na telefonu: šta se desilo malo prije ovoga, šta osjećaš i šta ti zapravo treba. To niko drugi neće čitati.',
    },
    places: ['home', 'work', 'bed', 'public'],
    feelings: ['angry', 'stressed', 'lonely', 'unsure', 'sad', 'ashamed', 'anxious'],
    gentle: true,
  },
  {
    id: 'muscles',
    title: { en: 'Tense and release', bs: 'Zategni i opusti' },
    body: {
      en: 'Squeeze your feet for five seconds, then let go. Then your legs, your hands, your shoulders. Move up slowly and notice the difference.',
      bs: 'Stegni stopala pet sekundi, pa ih opusti. Zatim noge, šake i ramena. Polahko idi prema gore i primijeti razliku.',
    },
    places: ['bed', 'home'],
    feelings: ['stressed', 'overwhelmed', 'angry', 'unsure', 'anxious', 'restless'],
    calming: true,
  },
  {
    id: 'get-up',
    title: { en: 'Get up for a little while', bs: 'Ustani nakratko' },
    body: {
      en: 'If you can’t sleep, don’t lie there fighting it. Turn on a soft light, go to another room, and come back when you feel heavier.',
      bs: 'Ako ne možeš zaspati, nemoj ležati i boriti se s tim. Upali slabo svjetlo, pređi u drugu sobu i vrati se u krevet kad ti se prispava.',
    },
    places: ['bed'],
    feelings: ['bored', 'lonely', 'unsure', 'stressed', 'restless', 'anxious'],
  },
  {
    id: 'tape-forward',
    title: { en: 'Think about tomorrow morning', bs: 'Misli na sutrašnje jutro' },
    body: {
      en: 'Not the first ten minutes after giving in, but the morning after. How would you want to feel when you wake up?',
      bs: 'Ne na prvih deset minuta ako popustiš, nego na jutro poslije. Kako se želiš osjećati kad se probudiš?',
    },
    places: EVERYWHERE,
    feelings: ['bored', 'unsure', 'lonely', 'celebrating', 'tired'],
    gentle: true,
  },
  {
    id: 'one-song',
    title: { en: 'Listen to one song all the way through', bs: 'Poslušaj jednu pjesmu do kraja' },
    body: {
      en: 'Put your headphones in and choose something you know well. Listen properly, not as background. When it ends, check the craving again.',
      bs: 'Stavi slušalice i odaberi nešto što dobro znaš. Slušaj pažljivo, ne kao pozadinu. Kad završi, provjeri kako je kriza.',
    },
    places: ['home', 'bed', 'public', 'work'],
    feelings: ['lonely', 'bored', 'stressed', 'sad', 'tired', 'restless'],
  },
  {
    id: 'push',
    title: { en: 'Push against a wall', bs: 'Gurni zid' },
    body: {
      en: 'Put both hands on a wall and push as hard as you can for ten seconds. Rest, then do it twice more. It gives the anger somewhere to go.',
      bs: 'Stavi obje ruke na zid i guraj što jače možeš deset sekundi. Odmori se, pa ponovi još dvaput. Tako ljutnja ima kuda izaći.',
    },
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
