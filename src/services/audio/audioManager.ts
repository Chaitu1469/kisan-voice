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

  public async start(
    onAudioLevel: (level: number, bands?: number[]) => void,
    onSpeechDetected?: (level: number) => void,
    onDeviceDisconnected?: (reason: string) => void
  ): Promise<MediaStream> {
    if (this.isRunning && this.mediaStream) {
      this.setMicrophoneEnabled(true);
      return this.mediaStream;
    }

    this.audioLevelCallback = onAudioLevel;
    this.speechDetectedCallback = onSpeechDetected;
    this.deviceDisconnectedCallback = onDeviceDisconnected;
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
      this.audioContext = new AudioCtx();

      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }

      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 512;
      this.analyser.smoothingTimeConstant = 0.6;

      this.sourceNode = this.audioContext.createMediaStreamSource(stream);
      this.sourceNode.connect(this.analyser);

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

    const timeBuffer = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteTimeDomainData(timeBuffer);

    const freqBuffer = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(freqBuffer);

    // Map lower/speech-band FFT bins into 24 real spectrum bars (8..100%)
    const barCount = 24;
    const usefulBins = Math.min(freqBuffer.length, 96);
    const binStep = Math.max(1, Math.floor(usefulBins / barCount));
    const realBands: number[] = [];
    for (let b = 0; b < barCount; b++) {
      let sum = 0;
      for (let k = 0; k < binStep; k++) {
        sum += freqBuffer[b * binStep + k] || 0;
      }
      const avg = sum / binStep;
      realBands.push(Math.min(100, Math.max(8, Math.round((avg / 255) * 100))));
    }

    // Calculate RMS volume level
    let sumSquares = 0;
    for (let i = 0; i < timeBuffer.length; i++) {
      const norm = (timeBuffer[i] - 128) / 128; // Normalize to -1.0 to 1.0
      sumSquares += norm * norm;
    }
    const rms = Math.sqrt(sumSquares / timeBuffer.length);
    const normalizedLevel = Math.min(100, Math.round(rms * 250));

    if (this.audioLevelCallback) {
      this.audioLevelCallback(normalizedLevel, realBands);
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

    if (this.sourceNode) {
      this.sourceNode.disconnect();
      this.sourceNode = null;
    }

    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
      this.mediaStream = null;
    }

    if (this.audioContext && this.audioContext.state !== 'closed') {
      try {
        this.audioContext.close().catch(() => {});
      } catch {}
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

  /**
   * Real Hardware Capture Self-Test for Device Diagnostics:
   * Requests temporary getUserMedia stream, reads actual track label & sample RMS level,
   * and immediately releases all tracks and AudioContext resources.
   */
  public async runCaptureSelfTest(): Promise<{
    ok: boolean;
    deviceLabel: string;
    sampleLevel: number;
    error?: string;
  }> {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      return { ok: false, deviceLabel: 'Unavailable', sampleLevel: 0, error: 'getUserMedia API unsupported' };
    }
    let testStream: MediaStream | null = null;
    let testCtx: AudioContext | null = null;
    try {
      testStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: { ideal: true }, noiseSuppression: { ideal: true } }
      });
      const track = testStream.getAudioTracks()[0];
      const label = track?.label || 'Default Microphone';
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      let peakLevel = 0;
      if (AudioCtx) {
        testCtx = new AudioCtx();
        if (testCtx.state === 'suspended') await testCtx.resume();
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
      return { ok: true, deviceLabel: label, sampleLevel: peakLevel };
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
      if (testStream) {
        testStream.getTracks().forEach((t) => t.stop());
      }
      if (testCtx && testCtx.state !== 'closed') {
        try { await testCtx.close(); } catch {}
      }
    }
  }
}
