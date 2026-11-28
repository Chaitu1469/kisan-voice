import React from 'react';
import {
  Wifi,
  WifiOff,
  Globe,
  MapPin,
  Database,
  Settings,
  RefreshCw,
  Sparkles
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
  onToggleSimulatedOffline
}) => {
  const langInfo = getLanguageInfo(currentLanguage);

  return (
    <header className="sticky top-0 z-30 bg-[#f7faf5]/95 backdrop-blur-md border-b border-emerald-900/10 px-4 py-2.5 transition-all">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2.5">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-900 flex items-center justify-center shadow-md shadow-emerald-900/20 text-white font-bold text-lg">
            🌾
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-lg font-black tracking-tight text-emerald-950 font-serif leading-none">
                Kisan Voice
              </h1>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                AI 2.0
              </span>
            </div>
            <p className="text-[11px] text-emerald-800/80 font-medium">
              {currentLanguage === 'te'
                ? 'మీ పంట. మీ భాష. మీ గొంతు.'
                : currentLanguage === 'hi'
                ? 'आपकी खेती. आपकी भाषा. आपकी आवाज.'
                : 'Your Farm. Your Language. Your Voice.'}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5">
          {/* Location Badge */}
          <button
            onClick={onOpenLocationModal}
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-900 text-xs font-medium transition"
            title="Change State & District"
          >
            <MapPin className="w-3.5 h-3.5 text-emerald-700" />
            <span className="truncate max-w-[100px]">{selectedDistrict}</span>
          </button>

          {/* Language Switcher Badge */}
          <button
            onClick={onOpenLanguageModal}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white shadow-sm border border-emerald-200 hover:border-emerald-400 text-emerald-900 text-xs font-semibold transition"
            title="Select Language"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600" />
            <span>{langInfo.nativeName}</span>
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
            className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold transition shadow-sm ${
              connectivity.isOnline
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                : 'bg-amber-100 text-amber-900 border border-amber-300 animate-pulse'
            }`}
            title="Tap to toggle simulated offline mode for demonstration"
          >
            {connectivity.isChecking ? (
              <RefreshCw className="w-3 h-3 animate-spin text-emerald-700" />
            ) : connectivity.isOnline ? (
              <Wifi className="w-3 h-3 text-emerald-700" />
            ) : (
              <WifiOff className="w-3 h-3 text-amber-700" />
            )}
            <span className="hidden md:inline">
              {connectivity.isOnline ? 'Online' : 'Offline Mode'}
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
