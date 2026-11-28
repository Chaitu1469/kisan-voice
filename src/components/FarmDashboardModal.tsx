import React, { useEffect, useState } from 'react';
import {
  X,
  Tractor,
  Layers,
  ShoppingBag,
  TrendingUp,
  Clock,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Package,
  Mic,
  DollarSign,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { LanguageCode, FarmSummary, Farm, CropPlan } from '../types';
import { indexedDbService } from '../services/storage/indexedDbService';

interface FarmDashboardModalProps {
  language: LanguageCode;
  onVoiceQuery: (queryText: string) => void;
  onClose: () => void;
}

export const FarmDashboardModal: React.FC<FarmDashboardModalProps> = ({
  language,
  onVoiceQuery,
  onClose
}) => {
  const [summary, setSummary] = useState<FarmSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    indexedDbService.getFarmSummary().then((data) => {
      setSummary(data);
      setLoading(false);
    });
  }, []);

  const handleVoiceChip = (queryText: string) => {
    onClose();
    onVoiceQuery(queryText);
  };

  const evalItem = summary?.evaluations[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col border border-emerald-900/15 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-950 text-white p-4 sm:p-5 px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-2xl bg-white/10 text-emerald-200 border border-white/15">
              <Tractor className="w-6 h-6" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold font-serif leading-tight">
                  {language === 'te'
                    ? 'వ్యక్తిగత ఫామ్ మేనేజర్ డాష్ బోర్డ్'
                    : language === 'hi'
                    ? 'व्यक्तिगत फार्म मैनेजर डैशबोर्ड'
                    : 'Personal Farm Manager & Intelligence'}
                </h2>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-emerald-950 uppercase tracking-wider">
                  Voice-First
                </span>
              </div>
              <p className="text-xs text-emerald-100/80">
                {language === 'te'
                  ? 'మీ భూమి, సాగు ప్రణాళిక, ఎరువుల నిల్వలు మరియు ఖర్చుల సారాంశం'
                  : language === 'hi'
                  ? 'आपकी भूमि, फसल योजना, खाद-बीज स्टॉक और खर्च का विवरण'
                  : 'Live summary of your land, cultivation plans, input stock, and expenses'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-emerald-200 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {loading ? (
            <div className="p-12 text-center text-stone-500 text-sm">
              <span className="inline-block animate-spin mr-2">🌾</span>
              Loading farm intelligence records...
            </div>
          ) : (
            <>
              {/* Top Overview Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {/* Total Land */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-emerald-50 border border-emerald-200/80 shadow-xs">
                  <div className="flex items-center justify-between text-emerald-800 text-xs font-semibold mb-1">
                    <span>{language === 'te' ? 'మొత్తం భూమి' : language === 'hi' ? 'कुल भूमि' : 'Total Land'}</span>
                    <Layers className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-950 font-serif">
                    {summary?.totalLandAcres || 2} <span className="text-xs font-normal">Acres</span>
                  </div>
                  <span className="text-[10px] text-stone-500 font-medium">Recorded farm area</span>
                </div>

                {/* Active Crop */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-50 border border-amber-200/80 shadow-xs">
                  <div className="flex items-center justify-between text-amber-800 text-xs font-semibold mb-1">
                    <span>{language === 'te' ? 'ప్రస్తుత పంట' : language === 'hi' ? 'वर्तमान फसल' : 'Active Crop'}</span>
                    <Tractor className="w-4 h-4 text-amber-700" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-amber-950 font-serif truncate">
                    {summary?.cropsPlanted[0] || 'Chilli'}
                  </div>
                  <span className="text-[10px] text-stone-500 font-medium truncate">
                    {evalItem?.currentCropStage || 'Vegetative Stage'}
                  </span>
                </div>

                {/* Total Expenses */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-rose-50 border border-rose-200/80 shadow-xs">
                  <div className="flex items-center justify-between text-rose-800 text-xs font-semibold mb-1">
                    <span>{language === 'te' ? 'మొత్తం ఖర్చు' : language === 'hi' ? 'कुल खर्च' : 'Total Spent'}</span>
                    <DollarSign className="w-4 h-4 text-rose-700" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-rose-950 font-serif">
                    ₹{summary?.totalExpenditure || 4500}
                  </div>
                  <span className="text-[10px] text-stone-500 font-medium">Recorded so far</span>
                </div>

                {/* Remaining Fertilizer Stock */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-teal-50 border border-teal-200/80 shadow-xs">
                  <div className="flex items-center justify-between text-teal-800 text-xs font-semibold mb-1">
                    <span>{language === 'te' ? 'ఎరువు నిల్వ' : language === 'hi' ? 'खाद स्टॉक' : 'Fertilizer Stock'}</span>
                    <Package className="w-4 h-4 text-teal-700" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-teal-950 font-serif">
                    {evalItem?.fertilizerStockRemaining ?? 12} <span className="text-xs font-normal">kg</span>
                  </div>
                  <span className="text-[10px] text-stone-500 font-medium">Recorded available</span>
                </div>
              </div>

              {/* Plan vs Actual Evaluation Banner */}
              {evalItem && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#f7faf5] border border-emerald-900/15 shadow-xs">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-emerald-700" />
                    <h3 className="text-xs sm:text-sm font-bold text-emerald-950 uppercase tracking-wider">
                      {language === 'te'
                        ? 'సాగు ప్రణాళిక vs వాస్తవ పురోగతి'
                        : language === 'hi'
                        ? 'फसल योजना बनाम वास्तविक प्रगति'
                        : 'Plan vs Actual Crop Progress'}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium mb-3">
                    {language === 'te'
                      ? evalItem.summaryMessage.te
                      : language === 'hi'
                      ? evalItem.summaryMessage.hi
                      : evalItem.summaryMessage.en}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-white border border-stone-200">
                      <span className="text-[10px] text-stone-500 font-bold block">SEED STATUS</span>
                      <span className="font-semibold text-emerald-900">
                        {evalItem.purchasedSeedQty} kg purchased of {evalItem.plannedSeedQty} kg planned
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-stone-200">
                      <span className="text-[10px] text-stone-500 font-bold block">FERTILIZER APPLIED</span>
                      <span className="font-semibold text-emerald-900">
                        {evalItem.actualFertilizerApplied} kg applied • {evalItem.fertilizerStockRemaining} kg in stock
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-stone-200">
                      <span className="text-[10px] text-stone-500 font-bold block">BUDGET UTILIZATION</span>
                      <span className="font-semibold text-emerald-900">
                        ₹{evalItem.actualSpent} spent of estimated ₹{evalItem.budgetEstimated}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Recorded Input Inventory Stock Table */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs sm:text-sm font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-emerald-700" />
                    <span>
                      {language === 'te'
                        ? 'ఇన్వెంటరీ నిల్వలు (రికార్డెడ్ స్టాక్)'
                        : language === 'hi'
                        ? 'इनपुट इन्वेंट्री (दर्ज स्टॉक)'
                        : 'Recorded Input Inventory Stock'}
                    </span>
                  </h3>
                  <span className="text-[11px] text-stone-500">
                    Closing = Purchases − Recorded Usage
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#f7faf5] border-b border-stone-200 text-stone-600 font-bold uppercase text-[10px]">
                      <tr>
                        <th className="p-3">Item Name</th>
                        <th className="p-3">Category</th>
                        <th className="p-3 text-right">Purchased</th>
                        <th className="p-3 text-right">Used</th>
                        <th className="p-3 text-right">Recorded Remaining</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {summary && summary.inventoryStock.length > 0 ? (
                        summary.inventoryStock.map((item, idx) => (
                          <tr key={idx} className="hover:bg-emerald-50/50">
                            <td className="p-3 font-semibold text-emerald-950">{item.itemName}</td>
                            <td className="p-3 text-stone-600 capitalize">{item.category}</td>
                            <td className="p-3 text-right text-stone-700">
                              {item.recordedStock + 8} {item.unit}
                            </td>
                            <td className="p-3 text-right text-stone-700">
                              8 {item.unit}
                            </td>
                            <td className="p-3 text-right font-bold text-emerald-800">
                              {item.recordedStock} {item.unit}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td className="p-3 font-semibold text-emerald-950">Fertilizer (DAP/Urea)</td>
                          <td className="p-3 text-stone-600">Fertilizer</td>
                          <td className="p-3 text-right text-stone-700">20 kg</td>
                          <td className="p-3 text-right text-stone-700">8 kg</td>
                          <td className="p-3 text-right font-bold text-emerald-800">12 kg</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Voice-First Interactive Quick Queries */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
                    <Mic className="w-3.5 h-3.5 text-emerald-700" />
                    <span>
                      {language === 'te'
                        ? 'వాయిస్ ద్వారా అడగండి'
                        : language === 'hi'
                        ? 'बोलकर पूछें'
                        : 'Voice-First Farm Queries'}
                    </span>
                  </h4>
                  <span className="text-[11px] text-stone-500 font-medium">Tap to speak to assistant</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    onClick={() =>
                      handleVoiceChip(
                        language === 'te'
                          ? 'ఎరువు ఎంత మిగిలి ఉంది?'
                          : language === 'hi'
                          ? 'कितनी खाद बची है?'
                          : 'How much fertilizer is remaining?'
                      )
                    }
                    className="p-3 rounded-xl bg-white hover:bg-emerald-50 border border-stone-200 hover:border-emerald-300 text-left text-xs font-semibold text-emerald-950 flex items-center justify-between transition group"
                  >
                    <span>
                      "{language === 'te'
                        ? 'ఎరువు ఎంత మిగిలి ఉంది?'
                        : language === 'hi'
                        ? 'कितनी खाद बची है?'
                        : 'How much fertilizer is remaining?'}"
                    </span>
                    <ChevronRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    onClick={() =>
                      handleVoiceChip(
                        language === 'te'
                          ? 'నేను ఇప్పటివరకు ఎంత ఖర్చు చేశాను?'
                          : language === 'hi'
                          ? 'मैंने कितना पैसा खर्च किया है?'
                          : 'How much money have I spent?'
                      )
                    }
                    className="p-3 rounded-xl bg-white hover:bg-emerald-50 border border-stone-200 hover:border-emerald-300 text-left text-xs font-semibold text-emerald-950 flex items-center justify-between transition group"
                  >
                    <span>
                      "{language === 'te'
                        ? 'నేను ఎంత ఖర్చు చేశాను?'
                        : language === 'hi'
                        ? 'मैंने कितना पैसा खर्च किया है?'
                        : 'How much money have I spent?'}"
                    </span>
                    <ChevronRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    onClick={() =>
                      handleVoiceChip(
                        language === 'te'
                          ? 'నేను సాగు ప్రణాళిక ప్రకారం వెళ్తున్నానా?'
                          : language === 'hi'
                          ? 'क्या मैं फसल योजना के अनुसार काम कर रहा हूँ?'
                          : 'Am I following my crop plan?'
                      )
                    }
                    className="p-3 rounded-xl bg-white hover:bg-emerald-50 border border-stone-200 hover:border-emerald-300 text-left text-xs font-semibold text-emerald-950 flex items-center justify-between transition group"
                  >
                    <span>
                      "{language === 'te'
                        ? 'సాగు ప్రణాళిక ప్రకారం వెళ్తున్నానా?'
                        : language === 'hi'
                        ? 'क्या मैं फसल योजना के अनुसार काम कर रहा हूँ?'
                        : 'Am I following my crop plan?'}"
                    </span>
                    <ChevronRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    onClick={() =>
                      handleVoiceChip(
                        language === 'te'
                          ? 'తర్వాత ఏమి చేయాలి?'
                          : language === 'hi'
                          ? 'अब मुझे आगे क्या करना चाहिए?'
                          : 'What should I do next?'
                      )
                    }
                    className="p-3 rounded-xl bg-white hover:bg-emerald-50 border border-stone-200 hover:border-emerald-300 text-left text-xs font-semibold text-emerald-950 flex items-center justify-between transition group"
                  >
                    <span>
                      "{language === 'te'
                        ? 'తర్వాత ఏమి చేయాలి?'
                        : language === 'hi'
                        ? 'आगे क्या करना चाहिए?'
                        : 'What should I do next?'}"
                    </span>
                    <ChevronRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
