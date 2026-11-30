import { ConnectivityState, ConnectivityStatus } from '../../types';

const HEALTH_TIMEOUT_MS = 6500;
const INTERNET_PROBE_TIMEOUT_MS = 3500;
const HEALTH_RETRY_BACKOFF_MS = 550;

export class ConnectivityService {
  private isOnline: boolean =
    typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean'
      ? navigator.onLine
      : true;
  private isSimulatedOffline: boolean = false;
  private isChecking: boolean = false;
  private status: ConnectivityStatus = 'connecting';
  private apiServerReachable: boolean = true;
  private internetReachable: boolean = true;
  private lastChecked: string = new Date().toISOString();
  private lastSuccessfulHealthCheck: string | null = null;
  private lastApiError: string | null = null;
  private lastHealthLatencyMs: number | null = null;
  private lastFailureKind: ConnectivityState['lastFailureKind'] = 'none';
  private consecutiveFailures: number = 0;
  private listeners: ((state: ConnectivityState) => void)[] = [];
  private checkIntervalId: number | null = null;
  private activeProbePromise: Promise<ConnectivityState> | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        console.log('[Connectivity] Browser online event detected. Verifying connectivity...');
        this.consecutiveFailures = 0;
        this.verifyRealConnectivity(true);
      });

      window.addEventListener('offline', () => {
        console.log('[Connectivity] Browser offline event detected.');
        this.handleOfflineEvent();
      });

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          this.verifyRealConnectivity();
        }
      });

      this.verifyRealConnectivity();

      this.checkIntervalId = window.setInterval(() => {
        this.verifyRealConnectivity();
      }, 25000);
    }
  }

  private handleOfflineEvent(): void {
    if (this.isSimulatedOffline) return;

    this.isOnline = false;
    this.internetReachable = false;
    this.apiServerReachable = false;
    this.status = 'offline';
    this.lastFailureKind = 'offline';
    this.lastApiError = 'Device is offline (navigator.onLine=false)';
    this.lastChecked = new Date().toISOString();
    this.notify();
  }

  private async probeSingleHealthAttempt(): Promise<{
    ok: boolean;
    latencyMs: number;
    retryable: boolean;
    failureKind: ConnectivityState['lastFailureKind'];
    errorMsg: string | null;
  }> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS);
    const t0 = Date.now();
    try {
      const response = await fetch('/api/health', {
        method: 'GET',
        cache: 'no-store',
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      const latencyMs = Date.now() - t0;

      if (!response.ok) {
        const retryable = response.status === 502 || response.status === 503 || response.status === 504;
        return {
          ok: false,
          latencyMs,
          retryable,
          failureKind: 'http_error',
          errorMsg: `/api/health HTTP ${response.status}`
        };
      }

      const contentType = response.headers?.get?.('content-type') || '';
      if (contentType && !contentType.includes('application/json')) {
        return {
          ok: false,
          latencyMs,
          retryable: false,
          failureKind: 'http_error',
          errorMsg: `Unexpected non-JSON health response (${contentType})`
        };
      }

      const data = await response.json().catch(() => null);
      if (!data || data.status !== 'ok') {
        return {
          ok: false,
          latencyMs,
          retryable: false,
          failureKind: 'http_error',
          errorMsg: 'Malformed /api/health payload'
        };
      }

      return { ok: true, latencyMs, retryable: false, failureKind: 'none', errorMsg: null };
    } catch (err: any) {
      clearTimeout(timeoutId);
      const latencyMs = Date.now() - t0;
      const isTimeout = err?.name === 'AbortError';
      return {
        ok: false,
        latencyMs,
        retryable: true,
        failureKind: isTimeout ? 'timeout' : 'network',
        errorMsg: isTimeout
          ? `/api/health timeout after ${HEALTH_TIMEOUT_MS}ms (serverless cold start or slow link)`
          : err?.message || 'Network request failed'
      };
    }
  }

  /**
   * Real multi-layered connectivity verification:
   * Shares a single in-flight probe, tolerates Vercel cold starts via bounded 6.5s timeout +
   * 1 controlled backoff retry, and never conflates backend outages with offline browser state.
   */
  public verifyRealConnectivity(isImmediate = false): Promise<ConnectivityState> {
    if (this.isSimulatedOffline) {
      this.notify();
      return Promise.resolve(this.getState());
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      this.handleOfflineEvent();
      return Promise.resolve(this.getState());
    }

    if (this.activeProbePromise) {
      return this.activeProbePromise;
    }

    this.activeProbePromise = this.executeConnectivityProbe(isImmediate).finally(() => {
      this.activeProbePromise = null;
    });

    return this.activeProbePromise;
  }

  private async executeConnectivityProbe(isImmediate: boolean): Promise<ConnectivityState> {
    this.isChecking = true;
    if (isImmediate) {
      this.notify();
    }

    let backendOk = false;
    const isBrowserOnline =
      typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean'
        ? navigator.onLine
        : true;
    let internetOk = isBrowserOnline;

    try {
      let attempt = await this.probeSingleHealthAttempt();
      if (!attempt.ok && attempt.retryable && isBrowserOnline) {
        await new Promise((r) => setTimeout(r, HEALTH_RETRY_BACKOFF_MS));
        if (typeof navigator === 'undefined' || navigator.onLine !== false) {
          attempt = await this.probeSingleHealthAttempt();
        }
      }

      backendOk = attempt.ok;
      this.lastHealthLatencyMs = attempt.latencyMs;
      this.lastFailureKind = attempt.failureKind;

      if (backendOk) {
        this.lastSuccessfulHealthCheck = new Date().toISOString();
        this.lastApiError = null;
        internetOk = true;
      } else {
        this.lastApiError = attempt.errorMsg || 'Backend API unreachable';
        if (isBrowserOnline) {
          const inetController = new AbortController();
          const inetTimeoutId = setTimeout(() => inetController.abort(), INTERNET_PROBE_TIMEOUT_MS);
          try {
            const inetRes = await fetch(
              'https://api.open-meteo.com/v1/forecast?latitude=20&longitude=78&current=temperature_2m',
              {
                method: 'HEAD',
                cache: 'no-store',
                mode: 'no-cors',
                signal: inetController.signal
              }
            ).catch(() => null);
            clearTimeout(inetTimeoutId);
            internetOk = inetRes !== null;
          } catch {
            clearTimeout(inetTimeoutId);
            internetOk = false;
          }
        } else {
          internetOk = false;
        }
      }

      this.apiServerReachable = backendOk;
      this.internetReachable = internetOk;

      if (backendOk) {
        this.consecutiveFailures = 0;
        this.status = 'online';
        this.isOnline = true;
      } else if (internetOk) {
        // General internet works even though backend is temporarily unreachable
        this.consecutiveFailures = 0;
        this.status = 'server_unavailable';
        this.isOnline = true;
      } else {
        this.consecutiveFailures++;
        if (this.consecutiveFailures >= 2 || !isBrowserOnline) {
          this.status = 'offline';
          this.isOnline = false;
        } else {
          this.status = 'limited';
        }
      }
    } catch (err: any) {
      console.warn('[Connectivity] Check encountered error:', err);
      this.lastFailureKind = 'network';
      this.lastApiError = err?.message || 'Connectivity probe error';
      this.status = isBrowserOnline ? 'limited' : 'offline';
      this.isOnline = isBrowserOnline;
    } finally {
      this.isChecking = false;
      this.lastChecked = new Date().toISOString();
      this.notify();
    }

    return this.getState();
  }

  public toggleSimulatedOffline(forceOffline?: boolean): boolean {
    this.isSimulatedOffline = forceOffline !== undefined ? forceOffline : !this.isSimulatedOffline;

    if (this.isSimulatedOffline) {
      this.isOnline = false;
      this.status = 'offline';
      this.apiServerReachable = false;
      this.internetReachable = false;
      this.lastFailureKind = 'offline';
    } else {
      this.verifyRealConnectivity(true);
    }

    this.lastChecked = new Date().toISOString();
    this.notify();
    return this.isSimulatedOffline;
  }

  public getStatusLabel(): string {
    if (this.isSimulatedOffline) return 'Offline (Simulated)';
    switch (this.status) {
      case 'online':
        return 'Online';
      case 'connecting':
        return 'Connecting...';
      case 'limited':
        return 'Limited Network';
      case 'server_unavailable':
        return 'Online (API Server Offline)';
      case 'offline':
        return 'Offline';
      default:
        return this.isOnline ? 'Online' : 'Offline';
    }
  }

  public getState(): ConnectivityState {
    const browserExplicitOffline =
      typeof navigator !== 'undefined' && navigator.onLine === false;
    const isOnlineNow =
      this.isSimulatedOffline || browserExplicitOffline ? false : !!this.isOnline;
    return {
      status: this.isSimulatedOffline || browserExplicitOffline ? 'offline' : this.status,
      isOnline: isOnlineNow,
      isChecking: this.isChecking,
      lastChecked: this.lastChecked,
      lastSuccessfulHealthCheck: this.lastSuccessfulHealthCheck,
      lastApiError: this.lastApiError,
      lastHealthLatencyMs: this.lastHealthLatencyMs,
      lastFailureKind: browserExplicitOffline ? 'offline' : this.lastFailureKind,
      apiServerReachable: isOnlineNow ? this.apiServerReachable : false,
      internetReachable: isOnlineNow ? this.internetReachable : false,
      statusLabel: browserExplicitOffline && !this.isSimulatedOffline ? 'Offline' : this.getStatusLabel()
    };
  }

  public subscribe(callback: (state: ConnectivityState) => void): () => void {
    this.listeners.push(callback);
    callback(this.getState());

    return () => {
      this.listeners = this.listeners.filter((l) => l !== callback);
    };
  }

  private notify(): void {
    const state = this.getState();
    this.listeners.forEach((callback) => callback(state));
  }

  public destroy(): void {
    if (this.checkIntervalId !== null) {
      clearInterval(this.checkIntervalId);
      this.checkIntervalId = null;
    }
  }
}

export const connectivityService = new ConnectivityService();
