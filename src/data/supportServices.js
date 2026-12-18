// Real support services across Bosnia and Herzegovina.
//
// IMPORTANT: every number here must be real. Never add a made-up service:
// someone in crisis could call it. Check these again before presenting / launching,
// because phone numbers and meeting times change.
//
// free / anonymous: true = the service says so, null = we don't know yet (not shown).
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

export const LAST_CHECKED = 'December 2026'

export const CATEGORIES = [
  { id: 'phone', title: 'Talk on the phone', description: 'Helplines and counselling' },
  { id: 'groups', title: 'Meet people who get it', description: 'Support groups' },
  { id: 'professional', title: 'See a professional', description: 'Doctors, psychologists, treatment' },
  { id: 'online', title: 'Online & anonymous', description: 'Chat and video meetings' },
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
    when: 'Working days; check their current hours',
    contacts: [{ label: 'Call free', phone: '080 05 03 05' }],
    expect:
      "A counsellor or psychologist answers, wherever you are in Bosnia and Herzegovina. It's free and anonymous, and they say calls are not recorded. They also offer chat if talking out loud feels like too much.",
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
    when: 'Online (Zoom) on Wednesdays at 18:45; confirm the schedule with them first',
    contacts: [{ label: 'Phone / Viber', phone: '+387 67 100 5766' }],
    email: 'aabihsarajevo@gmail.com',
    website: 'https://www.aabih.org/',
    expect:
      'The only requirement to join is a desire to stop drinking. You can use just your first name, and you are welcome to only listen.',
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
    contacts: [{ label: 'Phone', phone: '061 029 416' }],
    email: 'tok.ba@hotmail.com',
    expect:
      'Group-based rehabilitation for people with gambling problems, with support for their families too. Call or email to ask how to join.',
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
    when: 'Outpatient clinic open 24 hours',
    contacts: [
      { label: 'Main line', phone: '033 257 750' },
      { label: '24-hour clinic', phone: '033 257 771' },
    ],
    email: 'zalcnarc@bih.net.ba',
    website: 'https://zalcnarc.net/',
    expect:
      "The public institution for treating addiction in Sarajevo Canton, including alcohol and drugs. They offer outpatient and inpatient treatment, and the outpatient clinic answers day and night.",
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
    expect:
      'Psychiatrists, psychologists and social workers inside the public health centres (Dom zdravlja). A good place to start if cravings come with stress, anxiety or low mood.',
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
    contacts: [{ label: 'Switchboard', phone: '033 292 500' }],
    website: 'https://judzks.ba/odvikavanje_od_pusenja/',
    expect:
      'The public health centre has information on quitting smoking. Ask your family doctor (porodični doktor) about a quit plan and what support is available near you.',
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
    contacts: [{ label: 'Switchboard', phone: '051 230 240' }],
    website: 'https://domzdravljabanjaluka.com/dz/centar-za-zastitu-mentalnog-zdravlja/',
    expect:
      'Psychiatrists and psychologists at the public health centre. Call the switchboard and ask for the mental health centre (CZMZ); they can tell you how to get an appointment.',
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
    contacts: [{ label: 'Phone', phone: '066 581 505' }],
    website: 'https://domzdravljabanjaluka.com/dz/centar-za-zastitu-mentalnog-zdravlja/',
    expect:
      'A phone line run by the Banja Luka mental health centre for people who gamble. You can call just to talk it through and ask what help exists.',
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
    when: 'Patients Mon–Fri 8:30–13:30, Sat 8:30–11:30',
    contacts: [
      { label: 'Phone', phone: '036 347 497' },
      { label: 'Mobile', phone: '063 045 045' },
    ],
    email: 'info@ovisnosti.ba',
    website: 'https://ovisnosti.ba/',
    expect:
      'An outpatient centre that specialises in addiction. You don’t stay overnight. Call first to ask whether they can help with your kind of addiction and how the first visit works.',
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
      { label: 'Phone', phone: '036 335 585' },
      { label: 'Phone', phone: '036 335 586' },
    ],
    email: 'cmz@dzmostar.com',
    website: 'https://dzmostar.com/centar-za-mentalno-zdravlje/',
    expect:
      'Psychiatrists, psychologists and social workers at the public health centre. A good place to start if cravings come with stress, anxiety or low mood.',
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
    when: 'Working days 7:00–15:30',
    contacts: [{ label: 'Phone (ext. 207)', phone: '035 368 411' }],
    website: 'https://dztuzla.ba/',
    expect:
      'Psychiatrists, psychologists and social workers at the public health centre. When the switchboard answers, ask for extension 207.',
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
    contacts: [{ label: 'Phone', phone: '035 268 111' }],
    website: 'https://www.ukctuzla.ba/',
    expect:
      'The hospital’s psychiatry clinic, which also treats addiction, including alcohol. Usually you come with a referral from your family doctor; call to ask how it works.',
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
    contacts: [{ label: 'Phone', phone: '032 244 544' }],
    email: 'zdkovisnost@bih.net.ba',
    expect:
      'The public institution for treating addiction in Zenica-Doboj Canton. Call to ask about outpatient help and what the first appointment involves.',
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
    contacts: [{ label: 'Phone', phone: '032 444 411' }],
    website: 'https://dzz.ba/centar-za-mentalnu-rehabilitaciju/',
    expect:
      'Psychiatrists, psychologists and social workers at the public health centre. A good place to start if cravings come with stress, anxiety or low mood.',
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
    contacts: [{ label: 'Phone', phone: '037 316 771' }],
    email: 'cbr.dzbihac@gmail.com',
    expect:
      'Psychiatrists, psychologists and social workers at the public health centre, in the Poliklinika building. Call to ask how to get an appointment.',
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
    contacts: [{ label: 'Phone', phone: '055 415 260' }],
    expect:
      'Psychiatrists and psychologists at the public health centre. Call to ask how to get an appointment.',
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
      { label: 'Adults', phone: '053 490 327' },
      { label: 'Switchboard', phone: '053 490 300' },
    ],
    expect:
      'Psychiatrists and psychologists at the public health centre. If the direct line doesn’t answer, call the switchboard and ask for the mental health centre (CZMZ).',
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
    contacts: [{ label: 'Phone', phone: '030 509 949' }],
    email: 'bolnica_tr@bih.net.ba',
    expect:
      'The hospital’s psychiatry ward, which also treats addiction. Usually you come with a referral from your family doctor; call to ask how it works.',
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
    contacts: [{ label: 'Phone', phone: '030 251 011' }],
    email: 'cmzbugojno@gmail.com',
    expect:
      'Psychiatrists, psychologists and social workers at the public health centre. Call to ask how to get an appointment.',
  },
]
