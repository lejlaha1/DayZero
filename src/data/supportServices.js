// Real support services across Bosnia and Herzegovina.
//
// IMPORTANT: every number here must be real. Never add a made-up service:
// someone in crisis could call it. Check these again before presenting / launching,
// because phone numbers and meeting times change.
//
// free / anonymous: true = the service says so, null = we don't know yet (not shown).
// Text shown to people is in both languages: { en: …, bs: … }. Names and addresses stay as they are.
// city: an id from cities.js. nationwide: true = can be used from anywhere in BiH.
//
// Rule for adding a city: only use a number that an official page lists, or that
// two separate sources agree on. The 2020 FMOH list below also has 24-hour
// mobile numbers; many were temporary COVID lines, so they are NOT used here.
//
// Sources (checked December 2026):
// - Federal Ministry of Finance, "Kontakti ustanova za liječenje ovisnosti":
//   https://www.fmf.gov.ba/Content/Open/102592?n=Kontakti_ustanova_za_lije%C4%8Denje_ovisnosti.pdf
// - FMOH, mental health centre contacts in FBiH and RS (April 2020):
//   https://covid19.fmoh.gov.ba/uploads/files/Kontakt%20brojevi%20CMZ-1a11957c438d8c65a68e462fc9f03ea5b2822537.pdf
// - Banja Luka: https://domzdravljabanjaluka.com/dz/centar-za-zastitu-mentalnog-zdravlja/
// - Mostar: https://ovisnosti.ba/kontakt and https://dzmostar.com/centar-za-mentalno-zdravlje/
// - Tuzla: https://dztuzla.ba/sluzbe-u-zajednici-i-specijalisticko-konsultativna-zdravstvena-zastita/
//   and https://www.ukctuzla.ba/ukctuzla/wp-content/uploads/2016/02/Alkoholizam.pdf
// - Zenica: https://dzz.ba/centar-za-mentalnu-rehabilitaciju/
// - Bijeljina: https://gradbijeljina.org/en/1881.health-centre-bijeljina.html
// - Doboj: https://www.askva.org/fileadmin/Akreditacija/ASKVA_registar_akreditacije_01nov24.pdf (address)
// Sarajevo:
// - Zavod za bolesti ovisnosti KS: https://zalcnarc.net/ and https://www.akta.ba/registar/8079/javna-ustanova-zavod-za-bolesti-ovisnosti-kantona-sarajevo
// - Plavi telefon: https://n1info.ba/vijesti/znate-li-da-potpuno-besplatno-i-anonimno-mozete-potraziti-psiholosku-pomoc/
// - AA Sarajevo: https://www.aabih.org/
// - TOK (gambling): https://muftijstvosarajevsko.ba/tretiranje-ovisnosti-kockanja-od-bankrota-do-samoubistva/
// - Mental health centres: https://judzks.ba/dom-zdravlja-centar/ and
//   https://udruzenjemenssana.org/info-centar-menssana/kontakt-podaci-nadleznih-sluzbi-za-mentalno-zdravlje-u-kantonu-sarajevo/centri-za-mentalno-zdravlje/
// - Quitting smoking: https://judzks.ba/odvikavanje_od_pusenja/

export const LAST_CHECKED = { en: 'December 2026', bs: 'decembar 2026.' }

export const CATEGORIES = [
  { id: 'phone', title: { en: 'Talk on the phone', bs: 'Razgovor telefonom' }, description: { en: 'Helplines and counselling', bs: 'Linije za pomoć i savjetovanje' } },
  { id: 'groups', title: { en: 'Meet people who get it', bs: 'Upoznaj ljude koji razumiju' }, description: { en: 'Support groups', bs: 'Grupe podrške' } },
  { id: 'professional', title: { en: 'See a professional', bs: 'Posjeti stručnjaka' }, description: { en: 'Doctors, psychologists, treatment', bs: 'Doktori, psiholozi, liječenje' } },
  { id: 'online', title: { en: 'Online & anonymous', bs: 'Online i anonimno' }, description: { en: 'Chat and video meetings', bs: 'Chat i video sastanci' } },
]

// "for" uses the ids from addictions.js; 'any' means it helps with everything.
export const services = [
  {
    id: 'plavi-telefon',
    nationwide: true,
    name: 'Plavi telefon',
    englishName: 'Blue Phone counselling line',
    categories: ['phone', 'online'],
    for: ['any'],
    free: true,
    anonymous: true,
    when: { en: 'Working days; check their current hours', bs: 'Radnim danima; provjeri trenutno radno vrijeme' },
    contacts: [{ label: { en: 'Call free', bs: 'Besplatan poziv' }, phone: '080 05 03 05' }],
    expect: {
      en: "A counsellor or psychologist answers, wherever you are in Bosnia and Herzegovina. It's free and anonymous, and they say calls are not recorded. They also offer chat if talking out loud feels like too much.",
      bs: 'Javlja se savjetnik ili psiholog, gdje god da se nalaziš u Bosni i Hercegovini. Besplatno je i anonimno, a kažu da se pozivi ne snimaju. Nude i chat, ako ti je razgovor naglas previše.',
    },
  },
  {
    id: 'aa-sarajevo',
    nationwide: true,
    name: 'Anonimni alkoholičari Sarajevo',
    englishName: 'Alcoholics Anonymous',
    categories: ['groups', 'online'],
    for: ['alcohol'],
    free: true,
    anonymous: true,
    when: { en: 'Online (Zoom) on Wednesdays at 18:45; confirm the schedule with them first', bs: 'Online (Zoom) srijedom u 18:45; prvo s njima provjeri raspored' },
    contacts: [{ label: { en: 'Phone / Viber', bs: 'Telefon / Viber' }, phone: '+387 67 100 5766' }],
    email: 'aabihsarajevo@gmail.com',
    website: 'https://www.aabih.org/',
    expect: {
      en: 'The only requirement to join is a desire to stop drinking. You can use just your first name, and you are welcome to only listen.',
      bs: 'Jedini uslov za pridruživanje je želja da prestaneš piti. Možeš koristiti samo ime, a dobrodošlo je i da samo slušaš.',
    },
  },
  {
    id: 'tok',
    city: 'sarajevo',
    name: 'TOK: Tretiranje ovisnosti kockanja',
    englishName: 'Gambling addiction programme (Muftijstvo sarajevsko)',
    categories: ['groups'],
    for: ['gambling'],
    free: null,
    anonymous: null,
    contacts: [{ label: { en: 'Phone', bs: 'Telefon' }, phone: '061 029 416' }],
    email: 'tok.ba@hotmail.com',
    expect: {
      en: 'Group-based rehabilitation for people with gambling problems, with support for their families too. Call or email to ask how to join.',
      bs: 'Grupna rehabilitacija za osobe s problemom kockanja, uz podršku i za njihove porodice. Nazovi ili pošalji e-mail da pitaš kako se uključiti.',
    },
  },
  {
    id: 'zavod-ovisnosti',
    city: 'sarajevo',
    name: 'Zavod za bolesti ovisnosti Kantona Sarajevo',
    englishName: 'Sarajevo Canton Institute for Addiction',
    categories: ['professional'],
    for: ['alcohol', 'other'],
    free: null,
    anonymous: null,
    where: 'Nahorevska 173, Sarajevo',
    when: { en: 'Outpatient clinic open 24 hours', bs: 'Ambulanta radi 24 sata' },
    contacts: [
      { label: { en: 'Main line', bs: 'Centrala' }, phone: '033 257 750' },
      { label: { en: '24-hour clinic', bs: 'Ambulanta 0–24' }, phone: '033 257 771' },
    ],
    email: 'zalcnarc@bih.net.ba',
    website: 'https://zalcnarc.net/',
    expect: {
      en: 'The public institution for treating addiction in Sarajevo Canton, including alcohol and drugs. They offer outpatient and inpatient treatment, and the outpatient clinic answers day and night.',
      bs: 'Javna ustanova za liječenje ovisnosti u Kantonu Sarajevo, uključujući alkohol i droge. Nude vanbolničko i bolničko liječenje, a ambulanta se javlja danju i noću.',
    },
  },
  {
    id: 'mental-health-centres',
    city: 'sarajevo',
    name: 'Centri za mentalno zdravlje Sarajevo',
    englishName: 'Community mental health centres',
    categories: ['professional'],
    for: ['any'],
    free: null,
    anonymous: null,
    locations: [
      { area: 'Centar', address: 'Vrazova 11, 3rd floor', phone: '033 292 500' },
      { area: 'Stari Grad', address: 'Obala Isa-bega Isakovića 9', phone: '033 537 783' },
      { area: 'Novi Grad', address: 'Bulevar Meše Selimovića 2', phone: '033 704 820' },
      { area: 'Ilidža', address: 'Mustafe Pintola 1', phone: '033 623 416' },
    ],
    expect: {
      en: 'Psychiatrists, psychologists and social workers inside the public health centres (Dom zdravlja). A good place to start if cravings come with stress, anxiety or low mood.',
      bs: 'Psihijatri, psiholozi i socijalni radnici u domovima zdravlja. Dobro mjesto za početak ako žudnju prate stres, anksioznost ili loše raspoloženje.',
    },
  },
  {
    id: 'quit-smoking',
    city: 'sarajevo',
    name: 'Dom zdravlja Kantona Sarajevo',
    englishName: 'Public health centre: help to quit smoking',
    categories: ['professional'],
    for: ['smoking'],
    free: null,
    anonymous: null,
    where: 'Vrazova 11, Sarajevo (central building)',
    contacts: [{ label: { en: 'Switchboard', bs: 'Centrala' }, phone: '033 292 500' }],
    website: 'https://judzks.ba/odvikavanje_od_pusenja/',
    expect: {
      en: 'The public health centre has information on quitting smoking. Ask your family doctor (porodični doktor) about a quit plan and what support is available near you.',
      bs: 'Dom zdravlja ima informacije o prestanku pušenja. Pitaj svog porodičnog doktora za plan odvikavanja i kakva podrška postoji u tvojoj blizini.',
    },
  },

  // ---- Banja Luka ----
  {
    id: 'banja-luka-czmz',
    city: 'banja-luka',
    name: 'Centar za zaštitu mentalnog zdravlja Banja Luka',
    englishName: 'Mental health centre (Dom zdravlja Banja Luka)',
    categories: ['professional'],
    for: ['any'],
    free: null,
    anonymous: null,
    contacts: [{ label: { en: 'Switchboard', bs: 'Centrala' }, phone: '051 230 240' }],
    website: 'https://domzdravljabanjaluka.com/dz/centar-za-zastitu-mentalnog-zdravlja/',
    expect: {
      en: 'Psychiatrists and psychologists at the public health centre. Call the switchboard and ask for the mental health centre (CZMZ); they can tell you how to get an appointment.',
      bs: 'Psihijatri i psiholozi u domu zdravlja. Nazovi centralu i traži Centar za zaštitu mentalnog zdravlja (CZMZ); reći će ti kako dobiti termin.',
    },
  },
  {
    id: 'banja-luka-gambling',
    city: 'banja-luka',
    name: 'Psihosocijalna podrška igračima igara na sreću',
    englishName: 'Support line for people who gamble (Dom zdravlja Banja Luka)',
    categories: ['phone'],
    for: ['gambling'],
    free: null,
    anonymous: null,
    contacts: [{ label: { en: 'Phone', bs: 'Telefon' }, phone: '066 581 505' }],
    website: 'https://domzdravljabanjaluka.com/dz/centar-za-zastitu-mentalnog-zdravlja/',
    expect: {
      en: 'A phone line run by the Banja Luka mental health centre for people who gamble. You can call just to talk it through and ask what help exists.',
      bs: 'Telefonska linija Centra za zaštitu mentalnog zdravlja Banja Luka za osobe koje se kockaju. Možeš nazvati samo da porazgovaraš i pitaš kakva pomoć postoji.',
    },
  },

  // ---- Mostar ----
  {
    id: 'mostar-ovisnosti',
    city: 'mostar',
    name: 'Centar za prevenciju i izvanbolničko liječenje ovisnosti Mostar',
    englishName: 'Centre for prevention and outpatient treatment of addiction',
    categories: ['professional'],
    for: ['any'],
    free: null,
    anonymous: null,
    where: 'Dr. Ante Starčevića 78, Mostar',
    when: { en: 'Patients Mon–Fri 8:30–13:30, Sat 8:30–11:30', bs: 'Prijem pacijenata pon–pet 8:30–13:30, sub 8:30–11:30' },
    contacts: [
      { label: { en: 'Phone', bs: 'Telefon' }, phone: '036 347 497' },
      { label: { en: 'Mobile', bs: 'Mobitel' }, phone: '063 045 045' },
    ],
    email: 'info@ovisnosti.ba',
    website: 'https://ovisnosti.ba/',
    expect: {
      en: 'An outpatient centre that specialises in addiction. You don’t stay overnight. Call first to ask whether they can help with your kind of addiction and how the first visit works.',
      bs: 'Vanbolnički centar specijalizovan za ovisnosti. Ne ostaje se preko noći. Prvo nazovi i pitaj mogu li pomoći s tvojom vrstom ovisnosti i kako izgleda prva posjeta.',
    },
  },
  {
    id: 'mostar-cmz',
    city: 'mostar',
    name: 'Centar za mentalno zdravlje Mostar',
    englishName: 'Mental health centre (Dom zdravlja Mostar)',
    categories: ['professional'],
    for: ['any'],
    free: null,
    anonymous: null,
    where: 'Hrvatskih branitelja bb, Mostar',
    contacts: [
      { label: { en: 'Phone', bs: 'Telefon' }, phone: '036 335 585' },
      { label: { en: 'Phone', bs: 'Telefon' }, phone: '036 335 586' },
    ],
    email: 'cmz@dzmostar.com',
    website: 'https://dzmostar.com/centar-za-mentalno-zdravlje/',
    expect: {
      en: 'Psychiatrists, psychologists and social workers at the public health centre. A good place to start if cravings come with stress, anxiety or low mood.',
      bs: 'Psihijatri, psiholozi i socijalni radnici u domu zdravlja. Dobro mjesto za početak ako žudnju prate stres, anksioznost ili loše raspoloženje.',
    },
  },

  // ---- Tuzla ----
  {
    id: 'tuzla-cmz',
    city: 'tuzla',
    name: 'Centar za mentalno zdravlje Tuzla',
    englishName: 'Mental health centre (Dom zdravlja Tuzla)',
    categories: ['professional'],
    for: ['any'],
    free: null,
    anonymous: null,
    where: 'Albina Herljevića 1, Tuzla',
    when: { en: 'Working days 7:00–15:30', bs: 'Radnim danima 7:00–15:30' },
    contacts: [{ label: { en: 'Phone (ext. 207)', bs: 'Telefon (lokal 207)' }, phone: '035 368 411' }],
    website: 'https://dztuzla.ba/',
    expect: {
      en: 'Psychiatrists, psychologists and social workers at the public health centre. When the switchboard answers, ask for extension 207.',
      bs: 'Psihijatri, psiholozi i socijalni radnici u domu zdravlja. Kad se javi centrala, traži lokal 207.',
    },
  },
  {
    id: 'tuzla-ukc-psychiatry',
    city: 'tuzla',
    name: 'Klinika za psihijatriju UKC Tuzla',
    englishName: 'Psychiatry clinic, University Clinical Centre Tuzla',
    categories: ['professional'],
    for: ['alcohol', 'gambling', 'other'],
    free: null,
    anonymous: null,
    where: 'Rate Dugonjića bb, Tuzla',
    contacts: [{ label: { en: 'Phone', bs: 'Telefon' }, phone: '035 268 111' }],
    website: 'https://www.ukctuzla.ba/',
    expect: {
      en: 'The hospital’s psychiatry clinic, which also treats addiction, including alcohol. Usually you come with a referral from your family doctor; call to ask how it works.',
      bs: 'Bolnička klinika za psihijatriju, koja liječi i ovisnosti, uključujući alkohol. Obično se dolazi s uputnicom porodičnog doktora; nazovi i pitaj kako to ide.',
    },
  },

  // ---- Zenica ----
  {
    id: 'zenica-zavod',
    city: 'zenica',
    name: 'Zavod za bolesti ovisnosti Zeničko-dobojskog kantona',
    englishName: 'Zenica-Doboj Canton Institute for Addiction',
    categories: ['professional'],
    for: ['alcohol', 'gambling', 'other'],
    free: null,
    anonymous: null,
    where: 'Aska Borića 28, Zenica',
    contacts: [{ label: { en: 'Phone', bs: 'Telefon' }, phone: '032 244 544' }],
    email: 'zdkovisnost@bih.net.ba',
    expect: {
      en: 'The public institution for treating addiction in Zenica-Doboj Canton. Call to ask about outpatient help and what the first appointment involves.',
      bs: 'Javna ustanova za liječenje ovisnosti u Zeničko-dobojskom kantonu. Nazovi i pitaj za vanbolničku pomoć i kako izgleda prvi termin.',
    },
  },
  {
    id: 'zenica-cmz',
    city: 'zenica',
    name: 'Centar za mentalnu rehabilitaciju Zenica',
    englishName: 'Mental health centre (Dom zdravlja Zenica)',
    categories: ['professional'],
    for: ['any'],
    free: null,
    anonymous: null,
    where: 'Fra Ivana Jukića 2, Zenica',
    when: '7:00–20:00',
    contacts: [{ label: { en: 'Phone', bs: 'Telefon' }, phone: '032 444 411' }],
    website: 'https://dzz.ba/centar-za-mentalnu-rehabilitaciju/',
    expect: {
      en: 'Psychiatrists, psychologists and social workers at the public health centre. A good place to start if cravings come with stress, anxiety or low mood.',
      bs: 'Psihijatri, psiholozi i socijalni radnici u domu zdravlja. Dobro mjesto za početak ako žudnju prate stres, anksioznost ili loše raspoloženje.',
    },
  },

  // ---- Bihać ----
  {
    id: 'bihac-cmz',
    city: 'bihac',
    name: 'Centar za mentalno zdravlje Bihać',
    englishName: 'Mental health centre (Poliklinika, Dom zdravlja Bihać)',
    categories: ['professional'],
    for: ['any'],
    free: null,
    anonymous: null,
    where: 'Put V korpusa bb, Bihać',
    contacts: [{ label: { en: 'Phone', bs: 'Telefon' }, phone: '037 316 771' }],
    email: 'cbr.dzbihac@gmail.com',
    expect: {
      en: 'Psychiatrists, psychologists and social workers at the public health centre, in the Poliklinika building. Call to ask how to get an appointment.',
      bs: 'Psihijatri, psiholozi i socijalni radnici u domu zdravlja, u zgradi Poliklinike. Nazovi i pitaj kako dobiti termin.',
    },
  },

  // ---- Bijeljina ----
  {
    id: 'bijeljina-czmz',
    city: 'bijeljina',
    name: 'Centar za zaštitu mentalnog zdravlja Bijeljina',
    englishName: 'Mental health centre (Dom zdravlja Bijeljina)',
    categories: ['professional'],
    for: ['any'],
    free: null,
    anonymous: null,
    where: 'Srpske vojske 53, Bijeljina',
    contacts: [{ label: { en: 'Phone', bs: 'Telefon' }, phone: '055 415 260' }],
    expect: {
      en: 'Psychiatrists and psychologists at the public health centre. Call to ask how to get an appointment.',
      bs: 'Psihijatri i psiholozi u domu zdravlja. Nazovi i pitaj kako dobiti termin.',
    },
  },

  // ---- Doboj ----
  {
    id: 'doboj-czmz',
    city: 'doboj',
    name: 'Centar za zaštitu mentalnog zdravlja Doboj',
    englishName: 'Mental health centre (Dom zdravlja Doboj)',
    categories: ['professional'],
    for: ['any'],
    free: null,
    anonymous: null,
    where: 'Nemanjina 18, Doboj',
    contacts: [
      { label: { en: 'Adults', bs: 'Odrasli' }, phone: '053 490 327' },
      { label: { en: 'Switchboard', bs: 'Centrala' }, phone: '053 490 300' },
    ],
    expect: {
      en: 'Psychiatrists and psychologists at the public health centre. If the direct line doesn’t answer, call the switchboard and ask for the mental health centre (CZMZ).',
      bs: 'Psihijatri i psiholozi u domu zdravlja. Ako se direktna linija ne javi, nazovi centralu i traži Centar za zaštitu mentalnog zdravlja (CZMZ).',
    },
  },

  // ---- Travnik ----
  {
    id: 'travnik-psychiatry',
    city: 'travnik',
    name: 'Opća bolnica Travnik: psihijatrijski odjel',
    englishName: 'Travnik General Hospital, psychiatry ward',
    categories: ['professional'],
    for: ['alcohol', 'gambling', 'other'],
    free: null,
    anonymous: null,
    where: 'Kalibunar bb, Travnik',
    contacts: [{ label: { en: 'Phone', bs: 'Telefon' }, phone: '030 509 949' }],
    email: 'bolnica_tr@bih.net.ba',
    expect: {
      en: 'The hospital’s psychiatry ward, which also treats addiction. Usually you come with a referral from your family doctor; call to ask how it works.',
      bs: 'Bolnički psihijatrijski odjel, koji liječi i ovisnosti. Obično se dolazi s uputnicom porodičnog doktora; nazovi i pitaj kako to ide.',
    },
  },

  // ---- Bugojno ----
  {
    id: 'bugojno-cmz',
    city: 'bugojno',
    name: 'Centar za mentalno zdravlje Bugojno',
    englishName: 'Mental health centre (Dom zdravlja Bugojno)',
    categories: ['professional'],
    for: ['any'],
    free: null,
    anonymous: null,
    where: 'Wagnerova 15, Bugojno',
    contacts: [{ label: { en: 'Phone', bs: 'Telefon' }, phone: '030 251 011' }],
    email: 'cmzbugojno@gmail.com',
    expect: {
      en: 'Psychiatrists, psychologists and social workers at the public health centre. Call to ask how to get an appointment.',
      bs: 'Psihijatri, psiholozi i socijalni radnici u domu zdravlja. Nazovi i pitaj kako dobiti termin.',
    },
  },
]
