import React, { useEffect, useState } from 'react';
import { CloudRain, Sun, Wind, Droplets, AlertCircle } from 'lucide-react';
import { LanguageCode, WeatherData } from '../types';
import { weatherService } from '../services/weather/weatherService';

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
      <div className="p-4 rounded-2xl bg-white border border-[#123C2D]/10 animate-pulse flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-[#E8F1E8]" />
        <div className="space-y-2 flex-1">
          <div className="w-28 h-3 bg-[#E8F1E8] rounded" />
          <div className="w-48 h-2.5 bg-[#FAF9F4] rounded" />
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
            {language === 'te'
              ? `${district} లైవ్ వాతావరణం అందుబాటులో లేదు`
              : language === 'hi'
              ? `${district} का लाइव मौसम उपलब्ध नहीं है`
              : `Live weather unavailable for ${district}`}
          </h4>
          <p className="text-xs text-amber-900/85">
            {language === 'te'
              ? 'ఇంటర్నెట్ పునరుద్ధరించబడిన తర్వాత తాజా వాతావరణ సమాచారం కనిపిస్తుంది.'
              : language === 'hi'
              ? 'इंटरनेट जुड़ने पर लाइव मौसम डेटा स्वतः दिखाई देगा।'
              : 'Weather requires connectivity. Reconnect to load verified Open-Meteo forecasts.'}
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

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#123C2D]/12 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 rounded-2xl bg-[#E8F1E8] border border-[#176B45]/15 flex items-center justify-center shrink-0">
            {weather.precipitation > 0 ? (
              <CloudRain className="w-6 h-6 text-[#176B45]" aria-hidden="true" />
            ) : (
              <Sun className="w-6 h-6 text-[#E6B85C]" aria-hidden="true" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xl font-extrabold text-[#123C2D]">
                {weather.temperature}°C
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E8F1E8] text-[#176B45]">
                {weather.condition}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#6B776F] font-medium mt-0.5">
              <span className="flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-[#176B45]" aria-hidden="true" /> {weather.humidity}% Humidity
              </span>
              <span aria-hidden="true">•</span>
              <span className="flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-[#6B776F]" aria-hidden="true" /> {weather.windSpeed} km/h
              </span>
              <span aria-hidden="true">•</span>
              <span>{district}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t sm:border-t-0 sm:border-l border-[#123C2D]/10 pt-2.5 sm:pt-0 sm:pl-4 overflow-x-auto">
          {weather.forecast.map((fc, i) => (
            <div key={i} className="text-center px-2.5 py-1.5 rounded-xl bg-[#FAF9F4] border border-[#123C2D]/10 text-xs shrink-0">
              <span className="text-[11px] text-[#6B776F] block">{fc.day}</span>
              <span className="font-bold text-[#123C2D]">{fc.tempMax}°</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-[#123C2D]/10 flex items-start gap-2 text-xs sm:text-sm">
        <AlertCircle className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-[#25332D] leading-relaxed">
          <strong className="text-[#123C2D]">Weather Advisory:</strong> {advisory}
        </p>
      </div>
    </div>
  );
};
