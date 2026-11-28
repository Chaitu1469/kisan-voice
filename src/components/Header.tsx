import React from 'react';
import {
  Wifi,
  WifiOff,
  Globe,
  MapPin,
  Database,
  Settings,
  RefreshCw,
  AlertCircle,
  Tractor
} from 'lucide-react';
import { ConnectivityState, LanguageCode } from '../types';
import { getLanguageInfo } from '../data/languages';

interface HeaderProps {
  connectivity: ConnectivityState;
  currentLanguage: LanguageCode;
  selectedState: string;
  selectedDistrict: string;
  onOpenLanguageModal: () => void;
  onOpenLocationModal: () => void;
  onOpenPacksModal: () => void;
  onOpenSettingsModal: () => void;
  onOpenFarmDashboardModal: () => void;
  onToggleSimulatedOffline: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  connectivity,
  currentLanguage,
  selectedState,
  selectedDistrict,
  onOpenLanguageModal,
  onOpenLocationModal,
  onOpenPacksModal,
  onOpenSettingsModal,
  onOpenFarmDashboardModal,
  onToggleSimulatedOffline
}) => {
  const langInfo = getLanguageInfo(currentLanguage);

  // Determine badge styling based on connectivity status
  const getConnectivityBadge = () => {
    if (connectivity.isChecking) {
      return {
        bg: 'bg-blue-100 text-blue-900 border-blue-300',
        icon: <RefreshCw className="w-3 h-3 animate-spin text-blue-700" />,
        text: 'Checking...'
      };
    }

    switch (connectivity.status) {
      case 'online':
        return {
          bg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
          icon: <Wifi className="w-3 h-3 text-emerald-700" />,
          text: 'Online'
        };
      case 'server_unavailable':
        return {
          bg: 'bg-teal-100 text-teal-900 border-teal-300',
          icon: <Wifi className="w-3 h-3 text-teal-700" />,
          text: 'Online (App)'
        };
      case 'limited':
        return {
          bg: 'bg-amber-100 text-amber-900 border-amber-300',
          icon: <AlertCircle className="w-3 h-3 text-amber-700" />,
          text: 'Limited'
        };
      case 'offline':
      default:
        return {
          bg: 'bg-amber-100 text-amber-900 border-amber-300 animate-pulse',
          icon: <WifiOff className="w-3 h-3 text-amber-700" />,
          text: 'Offline'
        };
    }
  };

  const badge = getConnectivityBadge();

  return (
    <header className="sticky top-0 z-30 bg-[#f7faf5]/95 backdrop-blur-md border-b border-emerald-900/10 px-3 sm:px-4 py-2 transition-all">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink">
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-900 flex items-center justify-center shadow-md shadow-emerald-900/20 text-white font-bold text-base sm:text-lg shrink-0">
            🌾
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="text-base sm:text-lg font-black tracking-tight text-emerald-950 font-serif leading-none truncate">
                Kisan Voice
              </h1>
              <span className="hidden xs:inline-block text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                AI 2.0
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-emerald-800/80 font-medium truncate">
              {currentLanguage === 'te'
                ? 'మీ పంట. మీ భాష. మీ గొంతు.'
                : currentLanguage === 'hi'
                ? 'आपकी खेती. आपकी भाषा. आपकी आवाज.'
                : 'Your Farm. Your Language. Your Voice.'}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {/* Location Badge */}
          <button
            onClick={onOpenLocationModal}
            className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-900 text-xs font-medium transition"
            title="Change State & District"
          >
            <MapPin className="w-3.5 h-3.5 text-emerald-700" />
            <span className="truncate max-w-[90px]">{selectedDistrict}</span>
          </button>

          {/* Language Switcher Badge */}
          <button
            onClick={onOpenLanguageModal}
            className="flex items-center gap-1 px-2 py-1.5 sm:px-2.5 rounded-lg bg-white shadow-xs border border-emerald-200 hover:border-emerald-400 text-emerald-900 text-xs font-semibold transition"
            title="Select Language"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="text-xs">{langInfo.nativeName}</span>
          </button>

          {/* Offline Packs Button */}
          <button
            onClick={onOpenPacksModal}
            className="p-1.5 rounded-lg text-emerald-800 hover:bg-emerald-100/60 border border-transparent hover:border-emerald-200 transition"
            title="Manage Downloaded Offline Knowledge Packs"
          >
            <Database className="w-4 h-4" />
          </button>

          {/* Connectivity Status & Simulated Toggle */}
          <button
            onClick={onToggleSimulatedOffline}
            className={`flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold transition shadow-xs border ${badge.bg}`}
            title={`Status: ${connectivity.statusLabel}. Tap to toggle simulated offline mode for demonstration.`}
          >
            {badge.icon}
            <span>{badge.text}</span>
          </button>

          {/* Farm Dashboard Button */}
          <button
            onClick={onOpenFarmDashboardModal}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition shadow-xs"
            title="Open Farm Manager Dashboard"
          >
            <Tractor className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="hidden sm:inline">
              {currentLanguage === 'te'
                ? 'ఫామ్ మేనేజర్'
                : currentLanguage === 'hi'
                ? 'फार्म मैनेजर'
                : 'Farm Manager'}
            </span>
          </button>

          {/* Settings */}
          <button
            onClick={onOpenSettingsModal}
            className="p-1.5 rounded-lg text-emerald-800 hover:bg-emerald-100/60 transition"
            title="Settings & Privacy"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
