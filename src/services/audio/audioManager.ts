// Real-Time Audio Manager with VAD, Hardware Track Control, and Echo Cancellation
export class AudioManager {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private mediaStream: MediaStream | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private animationFrameId: number | null = null;
  private isRunning: boolean = false;
  private microphoneEnabled: boolean = true;

  // VAD thresholds
  private vadThreshold: number = 0.04; // RMS threshold
  private consecutiveSpeechFrames: number = 0;
  private speechDetectedCallback?: (level: number) => void;
  private audioLevelCallback?: (level: number, bands?: number[]) => void;
  private deviceDisconnectedCallback?: (reason: string) => void;
  private deviceChangeHandler: (() => void) | null = null;
  private pcmProcessorNode: ScriptProcessorNode | null = null;
  private pcmChunkCallback?: (pcm16k: Float32Array, rms: number) => void;

  /**
   * Synchronous gesture-preserving AudioContext initializer/unlocker.
   * Must be called cleanly on user tap BEFORE awaiting getUserMedia.
   */
  public unlockSync(): void {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        if (!this.audioContext || this.audioContext.state === 'closed') {
          this.audioContext = new AudioCtx();
        }
        if (this.audioContext.state === 'suspended') {
          this.audioContext.resume().catch(() => {});
        }
      }
    } catch {}
  }

  public async start(
    onAudioLevel: (level: number, bands?: number[]) => void,
    onSpeechDetected?: (level: number) => void,
    onDeviceDisconnected?: (reason: string) => void,
    onPcmChunk?: (pcm16k: Float32Array, rms: number) => void
  ): Promise<MediaStream> {
    if (this.isRunning && this.mediaStream) {
      this.setMicrophoneEnabled(true);
      return this.mediaStream;
    }

    this.audioLevelCallback = onAudioLevel;
    this.speechDetectedCallback = onSpeechDetected;
    this.deviceDisconnectedCallback = onDeviceDisconnected;
    this.pcmChunkCallback = onPcmChunk;
    this.microphoneEnabled = true;

    try {
      // Check browser support for audio constraints
      if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getSupportedConstraints) {
        const supported = navigator.mediaDevices.getSupportedConstraints();
        console.log('[AudioManager] Browser supported audio constraints:', {
          echoCancellation: !!supported.echoCancellation,
          noiseSuppression: !!supported.noiseSuppression,
          autoGainControl: !!supported.autoGainControl
        });
      }

      // Configure hardware constraints for acoustic echo protection
      const constraints: MediaStreamConstraints = {
        audio: {
          echoCancellation: { ideal: true },
          noiseSuppression: { ideal: true },
          autoGainControl: { ideal: true }
        }
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      this.mediaStream = stream;

      // Listen for hardware microphone disconnection
      stream.getAudioTracks().forEach((track) => {
        track.onended = () => {
          if (this.isRunning && this.deviceDisconnectedCallback) {
            console.warn('[AudioManager] Audio track ended unexpectedly (device disconnected).');
            this.deviceDisconnectedCallback('Microphone disconnected. Please reconnect or use text input.');
          }
        };
      });

      if (navigator.mediaDevices?.addEventListener) {
        this.deviceChangeHandler = async () => {
          if (!this.isRunning) return;
          try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            const hasMic = devices.some((d) => d.kind === 'audioinput');
            if (!hasMic && this.deviceDisconnectedCallback) {
              this.deviceDisconnectedCallback('No microphone input device detected.');
            }
          } catch {}
        };
        navigator.mediaDevices.addEventListener('devicechange', this.deviceChangeHandler);
      }

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.audioContext || this.audioContext.state === 'closed') {
        this.audioContext = new AudioCtx();
      }

      if (this.audioContext.state === 'suspended') {
        await Promise.race([
          this.audioContext.resume().catch(() => {}),
          new Promise((r) => setTimeout(r, 200))
        ]);
      }

      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 512;
      this.analyser.smoothingTimeConstant = 0.6;

      this.sourceNode = this.audioContext.createMediaStreamSource(stream);
      this.sourceNode.connect(this.analyser);

      // Attach non-blocking 16kHz PCM tap when local/streaming capture consumer requests PCM frames
      if (this.pcmChunkCallback && typeof this.audioContext.createScriptProcessor === 'function') {
        const processor = this.audioContext.createScriptProcessor(4096, 1, 1);
        const srcSampleRate = this.audioContext.sampleRate || 48000;
        processor.onaudioprocess = (ev) => {
          if (!this.isRunning || !this.microphoneEnabled || !this.pcmChunkCallback) return;
          const input = ev.inputBuffer.getChannelData(0);
          let sumSq = 0;
          for (let i = 0; i < input.length; i++) sumSq += input[i] * input[i];
          const rms = Math.sqrt(sumSq / input.length);
          const downsampled = AudioManager.resampleTo16kHz(input, srcSampleRate);
          this.pcmChunkCallback(downsampled, rms);
        };
        const silentSink = this.audioContext.createGain();
        silentSink.gain.value = 0;
        this.sourceNode.connect(processor);
        processor.connect(silentSink);
        silentSink.connect(this.audioContext.destination);
        this.pcmProcessorNode = processor;
      }

      this.isRunning = true;
      this.processAudio();
      console.log('[AudioManager] Audio pipeline initialized with active echoCancellation.');
      return stream;
    } catch (err) {
      console.error('[AudioManager] Microphone access failed:', err);
      throw err;
    }
  }

  /**
   * Hardware Track Gate:
   * Enables or disables microphone capture at the hardware track level.
   * Completely silences microphone buffers during assistant speech.
   */
  public setMicrophoneEnabled(enabled: boolean): void {
    this.microphoneEnabled = enabled;
    if (this.mediaStream) {
      this.mediaStream.getAudioTracks().forEach((track) => {
        track.enabled = enabled;
      });
      console.log(`[AudioManager] Microphone hardware tracks ${enabled ? 'ENABLED' : 'MUTED (playback protection)'}`);
    }
    if (!enabled && this.audioLevelCallback) {
      this.audioLevelCallback(0);
    }
  }

  public isMicrophoneEnabled(): boolean {
    return this.microphoneEnabled;
  }

  private processAudio = () => {
    if (!this.isRunning || !this.analyser) return;

    // If microphone is gated/muted during assistant speech, do not process VAD or levels
    if (!this.microphoneEnabled) {
      if (this.audioLevelCallback) {
        this.audioLevelCallback(0, undefined);
      }
      this.consecutiveSpeechFrames = 0;
      this.animationFrameId = requestAnimationFrame(this.processAudio);
      return;
    }

    const buffer = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteTimeDomainData(buffer);

    const freqBuffer = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(freqBuffer);
    const barCount = 24;
    const usefulBins = Math.min(freqBuffer.length, 96);
    const step = Math.max(1, Math.floor(usefulBins / barCount));
    const bands: number[] = [];
    for (let b = 0; b < barCount; b++) {
      let total = 0;
      for (let k = 0; k < step; k++) total += freqBuffer[b * step + k] || 0;
      bands.push(Math.min(100, Math.max(8, Math.round((total / step / 255) * 100))));
    }

    // Calculate RMS volume level
    let sumSquares = 0;
    for (let i = 0; i < buffer.length; i++) {
      const norm = (buffer[i] - 128) / 128; // Normalize to -1.0 to 1.0
      sumSquares += norm * norm;
    }
    const rms = Math.sqrt(sumSquares / buffer.length);
    const normalizedLevel = Math.min(100, Math.round(rms * 250));

    if (this.audioLevelCallback) {
      this.audioLevelCallback(normalizedLevel, bands);
    }

    // Voice Activity Detection (VAD)
    if (rms > this.vadThreshold) {
      this.consecutiveSpeechFrames++;
      if (this.consecutiveSpeechFrames >= 2) {
        if (this.speechDetectedCallback) {
          this.speechDetectedCallback(normalizedLevel);
        }
      }
    } else {
      this.consecutiveSpeechFrames = Math.max(0, this.consecutiveSpeechFrames - 1);
    }

    this.animationFrameId = requestAnimationFrame(this.processAudio);
  };

  public stop(): void {
    this.isRunning = false;
    this.microphoneEnabled = false;

    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    if (this.pcmProcessorNode) {
      try {
        this.pcmProcessorNode.onaudioprocess = null;
        this.pcmProcessorNode.disconnect();
      } catch {}
      this.pcmProcessorNode = null;
    }
    this.pcmChunkCallback = undefined;

    if (this.sourceNode) {
      try { this.sourceNode.disconnect(); } catch {}
      this.sourceNode = null;
    }

    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
      this.mediaStream = null;
    }

    if (this.audioContext && this.audioContext.state !== 'closed') {
      try { this.audioContext.close().catch(() => {}); } catch {}
      this.audioContext = null;
    }
    this.analyser = null;

    if (this.deviceChangeHandler && navigator.mediaDevices?.removeEventListener) {
      navigator.mediaDevices.removeEventListener('devicechange', this.deviceChangeHandler);
      this.deviceChangeHandler = null;
    }

    if (this.audioLevelCallback) {
      this.audioLevelCallback(0, undefined);
    }
  }

  public getStream(): MediaStream | null {
    return this.mediaStream;
  }

  public static resampleTo16kHz(samples: Float32Array, sourceRate: number): Float32Array {
    const targetRate = 16000;
    if (!sourceRate || sourceRate === targetRate) {
      return new Float32Array(samples);
    }
    const ratio = sourceRate / targetRate;
    const newLength = Math.max(1, Math.round(samples.length / ratio));
    const output = new Float32Array(newLength);
    for (let i = 0; i < newLength; i++) {
      const pos = i * ratio;
      const idx = Math.floor(pos);
      const frac = pos - idx;
      const a = samples[idx] ?? 0;
      const b = samples[Math.min(idx + 1, samples.length - 1)] ?? a;
      output[i] = a + (b - a) * frac;
    }
    return output;
  }

  public static getSupportedMimeTypes(): string[] {
    if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
      return [];
    }
    const candidates = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/ogg;codecs=opus',
      'audio/mp4',
      'audio/mp4;codecs=mp4a.40.2'
    ];
    return candidates.filter((mime) => {
      try { return MediaRecorder.isTypeSupported(mime); } catch { return false; }
    });
  }

  public async runCaptureSelfTest(): Promise<{
    ok: boolean;
    deviceLabel: string;
    sampleLevel: number;
    sampleRate?: number;
    trackState?: string;
    error?: string;
  }> {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      return { ok: false, deviceLabel: 'Unavailable', sampleLevel: 0, error: 'getUserMedia API unsupported' };
    }
    let testStream: MediaStream | null = null;
    let testCtx: AudioContext | null = null;
    try {
      testStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: { ideal: true }, noiseSuppression: { ideal: true }, autoGainControl: { ideal: true } }
      });
      const track = testStream.getAudioTracks()[0];
      const label = track?.label || 'Default Microphone';
      const trackState = track?.readyState || 'unknown';
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      let peakLevel = 0;
      let sampleRate: number | undefined;
      if (AudioCtx) {
        testCtx = new AudioCtx();
        if (testCtx.state === 'suspended') {
          await Promise.race([testCtx.resume().catch(() => {}), new Promise((r) => setTimeout(r, 200))]);
        }
        sampleRate = testCtx.sampleRate;
        const analyser = testCtx.createAnalyser();
        analyser.fftSize = 256;
        const src = testCtx.createMediaStreamSource(testStream);
        src.connect(analyser);
        const buf = new Uint8Array(analyser.frequencyBinCount);
        await new Promise((r) => setTimeout(r, 250));
        analyser.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) {
          const n = (buf[i] - 128) / 128;
          sum += n * n;
        }
        peakLevel = Math.min(100, Math.round(Math.sqrt(sum / buf.length) * 250));
        src.disconnect();
      }
      return { ok: true, deviceLabel: label, sampleLevel: peakLevel, sampleRate, trackState };
    } catch (err: any) {
      const name = err?.name || 'Error';
      return {
        ok: false,
        deviceLabel: 'Not captured',
        sampleLevel: 0,
        error: name === 'NotAllowedError'
          ? 'Microphone permission denied'
          : name === 'NotFoundError'
          ? 'No microphone hardware found'
          : err?.message || name
      };
    } finally {
      if (testStream) testStream.getTracks().forEach((t) => t.stop());
      if (testCtx && testCtx.state !== 'closed') {
        try { await testCtx.close(); } catch {}
      }
    }
  }
}
