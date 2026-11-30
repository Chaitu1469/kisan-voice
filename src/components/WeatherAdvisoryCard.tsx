import React, { useEffect, useState } from 'react';
import { CloudRain, Sun, Wind, Droplets, AlertCircle } from 'lucide-react';
import { LanguageCode, WeatherData } from '../types';
import { weatherService } from '../services/weather/weatherService';
import { getLocalizedDistrictName } from '../data/regions';
import { t, TranslationKey } from '../i18n/translations';

interface WeatherAdvisoryCardProps {
  state: string;
  district: string;
  language: LanguageCode;
  isOnline: boolean;
}

export const WeatherAdvisoryCard: React.FC<WeatherAdvisoryCardProps> = ({
  state,
  district,
  language,
  isOnline
}) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const localizedDistrict = getLocalizedDistrictName(state, district, language);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    weatherService.getDistrictWeather(state, district).then((data) => {
      if (isMounted) {
        setWeather(data);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [state, district, isOnline]);

  if (loading) {
    return (
      <div className="p-4 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/10 animate-pulse flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-[#E5EFE5]" />
        <div className="space-y-2 flex-1">
          <div className="w-28 h-3 bg-[#E5EFE5] rounded" />
          <div className="w-48 h-2.5 bg-white rounded" />
        </div>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
          <AlertCircle className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h4 className="text-xs sm:text-sm font-bold text-amber-950">
            {t(language, 'weather.unavailableTitle', { district: localizedDistrict })}
          </h4>
          <p className="text-xs text-amber-900/85">
            {t(language, 'weather.unavailableDesc')}
          </p>
        </div>
      </div>
    );
  }

  const advisory =
    language === 'te'
      ? weather.agriculturalAdvice.te
      : language === 'hi'
      ? weather.agriculturalAdvice.hi
      : weather.agriculturalAdvice.en;

  const conditionKey = `weather.condition.${weather.condition}` as TranslationKey;
  const conditionText = weather.condition ? t(language, conditionKey) : weather.condition;

  return (
    <div className="p-4 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-[#E5EFE5] border border-[#176B45]/20 flex items-center justify-center shrink-0">
            {weather.precipitation > 0 ? (
              <CloudRain className="w-5 h-5 text-[#176B45]" aria-hidden="true" />
            ) : (
              <Sun className="w-5 h-5 text-[#D9AD55]" aria-hidden="true" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xl font-extrabold text-[#102F24]">
                {weather.temperature}°C
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E5EFE5] text-[#176B45]">
                {conditionText === conditionKey ? weather.condition : conditionText}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#718078] font-medium mt-0.5">
              <span className="flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-[#176B45]" aria-hidden="true" /> {weather.humidity}%
              </span>
              <span aria-hidden="true">•</span>
              <span className="flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-[#718078]" aria-hidden="true" /> {weather.windSpeed} {t(language, 'weather.windUnit')}
              </span>
              <span aria-hidden="true">•</span>
              <span>{localizedDistrict}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 border-t sm:border-t-0 sm:border-l border-[#102F24]/10 pt-2.5 sm:pt-0 sm:pl-3 overflow-x-auto">
          {weather.forecast.map((fc, i) => (
            <div key={i} className="text-center px-2 py-1 rounded-xl bg-white border border-[#102F24]/10 text-xs shrink-0">
              <span className="text-[10px] text-[#718078] block">{fc.day}</span>
              <span className="font-bold text-[#102F24]">{fc.tempMax}°</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#102F24]/10 flex items-start gap-2 text-xs">
        <AlertCircle className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-[#202D27] leading-relaxed">
          <strong className="text-[#102F24]">{t(language, 'weather.fieldAdvisoryLabel')}</strong> {advisory}
        </p>
      </div>
    </div>
  );
};
