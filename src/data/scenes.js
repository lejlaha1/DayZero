// Practice scenes for the Experience Room.
// Rules we keep: no pictures, no naming of brands, and no describing the
// substance in a tempting way. Each scene is a short "pressure" conversation.
//
// mood = the colours that set the feeling of the scene instead of a photo.
// Every answer has a reflection: kind, honest, never a score.
// TODO: replace or add scenes written from real experiences, they'll feel more real.
//
// Text is in both languages: { en: '…', bs: '…' }. A name (like 'Mia') can stay a plain string.

export const scenes = [
  {
    id: 'birthday',
    title: { en: "A friend's birthday", bs: 'Prijateljičin rođendan' },
    teaser: { en: '"Just one, come on."', bs: '„Samo jedno, hajde.”' },
    level: 1,
    mood: { bg: '#f3e7d6', ink: '#6e5330', accent: '#c9a36b' },
    steps: [
      {
        speaker: 'Mia',
        action: { en: 'holding something out to you', bs: 'pruža ti nešto' },
        line: {
          en: "You're not still doing that thing, are you? It's my birthday!",
          bs: 'Ne držiš se valjda još uvijek onoga? Rođendan mi je!',
        },
        options: [
          {
            text: { en: "I'm good, thanks.", bs: 'Ne, hvala, dobro mi je.' },
            reflection: {
              en: "Short answers are hard to argue with. You don't owe anyone a reason.",
              bs: 'S kratkim odgovorima se teško raspravljati. Nikome ne duguješ razlog.',
            },
          },
          {
            text: {
              en: "Yeah, I'm taking a break. Feels good, honestly.",
              bs: 'Da, pravim pauzu. Iskreno, prija mi.',
            },
            reflection: {
              en: 'Being open can make people respect it, and it says this matters to you.',
              bs: 'Otvorenost često izazove poštovanje, i pokazuje da ti je ovo važno.',
            },
          },
          {
            text: { en: "I'm driving tonight.", bs: 'Večeras vozim.' },
            reflection: {
              en: "Excuses work once, but people may ask again next time. That's okay, it buys you tonight.",
              bs: 'Izgovor upali jednom, ali ljudi mogu pitati ponovo sljedeći put. To je u redu, bar ti olakša večeras.',
            },
          },
        ],
      },
      {
        speaker: 'Mia',
        action: { en: 'laughing', bs: 'smije se' },
        line: {
          en: "One won't kill you. Everyone's having one.",
          bs: 'Jedno ti neće naškoditi. Svi uzimaju po jedno.',
        },
        options: [
          {
            text: {
              en: "Still no, but I'm really glad I'm here.",
              bs: 'I dalje ne, ali baš mi je drago što sam ovdje.',
            },
            reflection: {
              en: 'Saying no to the thing and yes to the person keeps the friendship warm.',
              bs: 'Kad kažeš „ne” stvari, a „da” osobi, prijateljstvo ostaje toplo.',
            },
          },
          {
            text: { en: 'Can I get a soda instead?', bs: 'Može li mi radije sok?' },
            reflection: {
              en: 'Something in your hand often ends the questions on its own.',
              bs: 'Kad imaš nešto u ruci, pitanja često prestanu sama od sebe.',
            },
          },
          {
            text: { en: "I'm going to step outside for a minute.", bs: 'Izaći ću na minut napolje.' },
            reflection: {
              en: 'Leaving the moment is a real skill, not a failure. You can always come back.',
              bs: 'Udaljiti se iz trenutka je prava vještina, a ne neuspjeh. Uvijek se možeš vratiti.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'good-news',
    title: { en: 'Good news', bs: 'Dobre vijesti' },
    teaser: { en: '"We have to celebrate!"', bs: '„Moramo proslaviti!”' },
    level: 1,
    mood: { bg: '#e9ecdb', ink: '#4c5934', accent: '#a7b57e' },
    steps: [
      {
        speaker: 'Amra',
        action: { en: 'after hearing your news', bs: 'nakon što je čula tvoju vijest' },
        line: {
          en: 'You got it?! We have to celebrate tonight, just like old times!',
          bs: 'Uspjelo ti je?! Moramo večeras proslaviti, baš kao u stara vremena!',
        },
        options: [
          {
            text: {
              en: "Yes! Let's celebrate. Dinner's on me.",
              bs: 'Da! Hajde da proslavimo. Večera je na meni.',
            },
            reflection: {
              en: "You can say yes to the celebration and still choose how it looks. Suggesting the plan yourself means it fits the person you're becoming.",
              bs: 'Možeš reći „da” proslavi i opet birati kako će izgledati. Kad plan predložiš ti, on odgovara osobi koja postaješ.',
            },
          },
          {
            text: { en: "I'd love to, but I celebrate differently now.", bs: 'Rado, ali sada slavim drugačije.' },
            reflection: {
              en: "Good news is worth marking. Saying it like this is honest, and it doesn't turn the moment into a big talk.",
              bs: 'Dobre vijesti vrijedi obilježiti. Ovako rečeno je iskreno, a trenutak se ne pretvara u veliki razgovor.',
            },
          },
          {
            text: { en: 'Sure, just like old times.', bs: 'Važi, kao u stara vremena.' },
            reflection: {
              en: 'Happy moments can pull you back to old habits as strongly as hard ones. Noticing that pull is the first step. What would celebrating look like without it?',
              bs: 'Sretni trenuci te mogu vratiti starim navikama jednako snažno kao i teški. Primijetiti tu privlačnost je prvi korak. Kako bi izgledalo slavlje bez toga?',
            },
          },
        ],
      },
      {
        speaker: { en: 'Your own mind', bs: 'Tvoj um' },
        action: { en: 'later, on your own', bs: 'kasnije, nasamo' },
        line: {
          en: "You deserve it. One night won't undo anything.",
          bs: 'Zaslužuješ. Jedna noć neće ništa pokvariti.',
        },
        options: [
          {
            text: {
              en: 'I do deserve something. Just not something that costs me tomorrow.',
              bs: 'Zaslužujem nešto. Samo ne nešto što će me sutra koštati.',
            },
            reflection: {
              en: 'Keep the reward, change what it is. Waking up proud tomorrow is part of the celebration.',
              bs: 'Zadrži nagradu, promijeni šta je ona. Buđenje s ponosom sutra je dio proslave.',
            },
          },
          {
            text: {
              en: "I'll tell someone who'll be happy for me.",
              bs: 'Reći ću nekome ko će se radovati sa mnom.',
            },
            reflection: {
              en: 'Sharing good news with someone who cares makes it last longer, and keeps you from being alone with the urge.',
              bs: 'Kad dobre vijesti podijeliš s nekim kome je stalo, radost traje duže i ne ostaješ nasamo s porivom.',
            },
          },
          {
            text: {
              en: "I'll write down what I'm proud of today.",
              bs: 'Zapisaću sve čime se danas mogu pohvaliti.',
            },
            reflection: {
              en: "You got here partly because of the days you didn't give in. That's worth remembering tonight.",
              bs: 'Ovaj uspjeh dijelom duguješ i danima u kojima je žudnja izgubila. Vrijedi se toga sjetiti večeras.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'long-shift',
    title: { en: 'After a long shift', bs: 'Nakon duge smjene' },
    teaser: { en: 'Alone, tired, nothing to do.', bs: 'Umor, tišina i ništa za raditi.' },
    level: 2,
    mood: { bg: '#dde4ec', ink: '#3f5266', accent: '#8ea3ba' },
    steps: [
      {
        speaker: { en: 'Your own mind', bs: 'Tvoj um' },
        action: { en: 'on the way home', bs: 'na putu kući' },
        line: {
          en: "You've earned it. Today was awful. Nobody would even know.",
          bs: 'Ovo ti pripada. Dan je bio užasan. Niko ne bi ni saznao.',
        },
        options: [
          {
            text: { en: 'I have earned something: a shower and food.', bs: 'Nešto mi i pripada: tuš i hrana.' },
            reflection: {
              en: 'Swapping the reward, not skipping it, makes tired evenings easier.',
              bs: 'Kad nagradu zamijeniš, a ne odustaneš od nje, umorne večeri postaju lakše.',
            },
          },
          {
            text: {
              en: "I'll text someone before I decide anything.",
              bs: 'Poslaću nekome poruku prije nego što išta odlučim.',
            },
            reflection: {
              en: 'Reaching out puts a pause between the urge and the action. Pauses are where cravings fade.',
              bs: 'Kad se nekome javiš, napraviš pauzu između poriva i djela. U pauzama žudnja splasne.',
            },
          },
          {
            text: { en: 'Fine, just this once.', bs: 'Dobro, samo ovaj put.' },
            reflection: {
              en: 'Noticing this thought is already progress. What would help you choose differently next time?',
              bs: 'Primijetiti ovu misao je već napredak. Šta bi ti pomoglo da sljedeći put odabereš drugačije?',
            },
          },
        ],
      },
      {
        speaker: { en: 'Your own mind', bs: 'Tvoj um' },
        action: { en: 'an hour later', bs: 'sat kasnije' },
        line: { en: "It's still there. Maybe it won't go away.", bs: 'Još je tu. Možda neće proći.' },
        options: [
          {
            text: {
              en: "Cravings peak and pass. I'll wait 10 minutes.",
              bs: 'Žudnja dostigne vrhunac i prođe. Sačekaću 10 minuta.',
            },
            reflection: {
              en: 'Most cravings fade within minutes. Waiting is doing something.',
              bs: 'Većina žudnji splasne za nekoliko minuta. Čekati znači nešto činiti.',
            },
          },
          {
            text: { en: "I'll go to the Quiet Room for a bit.", bs: 'Otići ću malo u Tihu sobu.' },
            reflection: {
              en: "You don't have to fight it alone or out loud. Sitting with it counts.",
              bs: 'Ne moraš se boriti s tim nasamo ni naglas. I samo biti s tim se računa.',
            },
          },
          {
            text: { en: "I'll go to bed early.", bs: 'Leći ću ranije.' },
            reflection: {
              en: 'Sleep resets a lot. Tomorrow-you will thank you.',
              bs: 'San mnogo toga osvježi. Sutrašnje jutro će ti biti lakše.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'old-spot',
    title: { en: 'The old spot', bs: 'Staro mjesto' },
    teaser: { en: 'Walking past where you used to go.', bs: 'Put vodi pored starog mjesta.' },
    level: 2,
    mood: { bg: '#e3e1eb', ink: '#4b4761', accent: '#a19bbe' },
    steps: [
      {
        speaker: { en: 'Your own mind', bs: 'Tvoj um' },
        action: { en: 'passing the place you used to go', bs: 'u prolazu pored starog mjesta' },
        line: {
          en: "It's right there. You know exactly how it would feel.",
          bs: 'Odmah je tu. Tačno znaš kakav bi to osjećaj bio.',
        },
        options: [
          {
            text: { en: 'Keep walking and cross the street.', bs: 'Nastavi hodati i pređi ulicu.' },
            reflection: {
              en: 'Distance is one of the simplest tools there is. Every step away makes the next one easier.',
              bs: 'Udaljenost je jedan od najjednostavnijih alata. Svaki korak dalje olakšava sljedeći.',
            },
          },
          {
            text: {
              en: 'That feeling never lasted. The mornings after did.',
              bs: 'Taj osjećaj nikad nije trajao. Jutra poslije jesu.',
            },
            reflection: {
              en: 'Memory likes to keep the good part and drop the rest. Remembering the whole story weakens the pull.',
              bs: 'Sjećanje voli zadržati lijepi dio i izbaciti ostatak. Kad se sjetiš cijele priče, privlačnost slabi.',
            },
          },
          {
            text: { en: "I'll just stand here for a second.", bs: 'Samo ću malo stati ovdje.' },
            reflection: {
              en: "Lingering gives the craving time to grow. It's worth noticing, without blame. Next time, try planning a route that doesn't pass this way.",
              bs: 'Zadržavanje daje žudnji vremena da raste. Vrijedi to primijetiti, bez krivice. Sljedeći put pokušaj isplanirati put koji ne vodi ovuda.',
            },
          },
        ],
      },
      {
        speaker: { en: 'Someone you used to know', bs: 'Stari poznanik' },
        action: { en: 'waving from the doorway', bs: 'maše s vrata' },
        line: {
          en: 'Hey, long time no see! Come in for a minute, just to say hi.',
          bs: 'Hej, dugo se nismo vidjeli! Uđi na minut, samo da se pozdravimo.',
        },
        options: [
          {
            text: {
              en: "Good to see you! Can't stop, I'm on my way somewhere.",
              bs: 'Drago mi je što te vidim! Ne mogu stati, žurim negdje.',
            },
            reflection: {
              en: "Friendly and short. You don't need to explain where you're going or why.",
              bs: 'Ljubazno i kratko. Ne moraš objašnjavati kuda ideš ni zašto.',
            },
          },
          {
            text: {
              en: "I don't come here anymore, but let's grab a coffee sometime.",
              bs: 'Ne dolazim više ovdje, ali hajmo nekad na kafu.',
            },
            reflection: {
              en: "You can keep the person without the place. If they're a real friend, they'll meet you somewhere else.",
              bs: 'Možeš zadržati osobu bez mjesta. Ako je pravi prijatelj, naći će se s tobom negdje drugdje.',
            },
          },
          {
            text: {
              en: "I'll text someone I trust before I decide.",
              bs: 'Poslaću poruku nekome kome vjerujem prije nego što odlučim.',
            },
            reflection: {
              en: "Putting one message between you and the door gives you time. Cravings tied to a place usually fade once you've left it.",
              bs: 'Jedna poruka između tebe i vrata daje ti vremena. Žudnja vezana za mjesto obično splasne čim odeš.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'payday',
    title: { en: 'Payday', bs: 'Dan plate' },
    teaser: { en: "It's one tap away.", bs: 'Samo jedan klik dalje.' },
    level: 3,
    mood: { bg: '#e3e4e0', ink: '#454b48', accent: '#9aa29c' },
    steps: [
      {
        speaker: { en: 'A notification', bs: 'Obavještenje' },
        action: { en: 'on your phone', bs: 'na tvom telefonu' },
        line: {
          en: "Welcome back! Here's a bonus, just for you.",
          bs: 'Dobro došli nazad! Evo bonusa, samo za Vas.',
        },
        options: [
          {
            text: { en: 'Mute it and delete the app.', bs: 'Utišaj obavještenja i obriši aplikaciju.' },
            reflection: {
              en: 'Making it harder to reach is one of the strongest things you can do.',
              bs: 'Otežati sebi pristup je jedna od najjačih stvari koje možeš uraditi.',
            },
          },
          {
            text: { en: 'Move my money to savings first.', bs: 'Prvo prebaci novac na štednju.' },
            reflection: {
              en: 'Putting a step between you and the money gives you time to think.',
              bs: 'Korak između tebe i novca daje ti vremena da razmisliš.',
            },
          },
          {
            text: { en: "I'll just look, I won't play.", bs: 'Samo ću pogledati, neću igrati.' },
            reflection: {
              en: "Looking is often how it starts. It's worth noticing that pull without judging it.",
              bs: 'Gledanje je često način na koji sve počne. Vrijedi primijetiti tu privlačnost, bez osuđivanja.',
            },
          },
        ],
      },
      {
        speaker: { en: 'A friend', bs: 'Prijatelj' },
        action: { en: 'in a group chat', bs: 'u grupnom chatu' },
        line: {
          en: "Big game tonight, everyone's putting something on it. You in?",
          bs: 'Večeras velika utakmica, svi nešto stavljaju. Ulaziš li i ti?',
        },
        options: [
          {
            text: { en: "I'm in for watching, not betting.", bs: 'Ja sam za gledanje, ne za klađenje.' },
            reflection: {
              en: 'You can keep the fun and the people, and drop the part that hurts.',
              bs: 'Možeš zadržati zabavu i društvo, a izbaciti dio koji boli.',
            },
          },
          {
            text: { en: 'Not this time.', bs: 'Ovaj put ne.' },
            reflection: { en: 'Three words. No explanation needed.', bs: 'Tri riječi. Bez objašnjenja.' },
          },
          {
            text: { en: 'Leave the chat for tonight.', bs: 'Izađi iz chata za večeras.' },
            reflection: {
              en: 'Protecting your evening is allowed. Real friends will still be there tomorrow.',
              bs: 'Smiješ zaštititi svoje veče. Pravi prijatelji će i sutra biti tu.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'argument',
    title: { en: 'After a fight', bs: 'Nakon svađe' },
    teaser: { en: '"You always do this."', bs: '„Uvijek to radiš.”' },
    level: 3,
    mood: { bg: '#ebe1e1', ink: '#5c4548', accent: '#b38f93' },
    steps: [
      {
        speaker: { en: 'Someone you love', bs: 'Neko koga voliš' },
        action: { en: 'in the middle of an argument', bs: 'usred svađe' },
        line: {
          en: "You always do this. I can't even talk to you anymore.",
          bs: 'Uvijek to radiš. S tobom se više ne može ni razgovarati.',
        },
        options: [
          {
            text: {
              en: "I don't want to fight. Can we take ten minutes and come back to this?",
              bs: 'Ne želim se svađati. Možemo li napraviti pauzu od deset minuta pa se vratiti na ovo?',
            },
            reflection: {
              en: "Asking for a pause isn't running away. Things said in the heat of a fight rarely get solved, and promising to come back shows you care about fixing it.",
              bs: 'Tražiti pauzu nije bježanje. Ono što se kaže u žaru svađe rijetko se riješi, a obećanje da ćeš se vratiti pokazuje da ti je stalo da se stvar popravi.',
            },
          },
          {
            text: {
              en: "You're right. I'm the problem. I ruin everything.",
              bs: 'U pravu si. Ja sam problem. Sve uništim.',
            },
            reflection: {
              en: "When it hurts, it's easy to turn it all on yourself, and that's often the thought a craving feeds on. You can own your part without deciding you're the problem.",
              bs: 'Kad boli, lako je sve okrenuti protiv sebe, a upravo se takvom mišlju žudnja često hrani. Možeš preuzeti svoj dio odgovornosti, a da ne zaključiš da si ti problem.',
            },
          },
          {
            text: { en: "Fine. I'm leaving.", bs: 'Dobro. Odlazim.' },
            reflection: {
              en: "Wanting to get out is understandable. Leaving in anger often leads straight to the old habit, though. Saying when you'll be back turns it into a pause, not an escape.",
              bs: 'Želja da odeš je razumljiva. Ali odlazak u ljutnji često vodi pravo ka staroj navici. Kad kažeš kad ćeš se vratiti, to postaje pauza, a ne bijeg.',
            },
          },
        ],
      },
      {
        speaker: { en: 'Your own mind', bs: 'Tvoj um' },
        action: { en: 'alone, after the door closes', bs: 'nasamo, nakon što se vrata zatvore' },
        line: {
          en: 'You need something to take the edge off. Just to stop feeling this.',
          bs: 'Treba ti nešto da ovo ublaži. Samo da prestaneš ovo osjećati.',
        },
        options: [
          {
            text: {
              en: "This is hurt and anger. It's not really a need for the thing.",
              bs: 'Ovo je povrijeđenost i ljutnja. To zapravo nije potreba za tim.',
            },
            reflection: {
              en: 'Naming the feeling takes away some of its power. The urge promises to fix the feeling, but by morning it usually adds guilt on top of it.',
              bs: 'Kad imenuješ osjećaj, oduzmeš mu dio snage. Poriv obećava da će popraviti osjećaj, ali mu do jutra obično doda i krivicu.',
            },
          },
          {
            text: {
              en: "I'll walk it off first, then decide.",
              bs: 'Prvo ću prošetati da se smirim, pa ću onda odlučiti.',
            },
            reflection: {
              en: 'Moving your body burns off some of the stress a fight leaves behind. Twenty minutes later, most people choose differently than they would have in the first two.',
              bs: 'Kretanje troši dio stresa koji svađa ostavi za sobom. Dvadeset minuta kasnije većina ljudi odluči drugačije nego u prve dvije.',
            },
          },
          {
            text: { en: "I'll call someone who's on my side.", bs: 'Nazvaću nekoga ko je na mojoj strani.' },
            reflection: {
              en: 'After a fight you can feel completely alone. One voice on your side is often enough to get through the worst of it. If no one comes to mind, Plavi telefon is free and anonymous.',
              bs: 'Nakon svađe se možeš osjećati potpuno usamljeno. Jedan glas na tvojoj strani često je dovoljan da prebrodiš najgore. Ako ti niko ne pada na pamet, Plavi telefon je besplatan i anoniman.',
            },
          },
        ],
      },
      {
        speaker: { en: 'Them', bs: 'Ta osoba' },
        action: { en: 'a message, later that evening', bs: 'poruka, kasnije te večeri' },
        line: {
          en: "Are you okay? I didn't mean all of that.",
          bs: 'Jesi li dobro? Ne stojim iza svega što je rečeno.',
        },
        options: [
          {
            text: {
              en: "I'm okay. I didn't mean all of mine either. Can we talk tomorrow?",
              bs: 'Dobro sam. Ni ja ne stojim iza svega. Možemo li sutra razgovarati?',
            },
            reflection: {
              en: 'Making up matters more than who was right. Talking when you are both calm gives you a real chance to fix it.',
              bs: 'Pomirenje je važnije od toga ko je bio u pravu. Razgovor kad ste oboje smireni daje vam pravu priliku da to popravite.',
            },
          },
          {
            text: {
              en: "I'm struggling a bit tonight. Could you stay with me for a while?",
              bs: 'Večeras mi je malo teško. Možeš li ostati sa mnom neko vrijeme?',
            },
            reflection: {
              en: "Letting someone see the hard part is brave. People who love you often want to help but don't know how until you tell them.",
              bs: 'Pokazati nekome težak dio je hrabro. Ljudi koji te vole često žele pomoći, ali ne znaju kako dok im ne kažeš.',
            },
          },
          {
            text: { en: 'Leave it for now and get some sleep.', bs: 'Ostavi to za sada i naspavaj se.' },
            reflection: {
              en: "You don't have to fix everything tonight. Getting through this evening without the old habit is already a win, and tomorrow you'll have a clearer head.",
              bs: 'Ne moraš večeras sve popraviti. Prebroditi ovo veče bez stare navike je već pobjeda, a sutra ćeš imati bistriju glavu.',
            },
          },
        ],
      },
    ],
  },
]
