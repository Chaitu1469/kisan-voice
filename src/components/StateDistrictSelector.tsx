import React, { useState } from 'react';
import { X, MapPin, Check, Search } from 'lucide-react';
import { INDIAN_STATES, StateInfo } from '../data/regions';
import { LanguageCode } from '../types';
import { t, translateCropName } from '../i18n/translations';

interface StateDistrictSelectorProps {
  currentLanguage: LanguageCode;
  selectedState: string;
  selectedDistrict: string;
  onSelect: (stateName: string, districtName: string) => void;
  onClose: () => void;
}

export const StateDistrictSelector: React.FC<StateDistrictSelectorProps> = ({
  currentLanguage,
  selectedState,
  selectedDistrict,
  onSelect,
  onClose
}) => {
  const [activeState, setActiveState] = useState<StateInfo>(
    INDIAN_STATES.find((s) => s.name === selectedState) || INDIAN_STATES[0]
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDistricts = activeState.districts.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.nameTe.includes(searchQuery) ||
      d.nameHi.includes(searchQuery)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={t(currentLanguage, 'regionModal.title')}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[88vh] flex flex-col border border-[#102F24]/15 overflow-hidden">
        <div className="bg-[#102F24] text-white p-4 px-5 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-white/10 text-[#D9AD55] border border-white/15">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-white">
                {t(currentLanguage, 'regionModal.title')}
              </h2>
              <p className="text-xs text-[#E5EFE5]/80">
                {t(currentLanguage, 'regionModal.subtitle')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#E5EFE5] hover:bg-white/10 transition"
            aria-label={t(currentLanguage, 'regionModal.closeAria')}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-[#E5EFE5]/60 p-3 px-5 sm:px-6 border-b border-[#102F24]/10 overflow-x-auto flex gap-2 no-scrollbar">
          {INDIAN_STATES.map((state) => {
            const isSelected = state.name === activeState.name;
            const stateLabel =
              currentLanguage === 'te'
                ? state.nameTe
                : currentLanguage === 'hi'
                ? state.nameHi
                : state.name;

            return (
              <button
                type="button"
                key={state.code}
                onClick={() => {
                  setActiveState(state);
                  setSearchQuery('');
                }}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  isSelected
                    ? 'bg-[#102F24] text-white'
                    : 'bg-white text-[#102F24] border border-[#102F24]/15 hover:bg-[#E5EFE5]'
                }`}
              >
                {stateLabel}
              </button>
            );
          })}
        </div>

        <div className="p-4 px-5 sm:px-6 border-b border-[#102F24]/10">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-[#718078]" aria-hidden="true" />
            <input
              type="text"
              placeholder={t(currentLanguage, 'regionModal.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[42px] pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-[#F8F6EF] border border-[#102F24]/15 focus:bg-white focus:border-[#176B45] outline-none transition"
            />
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {filteredDistricts.length > 0 ? (
            filteredDistricts.map((district) => {
              const isChosen =
                activeState.name === selectedState && district.name === selectedDistrict;

              const districtLabel =
                currentLanguage === 'te'
                  ? district.nameTe
                  : currentLanguage === 'hi'
                  ? district.nameHi
                  : district.name;

              const localizedCrops = district.majorCrops
                .map((c) => translateCropName(c, currentLanguage))
                .join(', ');

              return (
                <button
                  type="button"
                  key={district.name}
                  onClick={() => {
                    onSelect(activeState.name, district.name);
                    onClose();
                  }}
                  className={`min-h-[56px] p-3 rounded-xl border text-left transition flex items-center justify-between ${
                    isChosen
                      ? 'border-[#176B45] bg-[#E5EFE5]/80 text-[#102F24] font-bold'
                      : 'border-[#102F24]/12 hover:border-[#176B45]/40 hover:bg-[#F8F6EF] text-[#202D27]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold">{districtLabel}</div>
                    <div className="text-[11px] text-[#718078] truncate max-w-[180px]">
                      {t(currentLanguage, 'regionModal.cropsPrefix')} {localizedCrops}
                    </div>
                  </div>
                  {isChosen && <Check className="w-4 h-4 text-[#176B45] shrink-0" aria-hidden="true" />}
                </button>
              );
            })
          ) : (
            <div className="col-span-full py-6 text-center text-xs text-[#718078]">
              {t(currentLanguage, 'regionModal.noResults')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
