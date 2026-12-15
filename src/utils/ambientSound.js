// Soft background sound for the Quiet Room, made live in the browser with the
// Web Audio API. No sound files are downloaded: it's all shaped "noise", the same
// way rain or wind is just noise with some frequencies removed, plus a few tones
// for the birds and insects.
//
// The sun (day) scenes and the moon (night) scenes have their own sounds:
//   day:   beach (soft waves on sand, gulls), tropical (gently lapping bay, palm
//          leaves, a whistling bird), meadow (soft wind in long grass, crickets,
//          a distant bird)
//   night: night (soft wind and a low hum), rain, water (deep slow swell)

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
// A warm, soft breeze in the long grass and a gentle chorus of crickets,
// with a songbird far off once in a while.
function meadow(output, loops) {
  const grass = createNoise()
  const swell = gain(0.5)
  const breeze = audio.createOscillator()
  breeze.frequency.value = 0.06
  breeze.connect(gain(0.3)).connect(swell.gain)
  grass.connect(filter('bandpass', 1100, 0.8)).connect(filter('lowpass', 2000)).connect(swell).connect(output)
  grass.start()
  breeze.start()

  // Everything small and high goes through here, so it stays soft and round.
  const soft = filter('lowpass', 4500)
  soft.connect(output)

  // A cricket: a run of slow, even chirps. Each chirp is three tiny soft pulses.
  // Several overlap at different pitches, so it sounds like a quiet chorus.
  function cricket() {
    const at = audio.currentTime + 0.05
    const pitch = between(3400, 4100)
    const chirps = 6 + Math.floor(Math.random() * 8)
    const gap = between(0.8, 1.2)
    const peak = between(0.008, 0.016)
    for (let c = 0; c < chirps; c++) {
      for (let p = 0; p < 3; p++) {
        const t = at + c * gap + p * 0.045
        const tone = audio.createOscillator()
        tone.frequency.value = pitch
        const volume = gain(0)
        envelope(volume.gain, t, peak, 0.01, 0.03)
        tone.connect(volume).connect(soft)
        tone.start(t)
        tone.stop(t + 0.05)
      }
    }
  }

  // A few quick rising chirps from a bird across the field.
  function song() {
    const at = audio.currentTime + 0.05
    const pitch = between(2400, 3400)
    const notes = 2 + Math.floor(Math.random() * 2)
    for (let i = 0; i < notes; i++) {
      const t = at + i * 0.18
      const tone = audio.createOscillator()
      tone.frequency.setValueAtTime(pitch, t)
      tone.frequency.exponentialRampToValueAtTime(pitch * 1.25, t + 0.08)
      const volume = gain(0)
      envelope(volume.gain, t, 0.05, 0.02, 0.1)
      tone.connect(volume).connect(soft)
      tone.start(t)
      tone.stop(t + 0.13)
    }
  }

  cricket()
  repeat(loops, 2.5, 6, cricket)
  repeat(loops, 12, 25, song)
  return { nodes: [grass, breeze], volume: 0.22 }
}

// ---- Night ---------------------------------------------------------------

function rain(output) {
  // Rain: hiss without the harsh top and the rumble at the bottom.
  const noise = createNoise()
  noise.connect(filter('highpass', 500)).connect(filter('lowpass', 3500)).connect(output)
  noise.start()
  return { nodes: [noise], volume: 0.12 }
}

function water(output) {
  // Water: deep noise that slowly swells, like small waves.
  const noise = createNoise()
  const swell = gain(0.7)
  const wave = audio.createOscillator()
  wave.frequency.value = 0.12 // one swell every ~8 seconds
  wave.connect(gain(0.3)).connect(swell.gain)
  noise.connect(filter('lowpass', 450)).connect(swell).connect(output)
  noise.start()
  wave.start()
  return { nodes: [noise, wave], volume: 0.3 }
}

function night(output) {
  // Night: very soft wind plus a low, warm hum.
  const noise = createNoise()
  noise.connect(filter('lowpass', 280)).connect(output)
  const hum = gain(0.08)
  hum.connect(output)
  const tones = [110, 164.8].map((frequency) => {
    const tone = audio.createOscillator()
    tone.frequency.value = frequency
    tone.connect(hum)
    tone.start()
    return tone
  })
  noise.start()
  return { nodes: [noise, ...tones], volume: 0.18 }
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
