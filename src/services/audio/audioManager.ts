// Real-Time Audio Manager with VAD and AnalyserNode
export class AudioManager {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private mediaStream: MediaStream | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private animationFrameId: number | null = null;
  private isRunning: boolean = false;

  // VAD thresholds
  private vadThreshold: number = 0.035; // RMS threshold
  private consecutiveSpeechFrames: number = 0;
  private speechDetectedCallback?: (level: number) => void;
  private audioLevelCallback?: (level: number) => void;

  public async start(
    onAudioLevel: (level: number) => void,
    onSpeechDetected?: (level: number) => void
  ): Promise<MediaStream> {
    if (this.isRunning && this.mediaStream) {
      return this.mediaStream;
    }

    this.audioLevelCallback = onAudioLevel;
    this.speechDetectedCallback = onSpeechDetected;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });

      this.mediaStream = stream;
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
      return stream;
    } catch (err) {
      console.error('Microphone access failed:', err);
      throw err;
    }
  }

  private processAudio = () => {
    if (!this.isRunning || !this.analyser) return;

    const buffer = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteTimeDomainData(buffer);

    // Calculate RMS volume level
    let sumSquares = 0;
    for (let i = 0; i < buffer.length; i++) {
      const norm = (buffer[i] - 128) / 128; // Normalize to -1.0 to 1.0
      sumSquares += norm * norm;
    }
    const rms = Math.sqrt(sumSquares / buffer.length);
    const normalizedLevel = Math.min(100, Math.round(rms * 250));

    if (this.audioLevelCallback) {
      this.audioLevelCallback(normalizedLevel);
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
      this.audioContext.close();
      this.audioContext = null;
    }

    if (this.audioLevelCallback) {
      this.audioLevelCallback(0);
    }
  }

  public getStream(): MediaStream | null {
    return this.mediaStream;
  }
}
