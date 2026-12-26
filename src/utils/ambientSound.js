// Soft background sound for the Quiet Room, made live in the browser with the
// Web Audio API. Except for two real recordings (the night
// crickets and the meadow trees), it's all shaped "noise", the same
// way rain or wind is just noise with some frequencies removed, plus a few tones
// for the birds, chimes and bubbles.
//
// The sun (day) scenes and the moon (night) scenes have their own sounds:
//   day:   beach (soft waves on sand, gulls), tropical (gently lapping bay, palm
//          leaves, a whistling bird), meadow (light wind,
//          swaying trees and wind chimes)
//   night: night (real crickets), rain, water (a small trickling stream)

let audio = null // the AudioContext, created on the first click (browsers require that)
let noiseBuffer = null // two seconds of random noise, made once and reused
let current = null // what is playing right now

// Noise that loops forever (or until stopped).
function createNoise() {
  if (!noiseBuffer) {
    noiseBuffer = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  const source = audio.createBufferSource()
  source.buffer = noiseBuffer
  source.loop = true
  return source
}

function filter(type, frequency, q) {
  const node = audio.createBiquadFilter()
  node.type = type
  node.frequency.value = frequency
  if (q !== undefined) node.Q.value = q
  return node
}

function gain(value) {
  const node = audio.createGain()
  node.gain.value = value
  return node
}

// Swells a volume up to `peak` and lets it die away again.
function envelope(param, at, peak, attack, release) {
  param.setValueAtTime(0.0001, at)
  param.exponentialRampToValueAtTime(peak, at + attack)
  param.exponentialRampToValueAtTime(0.0001, at + attack + release)
}

function between(low, high) {
  return low + Math.random() * (high - low)
}

// Plays `sound` again and again with a random pause between, until the mood stops.
function repeat(loops, minSeconds, maxSeconds, sound) {
  const loop = { timer: null }
  const next = () => {
    loop.timer = setTimeout(() => {
      sound()
      next()
    }, between(minSeconds, maxSeconds) * 1000)
  }
  next()
  loops.push(loop)
}

// ---- Real recordings -----------------------------------------------------
// Both are CC0 (free to use):
//   night-crickets.mp3: Griffith Park at night, by clif_creates
//     https://freesound.org/people/clif_creates/sounds/253664/
//   meadow-trees.mp3: one minute of trees moving in the wind, by Anya_Media
//     https://freesound.org/s/523389/
const recordings = {} // prepared recordings, each loaded the first time it's needed

async function loadRecording(file) {
  if (recordings[file]) return recordings[file]
  const response = await fetch(`/sounds/${file}`)
  if (!response.ok) throw new Error(`Could not load ${file}`)
  const recording = await audio.decodeAudioData(await response.arrayBuffer())

  // Skip the fades at both ends, then blend the last seconds into the first,
  // so you can't hear where it starts again.
  const rate = recording.sampleRate
  const start = 3 * rate
  const blend = 4 * rate
  const length = recording.length - start - 3 * rate - blend
  const loop = audio.createBuffer(recording.numberOfChannels, length, rate)
  for (let channel = 0; channel < recording.numberOfChannels; channel++) {
    const from = recording.getChannelData(channel)
    const to = loop.getChannelData(channel)
    for (let i = 0; i < length; i++) {
      to[i] = from[start + i]
      if (i < blend) {
        const angle = (i / blend) * (Math.PI / 2)
        to[i] = to[i] * Math.sin(angle) + from[start + length + i] * Math.cos(angle)
      }
    }
  }
  recordings[file] = loop
  return loop
}

// Plays a recording in a loop, keeping only the sound between `low` and `high` Hz.
// `nodes` is the scene's own list: the recording joins it once it has loaded.
function playRecording(file, { low, high, volume }, nodes, output) {
  loadRecording(file)
    .then((loop) => {
      if (current?.nodes !== nodes) return // already stopped, or another scene was picked
      const source = audio.createBufferSource()
      source.buffer = loop
      source.loop = true
      const fadeIn = gain(0)
      fadeIn.gain.setValueAtTime(0, audio.currentTime)
      fadeIn.gain.linearRampToValueAtTime(volume, audio.currentTime + 2)
      source.connect(filter('highpass', low)).connect(filter('lowpass', high)).connect(fadeIn).connect(output)
      source.start()
      nodes.push(source)
    })
    .catch(() => {}) // no connection: the scene plays without the recording
}

// ---- Day: beach ----------------------------------------------------------
// Long, slow, soft waves that roll in and gently wash back down the sand,
// over a calm open sea, with a gull calling far away now and then.
// Kept warm and low on purpose: no bright, hissy crash.
function beach(output, loops) {
  const sea = createNoise()
  sea.connect(filter('lowpass', 300)).connect(gain(0.25)).connect(output)
  sea.start()

  function wave() {
    const at = audio.currentTime + 0.05
    const water = createNoise()
    // The body of the wave: brightens only a little as it rolls in.
    const body = filter('lowpass', 250)
    body.frequency.setValueAtTime(250, at)
    body.frequency.linearRampToValueAtTime(750, at + 3.5)
    body.frequency.exponentialRampToValueAtTime(300, at + 10)
    const bodyVolume = gain(0)
    envelope(bodyVolume.gain, at, 0.6, 3.5, 6.5)
    water.connect(body).connect(bodyVolume).connect(output)
    // The wash: a soft, muffled shhh as the water slides back.
    const washVolume = gain(0)
    envelope(washVolume.gain, at + 3.2, 0.1, 1.2, 5)
    water.connect(filter('bandpass', 1000, 0.7)).connect(filter('lowpass', 1600)).connect(washVolume).connect(output)
    water.start(at, Math.random() * 2)
    water.stop(at + 10.5)
  }

  function gull() {
    const at = audio.currentTime + 0.05
    const calls = 1 + Math.floor(Math.random() * 3)
    const pitch = between(1050, 1350)
    const far = filter('bandpass', 1400, 1.2)
    far.connect(gain(0.5)).connect(output)
    for (let i = 0; i < calls; i++) {
      const t = at + i * 0.45
      const cry = audio.createOscillator()
      cry.type = 'triangle'
      cry.frequency.setValueAtTime(pitch * 1.25, t)
      cry.frequency.exponentialRampToValueAtTime(pitch * 0.8, t + 0.35)
      const volume = gain(0)
      envelope(volume.gain, t, 0.05, 0.05, 0.35)
      cry.connect(volume).connect(far)
      cry.start(t)
      cry.stop(t + 0.42)
    }
  }

  wave()
  repeat(loops, 9, 13, wave)
  repeat(loops, 14, 30, gull)
  return { nodes: [sea], volume: 0.3 }
}

// ---- Day: tropical -------------------------------------------------------
// A calm bay: small, soft waves lapping gently at the shore, a warm breeze
// through the palm leaves, and a tropical bird whistling in the trees.
function tropical(output, loops) {
  // Palm leaves: a soft rustle that rises a little when the breeze comes.
  const leaves = createNoise()
  const rustle = gain(0.04)
  leaves.connect(filter('bandpass', 2000, 0.6)).connect(filter('lowpass', 3000)).connect(rustle).connect(output)
  const flutter = audio.createOscillator()
  flutter.frequency.value = 4
  flutter.connect(gain(0.01)).connect(rustle.gain)
  leaves.start()
  flutter.start()

  function gust() {
    const now = audio.currentTime
    rustle.gain.setTargetAtTime(between(0.08, 0.14), now, 1.2)
    rustle.gain.setTargetAtTime(0.04, now + between(2, 3.5), 1.5)
  }

  // One small wave: a gentle swell in, then a soft slide back.
  function lap() {
    const at = audio.currentTime + 0.05
    const water = createNoise()
    const volume = gain(0)
    envelope(volume.gain, at, between(0.25, 0.4), 0.9, 2.6)
    water.connect(filter('bandpass', 550, 0.7)).connect(filter('lowpass', 1200)).connect(volume).connect(output)
    water.start(at, Math.random() * 2)
    water.stop(at + 3.7)
  }

  // A rounded, wobbly whistle of two to four notes.
  function bird() {
    const at = audio.currentTime + 0.05
    const notes = 2 + Math.floor(Math.random() * 3)
    let pitch = between(900, 1500)
    for (let i = 0; i < notes; i++) {
      const t = at + i * 0.32
      const call = audio.createOscillator()
      call.frequency.setValueAtTime(pitch, t)
      call.frequency.linearRampToValueAtTime(pitch * (Math.random() < 0.5 ? 1.2 : 0.85), t + 0.22)
      const wobble = audio.createOscillator()
      wobble.frequency.value = 18
      wobble.connect(gain(pitch * 0.03)).connect(call.frequency)
      const volume = gain(0)
      envelope(volume.gain, t, 0.07, 0.04, 0.24)
      call.connect(volume).connect(output)
      call.start(t)
      call.stop(t + 0.3)
      wobble.start(t)
      wobble.stop(t + 0.3)
      pitch *= between(0.85, 1.2)
    }
  }

  lap()
  repeat(loops, 3, 5, lap)
  repeat(loops, 5, 9, gust)
  repeat(loops, 7, 15, bird)
  return { nodes: [leaves, flutter], volume: 0.28 }
}

// ---- Day: meadow ---------------------------------------------------------
// A light wind that rises and falls, trees swaying in it, and dangling wind chimes.
function meadow(output, loops) {
  const wind = createNoise()
  const tone = filter('lowpass', 600)
  const swell = gain(0.6)
  // Two slow, uneven rhythms, so the wind never sounds like it repeats.
  const breeze = audio.createOscillator()
  breeze.frequency.value = 0.07
  breeze.connect(gain(0.3)).connect(swell.gain)
  const drift = audio.createOscillator()
  drift.frequency.value = 0.11
  drift.connect(gain(250)).connect(tone.frequency)
  wind.connect(filter('highpass', 120)).connect(tone).connect(swell).connect(output)
  wind.start()
  breeze.start()
  drift.start()

  // One metal tube: a clear note with two quieter overtones that fade sooner.
  function chime(at, pitch, peak) {
    const overtones = [
      [1, 1, 3.5],
      [2.76, 0.3, 1.6],
      [5.4, 0.1, 0.6],
    ]
    for (const [ratio, loudness, ring] of overtones) {
      const note = audio.createOscillator()
      note.frequency.value = pitch * ratio
      const volume = gain(0)
      envelope(volume.gain, at, peak * loudness, 0.006, ring)
      note.connect(volume).connect(output)
      note.start(at)
      note.stop(at + ring + 0.05)
    }
  }

  // The wind knocks a few tubes together. All five notes go well with each other.
  const tubes = [523.3, 587.3, 659.3, 784, 880]
  function chimes() {
    let at = audio.currentTime + 0.05
    const strikes = 2 + Math.floor(Math.random() * 4)
    for (let i = 0; i < strikes; i++) {
      chime(at, tubes[Math.floor(Math.random() * tubes.length)], between(0.1, 0.2))
      at += between(0.15, 0.7)
    }
  }

  chimes()
  repeat(loops, 4, 9, chimes)

  // Real branches and leaves, turned up a lot because the recording is very quiet.
  // The highest sounds are softened, so a snapping twig doesn't startle anyone.
  const nodes = [wind, breeze, drift]
  playRecording('meadow-trees.mp3', { low: 150, high: 3500, volume: 23 }, nodes, output)
  return { nodes, volume: 0.3 }
}

// ---- Night ---------------------------------------------------------------

function rain(output) {
  // Rain: hiss without the harsh top and the rumble at the bottom.
  const noise = createNoise()
  noise.connect(filter('highpass', 500)).connect(filter('lowpass', 3500)).connect(output)
  noise.start()
  return { nodes: [noise], volume: 0.12 }
}

// A small stream: a soft, steady flow with lots of little bubbles and drips.
function water(output, loops) {
  const flow = createNoise()
  const swell = gain(0.5)
  const ripple = audio.createOscillator()
  ripple.frequency.value = 0.15
  ripple.connect(gain(0.12)).connect(swell.gain)
  flow.connect(filter('bandpass', 500, 0.6)).connect(filter('lowpass', 1400)).connect(swell).connect(output)
  flow.start()
  ripple.start()

  // A bubble is a tiny round "bloop": a short tone that slides quickly upwards.
  function bubble(at) {
    const pitch = between(350, 1100)
    const length = between(0.05, 0.13)
    const tone = audio.createOscillator()
    tone.frequency.setValueAtTime(pitch, at)
    tone.frequency.exponentialRampToValueAtTime(pitch * between(1.3, 1.9), at + length)
    const volume = gain(0)
    envelope(volume.gain, at, between(0.03, 0.16), 0.008, length)
    tone.connect(volume).connect(output)
    tone.start(at)
    tone.stop(at + length + 0.02)
  }

  // About a second and a half of bubbles at random moments.
  function trickle() {
    const count = 12 + Math.floor(Math.random() * 10)
    for (let i = 0; i < count; i++) bubble(audio.currentTime + between(0.05, 1.5))
  }

  trickle()
  repeat(loops, 0.9, 1.4, trickle)
  return { nodes: [flow, ripple], volume: 0.3 }
}

// Real crickets. The filters take away the far-off traffic rumble and the hiss.
function night(output) {
  const nodes = []
  playRecording('night-crickets.mp3', { low: 1200, high: 7000, volume: 1 }, nodes, output)
  return { nodes, volume: 2 } // the recording is very quiet, so it's turned up
}

const SOUNDS = { beach, tropical, meadow, rain, water, night }

export function playAmbient(mood) {
  stopAmbient()
  if (!audio) audio = new AudioContext()
  audio.resume()

  const master = gain(0)
  master.connect(audio.destination)

  const loops = [] // the repeating sounds (waves, birds...), stopped with the mood
  const { nodes, volume } = (SOUNDS[mood] || night)(master, loops)
  master.gain.linearRampToValueAtTime(volume, audio.currentTime + 2.5) // gentle fade in
  current = { master, nodes, loops }
}

export function stopAmbient() {
  if (!current) return
  const { master, nodes, loops } = current
  loops.forEach((loop) => clearTimeout(loop.timer)) // no more waves or birds
  const now = audio.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(master.gain.value, now)
  master.gain.linearRampToValueAtTime(0, now + 1.5) // gentle fade out
  setTimeout(() => {
    nodes.forEach((node) => node.stop())
    master.disconnect() // also silences any wave or bird already on its way
  }, 1600)
  current = null
}
