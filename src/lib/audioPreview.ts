import { ALL_RELEASES, ReleaseItem, hashSeed } from '../data/studioData';

export interface PreviewState {
  currentId: string | null;
  playing: boolean;
  progress: number;
  currentTimeSec: number;
  durationSec: number;
  track: ReleaseItem | null;
}

type Listener = (state: PreviewState) => void;

const ROOTS = [98, 103.83, 110, 116.54, 123.47, 130.81, 138.59];
const PREVIEW_DURATION = 36;

export function formatAudioTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const whole = Math.floor(sec);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

class AudioPreviewEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private mode: 'synth' | 'audio' = 'synth';
  private timer: number | null = null;
  private rafId: number | null = null;
  private currentId: string | null = null;
  private playing = false;
  private nextTime = 0;
  private stepIdx = 0;
  private startedAt = 0;
  private offset = 0;
  private progress = 0;
  private currentTimeSec = 0;
  private durationSec = PREVIEW_DURATION;
  private listeners = new Set<Listener>();

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.getState());
    return () => {
      this.listeners.delete(fn);
    };
  }

  getState(): PreviewState {
    return {
      currentId: this.currentId,
      playing: this.playing,
      progress: this.progress,
      currentTimeSec: this.currentTimeSec,
      durationSec: this.durationSec,
      track: this.currentId ? ALL_RELEASES.find((r) => r.id === this.currentId) ?? null : null,
    };
  }

  private emit() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  private ensure(): boolean {
    if (this.ctx) return true;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;
    this.master.connect(this.ctx.destination);
    const len = Math.floor(this.ctx.sampleRate * 0.5);
    this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return true;
  }

  private ensureAudioEl(): HTMLAudioElement {
    if (this.audioEl) return this.audioEl;
    const el = new Audio();
    el.preload = 'auto';
    el.volume = 0.85;
    el.addEventListener('loadedmetadata', () => {
      if (this.mode === 'audio' && el.duration && Number.isFinite(el.duration)) {
        this.durationSec = el.duration;
        this.emit();
      }
    });
    el.addEventListener('ended', () => {
      if (this.mode === 'audio') {
        if (!this.playNext()) {
          this.stop();
        }
      }
    });
    this.audioEl = el;
    return el;
  }

  private stopAudioEl() {
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.removeAttribute('src');
      this.audioEl.load();
    }
  }

  private env(g: GainNode, t: number, a: number, dur: number, pk: number) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(pk, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dur);
  }

  private kick(t: number) {
    if (!this.ctx || !this.master) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.11);
    this.env(g, t, 0.004, 0.24, 0.85);
    o.connect(g);
    g.connect(this.master);
    o.start(t);
    o.stop(t + 0.3);
  }

  private noiseHit(t: number, type: BiquadFilterType, freq: number, dur: number, pk: number) {
    if (!this.ctx || !this.master || !this.noiseBuf) return;
    const s = this.ctx.createBufferSource();
    const f = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    s.buffer = this.noiseBuf;
    f.type = type;
    f.frequency.value = freq;
    if (type === 'bandpass') f.Q.value = 0.8;
    this.env(g, t, 0.002, dur, pk);
    s.connect(f);
    f.connect(g);
    g.connect(this.master);
    s.start(t);
    s.stop(t + dur + 0.1);
  }

  private bass(t: number, f: number, dur: number) {
    if (!this.ctx || !this.master) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const lp = this.ctx.createBiquadFilter();
    o.type = 'sawtooth';
    o.frequency.value = f;
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.exponentialRampToValueAtTime(160, t + dur);
    this.env(g, t, 0.01, dur, 0.24);
    o.connect(lp);
    lp.connect(g);
    g.connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.06);
  }

  private pad(t: number, fs: number[], dur: number) {
    if (!this.ctx || !this.master) return;
    fs.forEach((f, i) => {
      if (!this.ctx || !this.master) return;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = i % 2 ? 'triangle' : 'sine';
      o.frequency.value = f * (i === 2 ? 1.002 : 1);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055, t + dur * 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(this.master);
      o.start(t);
      o.stop(t + dur + 0.1);
    });
  }

  private profileFor(rel: ReleaseItem) {
    const bpm = Number(rel.bpm) || 124;
    const mood = bpm < 100 ? 'warm' : bpm < 126 ? 'melodic' : 'house';
    const root = ROOTS[hashSeed(rel.id) % ROOTS.length];
    return { bpm, root, mood };
  }

  private schedule(prof: { bpm: number; root: number; mood: string }, spb: number) {
    if (!this.ctx) return;
    const s16 = spb / 4;
    while (this.nextTime < this.ctx.currentTime + 0.25) {
      if (this.offset + (this.nextTime - this.startedAt) > PREVIEW_DURATION) {
        if (!this.playNext()) {
          this.stop();
        }
        return;
      }
      const s = this.stepIdx % 32;
      if (prof.mood === 'warm') {
        if (s % 8 === 0) this.kick(this.nextTime);
        if (s === 4 || s === 20) this.noiseHit(this.nextTime, 'highpass', 7200, 0.05, 0.13);
        if (s === 0) this.bass(this.nextTime, prof.root / 2, spb * 1.6);
        if (s === 12) this.bass(this.nextTime, prof.root * 0.75, spb);
        if (s === 0) this.pad(this.nextTime, [prof.root * 2, prof.root * 2.5, prof.root * 3], spb * 7);
        if (s === 24) this.noiseHit(this.nextTime, 'bandpass', 1800, 0.13, 0.3);
      } else if (prof.mood === 'melodic') {
        if (s === 0 || s === 10 || s === 20) this.kick(this.nextTime);
        if (s % 4 === 2)
          this.noiseHit(
            this.nextTime,
            'highpass',
            7200,
            s % 16 === 14 ? 0.16 : 0.05,
            s % 16 === 14 ? 0.16 : 0.13
          );
        if (s === 6 || s === 22) this.bass(this.nextTime, prof.root / 2, spb * 1.4);
        if (s === 0 || s === 16)
          this.pad(this.nextTime, [prof.root * 2, prof.root * 2.38, prof.root * 3.17], spb * 7.5);
      } else {
        if (s % 4 === 0) this.kick(this.nextTime);
        if (s % 8 === 4) this.noiseHit(this.nextTime, 'highpass', 7200, 0.16, 0.16);
        if (s % 4 === 2) this.noiseHit(this.nextTime, 'highpass', 7200, 0.05, 0.13);
        if (s === 0 || s === 6 || s === 14 || s === 22)
          this.bass(this.nextTime, (prof.root / 2) * (s === 14 ? 1.335 : 1), spb * 0.9);
        if (s === 0 || s === 16)
          this.pad(this.nextTime, [prof.root * 2, prof.root * 2.5, prof.root * 3], spb * 7.6);
        if (s === 12) this.noiseHit(this.nextTime, 'bandpass', 1800, 0.13, 0.3);
      }
      this.nextTime += s16;
      this.stepIdx++;
    }
  }

  private tick = () => {
    if (!this.playing) return;
    if (this.mode === 'audio' && this.audioEl) {
      const dur =
        this.audioEl.duration && Number.isFinite(this.audioEl.duration)
          ? this.audioEl.duration
          : 30;
      const cur = Math.min(dur, this.audioEl.currentTime || 0);
      this.durationSec = dur;
      this.currentTimeSec = cur;
      this.progress = dur > 0 ? Math.min(1, cur / dur) : 0;
      this.emit();
      this.rafId = requestAnimationFrame(this.tick);
      return;
    }
    if (!this.ctx) return;
    const elapsed = Math.min(
      PREVIEW_DURATION,
      Math.max(0, this.offset + (this.ctx.currentTime - this.startedAt))
    );
    this.durationSec = PREVIEW_DURATION;
    this.currentTimeSec = elapsed;
    this.progress = elapsed / PREVIEW_DURATION;
    this.emit();
    this.rafId = requestAnimationFrame(this.tick);
  };

  private clearLoops() {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private startSynthTrack(rel: ReleaseItem): boolean {
    this.stopAudioEl();
    this.mode = 'synth';
    if (!this.ensure() || !this.ctx || !this.master) return false;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    const prof = this.profileFor(rel);
    const spb = 60 / prof.bpm;
    this.currentId = rel.id;
    this.stepIdx = 0;
    this.offset = 0;
    this.progress = 0;
    this.currentTimeSec = 0;
    this.durationSec = PREVIEW_DURATION;
    this.playing = true;
    this.startedAt = this.ctx.currentTime + 0.06;
    this.nextTime = this.startedAt;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0.3, this.ctx.currentTime + 0.4);
    this.clearLoops();
    this.timer = window.setInterval(() => this.schedule(prof, spb), 25);
    this.schedule(prof, spb);
    this.emit();
    this.rafId = requestAnimationFrame(this.tick);
    return true;
  }

  private startTrack(rel: ReleaseItem): boolean {
    if (rel.audioUrl) {
      this.clearLoops();
      if (this.ctx && this.master) {
        this.master.gain.cancelScheduledValues(this.ctx.currentTime);
        this.master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      }
      const el = this.ensureAudioEl();
      this.mode = 'audio';
      this.currentId = rel.id;
      this.offset = 0;
      this.progress = 0;
      this.currentTimeSec = 0;
      this.durationSec = 30;
      this.playing = true;
      el.src = rel.audioUrl;
      el.currentTime = 0;
      this.emit();
      this.rafId = requestAnimationFrame(this.tick);
      void el.play().catch(() => {
        if (this.currentId === rel.id && this.mode === 'audio') {
          this.startSynthTrack(rel);
        }
      });
      return true;
    }
    return this.startSynthTrack(rel);
  }

  seek(ratio: number) {
    if (!this.currentId) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    if (this.mode === 'audio' && this.audioEl) {
      const dur =
        this.audioEl.duration && Number.isFinite(this.audioEl.duration)
          ? this.audioEl.duration
          : this.durationSec;
      const target = clamped * dur;
      this.audioEl.currentTime = target;
      this.currentTimeSec = target;
      this.durationSec = dur;
      this.progress = clamped;
      this.emit();
      return;
    }
    if (this.ctx) {
      const target = clamped * PREVIEW_DURATION;
      this.offset = target;
      this.startedAt = this.ctx.currentTime;
      this.nextTime = this.ctx.currentTime + 0.04;
      this.currentTimeSec = target;
      this.durationSec = PREVIEW_DURATION;
      this.progress = clamped;
      this.emit();
    }
  }

  pause() {
    if (!this.playing) return;
    if (this.mode === 'audio' && this.audioEl) {
      this.audioEl.pause();
      this.playing = false;
      this.clearLoops();
      this.emit();
      return;
    }
    if (!this.ctx || !this.master) return;
    this.offset += this.ctx.currentTime - this.startedAt;
    this.playing = false;
    this.clearLoops();
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.12);
    this.emit();
  }

  resume() {
    if (!this.currentId || this.playing) return;
    if (this.mode === 'audio' && this.audioEl && this.audioEl.src) {
      this.playing = true;
      this.clearLoops();
      this.emit();
      this.rafId = requestAnimationFrame(this.tick);
      void this.audioEl.play().catch(() => {
        const rel = ALL_RELEASES.find((r) => r.id === this.currentId);
        if (rel) this.startSynthTrack(rel);
      });
      return;
    }
    const rel = ALL_RELEASES.find((r) => r.id === this.currentId);
    if (!rel || !this.ensure() || !this.ctx || !this.master) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    const prof = this.profileFor(rel);
    const spb = 60 / prof.bpm;
    this.playing = true;
    this.startedAt = this.ctx.currentTime + 0.05;
    this.nextTime = this.startedAt;
    this.stepIdx = 0;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0.3, this.ctx.currentTime + 0.35);
    this.clearLoops();
    this.timer = window.setInterval(() => this.schedule(prof, spb), 25);
    this.schedule(prof, spb);
    this.emit();
    this.rafId = requestAnimationFrame(this.tick);
  }

  stop() {
    this.playing = false;
    this.clearLoops();
    this.stopAudioEl();
    if (this.ctx && this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setValueAtTime(this.master.gain.value, this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.15);
    }
    this.mode = 'synth';
    this.currentId = null;
    this.offset = 0;
    this.progress = 0;
    this.currentTimeSec = 0;
    this.durationSec = PREVIEW_DURATION;
    this.emit();
  }

  toggle(id: string): boolean {
    const rel = ALL_RELEASES.find((r) => r.id === id);
    if (!rel) return false;
    if (this.currentId === id) {
      if (this.playing) this.pause();
      else this.resume();
      return true;
    }
    if (this.currentId) {
      this.playing = false;
      this.clearLoops();
      this.stopAudioEl();
    }
    return this.startTrack(rel);
  }

  playNext(queueIds?: string[]): boolean {
    const ids = queueIds && queueIds.length > 0 ? queueIds : ALL_RELEASES.map((r) => r.id);
    if (ids.length === 0) return false;
    const idx = this.currentId ? ids.indexOf(this.currentId) : -1;
    const nextId = ids[(idx + 1) % ids.length];
    const rel = ALL_RELEASES.find((r) => r.id === nextId);
    if (!rel) return false;
    this.playing = false;
    this.clearLoops();
    this.stopAudioEl();
    return this.startTrack(rel);
  }

  playPrev(queueIds?: string[]): boolean {
    const ids = queueIds && queueIds.length > 0 ? queueIds : ALL_RELEASES.map((r) => r.id);
    if (ids.length === 0) return false;
    const idx = this.currentId ? ids.indexOf(this.currentId) : 0;
    const prevIdx = idx <= 0 ? ids.length - 1 : idx - 1;
    const rel = ALL_RELEASES.find((r) => r.id === ids[prevIdx]);
    if (!rel) return false;
    this.playing = false;
    this.clearLoops();
    this.stopAudioEl();
    return this.startTrack(rel);
  }
}

export const previewEngine = new AudioPreviewEngine();
