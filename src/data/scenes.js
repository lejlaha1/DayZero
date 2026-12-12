// Practice scenes for the Experience Room.
// Rules we keep: no pictures, no naming of brands, and no describing the
// substance in a tempting way. Each scene is a short "pressure" conversation.
//
// mood = the colours that set the feeling of the scene instead of a photo.
// Every answer has a reflection: kind, honest, never a score.
// TODO: replace or add scenes written from real experiences, they'll feel more real.

export const scenes = [
  {
    id: 'birthday',
    title: "A friend's birthday",
    teaser: '"Just one, come on."',
    level: 1,
    mood: { bg: '#f3e7d6', ink: '#6e5330', accent: '#c9a36b' },
    steps: [
      {
        speaker: 'Mia',
        action: 'holding something out to you',
        line: "You're not still doing that thing, are you? It's my birthday!",
        options: [
          {
            text: "I'm good, thanks.",
            reflection: 'Short answers are hard to argue with. You don\'t owe anyone a reason.',
          },
          {
            text: "Yeah, I'm taking a break. Feels good, honestly.",
            reflection: 'Being open can make people respect it, and it says this matters to you.',
          },
          {
            text: "I'm driving tonight.",
            reflection: "Excuses work once, but people may ask again next time. That's okay, it buys you tonight.",
          },
        ],
      },
      {
        speaker: 'Mia',
        action: 'laughing',
        line: 'One won\'t kill you. Everyone\'s having one.',
        options: [
          {
            text: "Still no, but I'm really glad I'm here.",
            reflection: 'Saying no to the thing and yes to the person keeps the friendship warm.',
          },
          {
            text: 'Can I get a soda instead?',
            reflection: 'Something in your hand often ends the questions on its own.',
          },
          {
            text: "I'm going to step outside for a minute.",
            reflection: 'Leaving the moment is a real skill, not a failure. You can always come back.',
          },
        ],
      },
    ],
  },
  {
    id: 'long-shift',
    title: 'After a long shift',
    teaser: 'Alone, tired, nothing to do.',
    level: 2,
    mood: { bg: '#dde4ec', ink: '#3f5266', accent: '#8ea3ba' },
    steps: [
      {
        speaker: 'Your own mind',
        action: 'on the way home',
        line: "You've earned it. Today was awful. Nobody would even know.",
        options: [
          {
            text: "I have earned something: a shower and food.",
            reflection: 'Swapping the reward, not skipping it, makes tired evenings easier.',
          },
          {
            text: "I'll text someone before I decide anything.",
            reflection: 'Reaching out puts a pause between the urge and the action. Pauses are where cravings fade.',
          },
          {
            text: 'Fine, just this once.',
            reflection: "Noticing this thought is already progress. What would help you choose differently next time?",
          },
        ],
      },
      {
        speaker: 'Your own mind',
        action: 'an hour later',
        line: "It's still there. Maybe it won't go away.",
        options: [
          {
            text: "Cravings peak and pass. I'll wait 10 minutes.",
            reflection: 'Most cravings fade within minutes. Waiting is doing something.',
          },
          {
            text: "I'll go to the Quiet Room for a bit.",
            reflection: "You don't have to fight it alone or out loud. Sitting with it counts.",
          },
          {
            text: "I'll go to bed early.",
            reflection: 'Sleep resets a lot. Tomorrow-you will thank you.',
          },
        ],
      },
    ],
  },
  {
    id: 'payday',
    title: 'Payday',
    teaser: "It's one tap away.",
    level: 3,
    mood: { bg: '#e3e4e0', ink: '#454b48', accent: '#9aa29c' },
    steps: [
      {
        speaker: 'A notification',
        action: 'on your phone',
        line: "Welcome back! Here's a bonus, just for you.",
        options: [
          {
            text: 'Mute it and delete the app.',
            reflection: 'Making it harder to reach is one of the strongest things you can do.',
          },
          {
            text: "Move my money to savings first.",
            reflection: "Putting a step between you and the money gives you time to think.",
          },
          {
            text: "I'll just look, I won't play.",
            reflection: "Looking is often how it starts. It's worth noticing that pull without judging it.",
          },
        ],
      },
      {
        speaker: 'A friend',
        action: 'in a group chat',
        line: "Big game tonight, everyone's putting something on it. You in?",
        options: [
          {
            text: "I'm in for watching, not betting.",
            reflection: 'You can keep the fun and the people, and drop the part that hurts.',
          },
          {
            text: "Not this time.",
            reflection: "Three words. No explanation needed.",
          },
          {
            text: "Leave the chat for tonight.",
            reflection: "Protecting your evening is allowed. Real friends will still be there tomorrow.",
          },
        ],
      },
    ],
  },
]
