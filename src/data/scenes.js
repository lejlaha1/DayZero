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
  {
    id: 'argument',
    title: 'After a fight',
    teaser: '"You always do this."',
    level: 3,
    mood: { bg: '#ebe1e1', ink: '#5c4548', accent: '#b38f93' },
    steps: [
      {
        speaker: 'Someone you love',
        action: 'in the middle of an argument',
        line: "You always do this. I can't even talk to you anymore.",
        options: [
          {
            text: "I don't want to fight. Can we take ten minutes and come back to this?",
            reflection:
              "Asking for a pause isn't running away. Things said in the heat of a fight rarely get solved, and promising to come back shows you care about fixing it.",
          },
          {
            text: "You're right. I'm the problem. I ruin everything.",
            reflection:
              "When it hurts, it's easy to turn it all on yourself, and that's often the thought a craving feeds on. You can own your part without deciding you're the problem.",
          },
          {
            text: "Fine. I'm leaving.",
            reflection:
              "Wanting to get out is understandable. Leaving in anger often leads straight to the old habit, though. Saying when you'll be back turns it into a pause, not an escape.",
          },
        ],
      },
      {
        speaker: 'Your own mind',
        action: 'alone, after the door closes',
        line: 'You need something to take the edge off. Just to stop feeling this.',
        options: [
          {
            text: "This is hurt and anger. It's not really a need for the thing.",
            reflection:
              'Naming the feeling takes away some of its power. The urge promises to fix the feeling, but by morning it usually adds guilt on top of it.',
          },
          {
            text: "I'll walk it off first, then decide.",
            reflection:
              'Moving your body burns off some of the stress a fight leaves behind. Twenty minutes later, most people choose differently than they would have in the first two.',
          },
          {
            text: "I'll call someone who's on my side.",
            reflection:
              "After a fight you can feel completely alone. One voice on your side is often enough to get through the worst of it. If no one comes to mind, Plavi telefon is free and anonymous.",
          },
        ],
      },
      {
        speaker: 'Them',
        action: 'a message, later that evening',
        line: "Are you okay? I didn't mean all of that.",
        options: [
          {
            text: "I'm okay. I didn't mean all of mine either. Can we talk tomorrow?",
            reflection:
              'Making up matters more than who was right. Talking when you are both calm gives you a real chance to fix it.',
          },
          {
            text: "I'm struggling a bit tonight. Could you stay with me for a while?",
            reflection:
              "Letting someone see the hard part is brave. People who love you often want to help but don't know how until you tell them.",
          },
          {
            text: "Leave it for now and get some sleep.",
            reflection:
              "You don't have to fix everything tonight. Getting through this evening without the old habit is already a win, and tomorrow you'll have a clearer head.",
          },
        ],
      },
    ],
  },
]
