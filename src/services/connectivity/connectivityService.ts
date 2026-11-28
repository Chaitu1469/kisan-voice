import { ConnectivityState } from '../../types';

export class ConnectivityService {
  private isOnline: boolean = typeof navigator !== 'undefined' ? navigator.onLine : true;
  private isSimulatedOffline: boolean = false;
  private isChecking: boolean = false;
  private lastChecked: string = new Date().toISOString();
  private listeners: ((state: ConnectivityState) => void)[] = [];
  private checkIntervalId: number | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => this.handleNetworkEvent(true));
      window.addEventListener('offline', () => this.handleNetworkEvent(false));

      // Periodic health check every 15 seconds
      this.checkIntervalId = window.setInterval(() => {
        this.verifyRealConnectivity();
      }, 15000);
    }
  }

  private handleNetworkEvent(online: boolean): void {
    if (this.isSimulatedOffline) {
      // In simulated offline mode, keep reported status offline
      return;
    }
    this.isOnline = online;
    this.lastChecked = new Date().toISOString();
    this.notify();
  }

  public async verifyRealConnectivity(): Promise<boolean> {
    if (this.isSimulatedOffline) {
      this.notify();
      return false;
    }

    this.isChecking = true;
    this.notify();

    try {
      // Fast ping check with 3 second timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);

      const response = await fetch('/api/health', {
        method: 'GET',
        cache: 'no-store',
        signal: controller.signal
      }).catch(() => null);

      clearTimeout(timeoutId);

      this.isOnline = !!(response && response.ok);
    } catch {
      this.isOnline = navigator.onLine;
    } finally {
      this.isChecking = false;
      this.lastChecked = new Date().toISOString();
      this.notify();
    }

    return this.isOnline;
  }

  public toggleSimulatedOffline(forceOffline?: boolean): boolean {
    this.isSimulatedOffline = forceOffline !== undefined ? forceOffline : !this.isSimulatedOffline;
    this.isOnline = !this.isSimulatedOffline;
    this.lastChecked = new Date().toISOString();
    this.notify();
    return this.isSimulatedOffline;
  }

  public getState(): ConnectivityState {
    return {
      isOnline: this.isSimulatedOffline ? false : this.isOnline,
      isChecking: this.isChecking,
      lastChecked: this.lastChecked,
      apiServerReachable: !this.isSimulatedOffline && this.isOnline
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
    }
  }
}

export const connectivityService = new ConnectivityService();
