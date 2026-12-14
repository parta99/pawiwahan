/**
 * Kontroler Musik Latar Undangan:
 * - Jika `musicUrl` diisi di `weddingData.js`, memutar file audio tersebut via HTMLAudioElement.
 * - Jika `musicUrl` kosong, memainkan melodi ambient harpa/piano lembut via Web Audio API
 *   sehingga tombol musik selalu bekerja mulus tanpa bergantung link eksternal yang bisa mati.
 */
class WeddingMusicController {
  constructor() {
    this.audioEl = null;
    this.ctx = null;
    this.intervalId = null;
    this.isPlaying = false;
    this.stepIndex = 0;
  }

  playNote(freq, duration = 1.6, volume = 0.045) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  async start(musicUrl) {
    if (this.isPlaying) return true;

    if (musicUrl) {
      if (!this.audioEl || this.audioEl.src !== musicUrl) {
        this.audioEl = new Audio(musicUrl);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.45;
      }
      try {
        await this.audioEl.play();
        this.isPlaying = true;
        return true;
      } catch {
        return false;
      }
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    // Progresi arpeggio romantik (C - G - Am - F dalam nada lembut)
    const progression = [
      261.63, 329.63, 392.0, 523.25, // Cmaj7
      196.0, 293.66, 392.0, 493.88,  // G
      220.0, 329.63, 440.0, 523.25,  // Am
      174.61, 261.63, 349.23, 440.0, // Fmaj7
    ];

    this.playNote(progression[this.stepIndex % progression.length]);
    this.stepIndex += 1;

    this.intervalId = window.setInterval(() => {
      const freq = progression[this.stepIndex % progression.length];
      this.playNote(freq);
      this.stepIndex += 1;
    }, 680);

    this.isPlaying = true;
    return true;
  }

  pause() {
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isPlaying = false;
  }

  async toggle(musicUrl) {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.start(musicUrl);
  }
}

export const musicController = new WeddingMusicController();
