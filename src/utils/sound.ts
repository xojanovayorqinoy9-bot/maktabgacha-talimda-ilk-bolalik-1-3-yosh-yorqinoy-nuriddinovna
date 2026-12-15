let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playGameSound(
  type: 'correct' | 'wrong' | 'win' | 'pull' | 'spin',
  muted: boolean
) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const playTone = (freq: number, start: number, dur: number, gainVal: number, wave: OscillatorType = 'sine') => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(gainVal, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur);
  };

  if (type === 'correct') {
    playTone(523.25, now, 0.12, 0.12, 'triangle');
    playTone(659.25, now + 0.08, 0.16, 0.12, 'triangle');
  } else if (type === 'wrong') {
    playTone(220, now, 0.18, 0.12, 'sawtooth');
    playTone(174.61, now + 0.1, 0.2, 0.1, 'sawtooth');
  } else if (type === 'pull') {
    playTone(440, now, 0.08, 0.1, 'triangle');
  } else if (type === 'spin') {
    playTone(587.33, now, 0.05, 0.06, 'sine');
  } else if (type === 'win') {
    playTone(523.25, now, 0.12, 0.12, 'triangle');
    playTone(659.25, now + 0.1, 0.12, 0.12, 'triangle');
    playTone(783.99, now + 0.2, 0.24, 0.14, 'triangle');
  }
}
