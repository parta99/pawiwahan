// Gentle Web Audio API Balinese Rindik (Pelog/Selendro pentatonic bamboo chime) ambient synthesizer
// Plays entirely in-browser without requiring external MP3 hosting.

class RindikAmbientPlayer {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private playing = false;
  private stepIndex = 0;

  // Pelog-inspired soothing frequencies (Hz): Ding, Dong, Deng, Dung, Dang
  private readonly scale = [
    293.66, // D4
    329.63, // E4
    392.0,  // G4
    440.0,  // A4
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
  ];

  // Gentle interlocking Rindik ostinato pattern (indices into scale)
  private readonly pattern = [0, 2, 4, 2, 5, 4, 3, 2, 1, 3, 4, 5, 6, 4, 2, 1];

  public isPlaying(): boolean {
    return this.playing;
  }

  public start(): void {
    if (this.playing) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.playing = true;
    this.scheduleNextNote();
  }

  public stop(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.playing) {
      this.stop();
    } else {
      this.start();
    }
    return this.playing;
  }

  private scheduleNextNote(): void {
    if (!this.playing || !this.ctx) return;

    const noteIdx = this.pattern[this.stepIndex % this.pattern.length];
    const freq = this.scale[noteIdx];
    this.playBambooStrike(freq, 0.055);

    // Every 4th beat add a soft lower Gong/Kempur resonance
    if (this.stepIndex % 4 === 0) {
      this.playBambooStrike(freq / 2, 0.032, 2.2);
    }

    this.stepIndex += 1;
    const jitter = (this.stepIndex % 3 === 0 ? 480 : 380);
    this.timerId = window.setTimeout(() => this.scheduleNextNote(), jitter);
  }

  private playBambooStrike(freq: number, peakGain: number, decaySeconds = 1.35): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Bamboo marimba warmth: fundamental sine + soft 2nd harmonic
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decaySeconds);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + decaySeconds + 0.05);
    harmonic.stop(now + decaySeconds + 0.05);
  }
}

export const rindikPlayer = new RindikAmbientPlayer();
