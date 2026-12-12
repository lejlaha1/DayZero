// Real support services in Sarajevo (Kanton Sarajevo), Bosnia and Herzegovina.
//
// IMPORTANT: every number here must be real. Never add a made-up service:
// someone in crisis could call it. Check these again before presenting / launching,
// because phone numbers and meeting times change.
//
// free / anonymous: true = the service says so, null = we don't know yet (not shown).
//
// Sources (checked December 2026):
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
    name: 'Plavi telefon',
    englishName: 'Blue Phone counselling line',
    categories: ['phone', 'online'],
    for: ['any'],
    free: true,
    anonymous: true,
    when: 'Working days; check their current hours',
    contacts: [{ label: 'Call free', phone: '080 05 03 05' }],
    expect:
      "A counsellor or psychologist answers. It's free and anonymous, and they say calls are not recorded. They also offer chat if talking out loud feels like too much.",
  },
  {
    id: 'aa-sarajevo',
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
    name: 'Centri za mentalno zdravlje',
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
]
