import React from 'react';
import {
  Wifi,
  WifiOff,
  Globe,
  MapPin,
  Settings,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  CloudUpload,
  AlertTriangle,
  User
} from 'lucide-react';
import { ConnectivityState, LanguageCode, SyncStateSummary } from '../types';
import { getLanguageInfo } from '../data/languages';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  connectivity: ConnectivityState;
  syncState: SyncStateSummary;
  currentLanguage: LanguageCode;
  selectedState: string;
  selectedDistrict: string;
  farmerName?: string | null;
  onOpenLanguageModal: () => void;
  onOpenLocationModal: () => void;
  onOpenSettingsModal: () => void;
  onToggleSimulatedOffline: () => void;
  onTriggerSync: () => void;
  onGoHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  connectivity,
  syncState,
  currentLanguage,
  selectedDistrict,
  farmerName,
  onOpenLanguageModal,
  onOpenLocationModal,
  onOpenSettingsModal,
  onToggleSimulatedOffline,
  onTriggerSync,
  onGoHome
}) => {
  const langInfo = getLanguageInfo(currentLanguage);

  const getConnectivityBadge = () => {
    if (connectivity.isChecking) {
      return {
        bg: 'bg-[#E8F1E8] text-[#123C2D] border-[#176B45]/25',
        icon: <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#176B45]" aria-hidden="true" />,
        text: 'Checking'
      };
    }

    switch (connectivity.status) {
      case 'online':
        return {
          bg: 'bg-[#E8F1E8] text-[#123C2D] border-[#38A169]/40',
          icon: <Wifi className="w-3.5 h-3.5 text-[#176B45]" aria-hidden="true" />,
          text: 'Online'
        };
      case 'server_unavailable':
        return {
          bg: 'bg-amber-50 text-amber-950 border-amber-300',
          icon: <Wifi className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />,
          text: 'Local Mode'
        };
      case 'limited':
        return {
          bg: 'bg-amber-50 text-amber-950 border-amber-300',
          icon: <AlertCircle className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />,
          text: 'Limited'
        };
      case 'offline':
      default:
        return {
          bg: 'bg-amber-100 text-amber-950 border-amber-300',
          icon: <WifiOff className="w-3.5 h-3.5 text-[#C74747]" aria-hidden="true" />,
          text: 'Offline'
        };
    }
  };

  const getSyncBadge = () => {
    switch (syncState.globalStatus) {
      case 'conflict_requires_attention':
        return {
          bg: 'bg-red-50 text-[#C74747] border-[#C74747]/30',
          icon: <AlertTriangle className="w-3.5 h-3.5 text-[#C74747]" aria-hidden="true" />,
          text: `Conflict (${syncState.conflictCount})`
        };
      case 'synchronizing':
        return {
          bg: 'bg-[#E8F1E8] text-[#123C2D] border-[#176B45]/25',
          icon: <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#176B45]" aria-hidden="true" />,
          text: 'Syncing'
        };
      case 'sync_failed':
      case 'saved_on_device':
      case 'pending_sync':
        return {
          bg: 'bg-amber-50 text-amber-950 border-amber-300',
          icon: <CloudUpload className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />,
          text: `Pending (${syncState.pendingCount || syncState.failedCount})`
        };
      case 'synchronized':
        return {
          bg: 'bg-[#E8F1E8] text-[#123C2D] border-[#38A169]/30',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#176B45]" aria-hidden="true" />,
          text: 'Synced'
        };
      default:
        return null;
    }
  };

  const badge = getConnectivityBadge();
  const syncBadge = getSyncBadge();

  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F4]/95 backdrop-blur-sm border-b border-[#123C2D]/10 px-3 sm:px-5 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 min-w-0 text-left rounded-xl focus-visible:outline-2"
          aria-label="Kisan Voice Home"
        >
          <BrandLogo size="md" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#123C2D] leading-none truncate">
                Kisan Voice
              </span>
              <span className="hidden xl:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F1E8] text-[#176B45] border border-[#176B45]/15">
                Offline-First
              </span>
            </div>
            <p className="hidden sm:block text-[11px] text-[#6B776F] font-medium truncate mt-0.5">
              {currentLanguage === 'te'
                ? 'మీ పొలం. మీ గొంతు. తెలివైన వ్యవసాయం.'
                : currentLanguage === 'hi'
                ? 'आपकी खेती. आपकी आवाज़. समझदार कृषि।'
                : 'Your Farm. Your Voice. Smarter Farming.'}
            </p>
          </div>
        </button>

        {/* Global Status & Quick Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {farmerName && (
            <div
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#E8F1E8] border border-[#176B45]/20 text-[#123C2D] text-xs font-semibold"
              title="Active Farmer Profile"
            >
              <User className="w-3.5 h-3.5 text-[#176B45]" aria-hidden="true" />
              <span className="max-w-[110px] truncate">{farmerName}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenLocationModal}
            className="hidden md:flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-white hover:bg-[#E8F1E8]/70 border border-[#123C2D]/15 text-[#25332D] text-xs font-semibold transition"
            title="Change State & District"
            aria-label={`Farming region: ${selectedDistrict}`}
          >
            <MapPin className="w-3.5 h-3.5 text-[#176B45]" aria-hidden="true" />
            <span className="truncate max-w-[90px]">{selectedDistrict}</span>
          </button>

          <button
            type="button"
            onClick={onOpenLanguageModal}
            className="flex items-center gap-1 min-h-[40px] px-2 sm:px-3 py-1.5 rounded-xl bg-white hover:bg-[#E8F1E8]/70 border border-[#123C2D]/15 text-[#123C2D] text-xs font-semibold transition"
            title="Select Language"
            aria-label={`Current language: ${langInfo.nativeName}. Change language`}
          >
            <Globe className="w-3.5 h-3.5 text-[#176B45] shrink-0" aria-hidden="true" />
            <span className="sm:hidden uppercase">{langInfo.code}</span>
            <span className="hidden sm:inline">{langInfo.nativeName}</span>
          </button>

          {syncBadge && (
            <button
              type="button"
              onClick={onTriggerSync}
              className={`hidden sm:flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${syncBadge.bg}`}
              title={
                syncState.lastSyncTimestamp
                  ? `Last synced: ${new Date(syncState.lastSyncTimestamp).toLocaleTimeString()}. Click to sync now.`
                  : 'Click to synchronize pending local changes'
              }
              aria-label={`Sync status: ${syncBadge.text}`}
            >
              {syncBadge.icon}
              <span>{syncBadge.text}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleSimulatedOffline}
            className={`flex items-center gap-1.5 min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] font-bold transition border ${badge.bg}`}
            title={`Status: ${connectivity.statusLabel}. Tap to toggle offline simulation.`}
            aria-label={`Connectivity status: ${connectivity.statusLabel}`}
          >
            {badge.icon}
            <span>{badge.text}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettingsModal}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-white hover:bg-[#E8F1E8] border border-[#123C2D]/15 text-[#123C2D] transition"
            title="Settings & Voice Readiness"
            aria-label="Open Settings & Voice Readiness"
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
