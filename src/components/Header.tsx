import React from 'react';
import {
  Wifi,
  WifiOff,
  Globe,
  MapPin,
  Settings,
  RefreshCw,
  AlertCircle,
  Bell,
  AlertTriangle,
  User,
  Home,
  Mic,
  Tractor,
  Package,
  MoreHorizontal
} from 'lucide-react';
import { ConnectivityState, LanguageCode, SyncStateSummary } from '../types';
import { getLanguageInfo } from '../data/languages';
import { getLocalizedDistrictName } from '../data/regions';
import { t, formatLocaleNumber } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';

export type NavDestination = 'home' | 'talk' | 'farm' | 'records' | 'more';

interface HeaderProps {
  connectivity: ConnectivityState;
  syncState: SyncStateSummary;
  currentLanguage: LanguageCode;
  selectedState: string;
  selectedDistrict: string;
  farmerName?: string | null;
  activeNav?: NavDestination;
  onSelectNav?: (dest: NavDestination) => void;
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
  selectedState,
  selectedDistrict,
  farmerName,
  activeNav = 'home',
  onSelectNav,
  onOpenLanguageModal,
  onOpenLocationModal,
  onOpenSettingsModal,
  onToggleSimulatedOffline,
  onTriggerSync,
  onGoHome
}) => {
  const langInfo = getLanguageInfo(currentLanguage);
  const displayDistrict = getLocalizedDistrictName(selectedState, selectedDistrict, currentLanguage);

  const navItems: { id: NavDestination; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t(currentLanguage, 'nav.home'), icon: <Home className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: 'talk', label: t(currentLanguage, 'nav.talk'), icon: <Mic className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: 'farm', label: t(currentLanguage, 'nav.farm'), icon: <Tractor className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: 'records', label: t(currentLanguage, 'nav.records'), icon: <Package className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: 'more', label: t(currentLanguage, 'nav.more'), icon: <MoreHorizontal className="w-3.5 h-3.5" aria-hidden="true" /> }
  ];

  const getConnectivityBadge = () => {
    if (connectivity.isChecking) {
      return {
        bg: 'bg-white/10 text-[#E5EFE5] border-white/20',
        icon: <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D9AD55]" aria-hidden="true" />,
        text: t(currentLanguage, 'conn.checking')
      };
    }

    switch (connectivity.status) {
      case 'online':
        return {
          bg: 'bg-[#53A66B]/20 text-[#E5EFE5] border-[#53A66B]/45',
          icon: <Wifi className="w-3.5 h-3.5 text-[#53A66B]" aria-hidden="true" />,
          text: t(currentLanguage, 'conn.online')
        };
      case 'server_unavailable':
        return {
          bg: 'bg-[#D9AD55]/20 text-[#F8F6EF] border-[#D9AD55]/45',
          icon: <Wifi className="w-3.5 h-3.5 text-[#D9AD55]" aria-hidden="true" />,
          text: t(currentLanguage, 'conn.server_unavailable')
        };
      case 'limited':
        return {
          bg: 'bg-[#D9AD55]/20 text-[#F8F6EF] border-[#D9AD55]/45',
          icon: <AlertCircle className="w-3.5 h-3.5 text-[#D9AD55]" aria-hidden="true" />,
          text: t(currentLanguage, 'conn.limited')
        };
      case 'offline':
      default:
        return {
          bg: 'bg-[#C64C4C]/25 text-white border-[#C64C4C]/55',
          icon: <WifiOff className="w-3.5 h-3.5 text-[#F8F6EF]" aria-hidden="true" />,
          text: t(currentLanguage, 'conn.offline')
        };
    }
  };

  const pendingOrConflictCount =
    (syncState.pendingCount || 0) + (syncState.conflictCount || 0) + (syncState.failedCount || 0);
  const badge = getConnectivityBadge();

  return (
    <header className="sticky top-0 z-30 bg-[#102F24] text-[#F8F6EF] border-b border-white/10 shadow-sm px-3 sm:px-5 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={onGoHome || (() => onSelectNav?.('home'))}
          className="flex items-center gap-2.5 min-w-0 text-left rounded-xl focus-visible:outline-2"
          aria-label={t(currentLanguage, 'brand.homeAria')}
        >
          <BrandLogo size="md" className="!border-[#D9AD55]/50" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-base font-extrabold tracking-tight text-white leading-none truncate">
                {t(currentLanguage, 'brand.name')}
              </span>
              <span className="hidden 2xl:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-[#D9AD55] border border-[#D9AD55]/30">
                {t(currentLanguage, 'brand.offlineFirst')}
              </span>
            </div>
            <p className="hidden xl:block text-[11px] text-[#E5EFE5]/75 font-medium truncate mt-0.5">
              {t(currentLanguage, 'brand.tagline')}
            </p>
          </div>
        </button>

        {/* Desktop Integrated Navigation */}
        {onSelectNav && (
          <nav
            className="hidden md:flex items-center gap-1 bg-[#143F30] p-1 rounded-2xl border border-white/10"
            aria-label={t(currentLanguage, 'nav.primaryAria')}
          >
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[38px] px-3 lg:px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 text-xs font-bold transition whitespace-nowrap ${
                    active
                      ? 'bg-[#D9AD55] text-[#102F24] shadow-xs'
                      : 'text-[#E5EFE5]/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Controls: Farmer Profile, Location, Sync Alerts, Language, Connectivity & Settings */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {farmerName && (
            <button
              type="button"
              onClick={() => onSelectNav?.('farm')}
              className="hidden xl:flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[#F8F6EF] text-xs font-semibold transition"
              title={t(currentLanguage, 'header.farmerProfileTitle', { name: farmerName })}
            >
              <User className="w-3.5 h-3.5 text-[#D9AD55]" aria-hidden="true" />
              <span className="max-w-[96px] truncate">{farmerName}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenLocationModal}
            className="hidden lg:flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-[#E5EFE5] text-xs font-semibold transition"
            title={t(currentLanguage, 'header.changeRegionTitle')}
            aria-label={t(currentLanguage, 'header.regionAria', { district: displayDistrict })}
          >
            <MapPin className="w-3.5 h-3.5 text-[#D9AD55]" aria-hidden="true" />
            <span className="truncate max-w-[84px]">{displayDistrict}</span>
          </button>

          <button
            type="button"
            onClick={onTriggerSync}
            className="hidden xl:flex relative min-h-[38px] min-w-[38px] items-center justify-center rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-[#E5EFE5] transition"
            title={
              syncState.globalStatus === 'conflict_requires_attention'
                ? t(currentLanguage, 'sync.conflictTooltip', { count: formatLocaleNumber(syncState.conflictCount, currentLanguage, 0) })
                : pendingOrConflictCount > 0
                ? t(currentLanguage, 'sync.pendingTooltip', { count: formatLocaleNumber(pendingOrConflictCount, currentLanguage, 0) })
                : t(currentLanguage, 'sync.allSyncedTooltip')
            }
            aria-label={t(currentLanguage, 'sync.notificationsAria')}
          >
            {syncState.isSyncing ? (
              <RefreshCw className="w-4 h-4 animate-spin text-[#D9AD55]" aria-hidden="true" />
            ) : syncState.globalStatus === 'conflict_requires_attention' ? (
              <AlertTriangle className="w-4 h-4 text-[#D9AD55]" aria-hidden="true" />
            ) : (
              <Bell className="w-4 h-4" aria-hidden="true" />
            )}
            {pendingOrConflictCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 min-w-[16px] px-1 rounded-full bg-[#D9AD55] text-[#102F24] text-[10px] font-black flex items-center justify-center">
                {formatLocaleNumber(pendingOrConflictCount, currentLanguage, 0)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenLanguageModal}
            className="flex items-center gap-1 min-h-[38px] px-2 sm:px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition"
            title={t(currentLanguage, 'header.selectLanguageTitle')}
            aria-label={t(currentLanguage, 'header.languageAria', { language: langInfo.nativeName })}
          >
            <Globe className="w-3.5 h-3.5 text-[#D9AD55] shrink-0" aria-hidden="true" />
            <span className="sm:hidden uppercase">{langInfo.code}</span>
            <span className="hidden sm:inline max-w-[100px] truncate">{langInfo.nativeName}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSimulatedOffline}
            className={`flex items-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] font-bold transition border ${badge.bg}`}
            title={t(currentLanguage, 'conn.statusTooltip', { status: badge.text })}
            aria-label={t(currentLanguage, 'conn.statusAria', { status: badge.text })}
          >
            {badge.icon}
            <span>{badge.text}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettingsModal}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-[#F8F6EF] transition"
            title={t(currentLanguage, 'header.settingsTitle')}
            aria-label={t(currentLanguage, 'header.settingsAria')}
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
