// Soft background sound for the Quiet Room, made live in the browser with the
// Web Audio API. No sound files are downloaded: it's all shaped "noise", the same
// way rain or wind is just noise with some frequencies removed.

let audio = null // the AudioContext, created on the first click (browsers require that)
let current = null // what is playing right now

// Two seconds of random noise that we loop forever.
function createNoise() {
  const buffer = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const source = audio.createBufferSource()
  source.buffer = buffer
  source.loop = true
  return source
}

function filter(type, frequency) {
  const node = audio.createBiquadFilter()
  node.type = type
  node.frequency.value = frequency
  return node
}

// Builds the sound for one mood and returns the nodes we must stop later.
function build(mood, output) {
  const noise = createNoise()

  if (mood === 'rain') {
    // Rain: hiss without the harsh top and the rumble at the bottom.
    noise.connect(filter('highpass', 500)).connect(filter('lowpass', 3500)).connect(output)
    noise.start()
    return { nodes: [noise], volume: 0.12 }
  }

  if (mood === 'water') {
    // Water: deep noise that slowly swells, like small waves.
    const swell = audio.createGain()
    swell.gain.value = 0.7
    const wave = audio.createOscillator()
    wave.frequency.value = 0.12 // one swell every ~8 seconds
    const depth = audio.createGain()
    depth.gain.value = 0.3
    wave.connect(depth).connect(swell.gain)
    noise.connect(filter('lowpass', 450)).connect(swell).connect(output)
    noise.start()
    wave.start()
    return { nodes: [noise, wave], volume: 0.3 }
  }

  // Night: very soft wind plus a low, warm hum.
  noise.connect(filter('lowpass', 280)).connect(output)
  const hum = audio.createGain()
  hum.gain.value = 0.08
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

export function playAmbient(mood) {
  stopAmbient()
  if (!audio) audio = new AudioContext()
  audio.resume()

  const master = audio.createGain()
  master.gain.value = 0
  master.connect(audio.destination)

  const { nodes, volume } = build(mood, master)
  master.gain.linearRampToValueAtTime(volume, audio.currentTime + 2.5) // gentle fade in
  current = { master, nodes }
}

export function stopAmbient() {
  if (!current) return
  const { master, nodes } = current
  const now = audio.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(master.gain.value, now)
  master.gain.linearRampToValueAtTime(0, now + 1.5) // gentle fade out
  setTimeout(() => nodes.forEach((node) => node.stop()), 1600)
  current = null
}
