import React, { useEffect, useState } from 'react';
import {
  X,
  Tractor,
  Layers,
  TrendingUp,
  Package,
  Mic,
  DollarSign,
  ChevronRight,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  CloudUpload
} from 'lucide-react';
import { LanguageCode, FarmSummary, SyncStateSummary } from '../types';
import { indexedDbService } from '../services/storage/indexedDbService';
import { syncManager } from '../services/sync/syncManager';
import {
  t,
  formatLocaleTime,
  translateActivityType,
  translateCategory,
  translateCropName,
  TranslationKey
} from '../i18n/translations';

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
  const [syncState, setSyncState] = useState<SyncStateSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'crops' | 'inventory' | 'expenses' | 'diary'>('overview');

  const loadData = async () => {
    const data = await indexedDbService.getFarmSummary();
    const s = await syncManager.getSummary();
    setSummary(data);
    setSyncState(s);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    const unsubDb = indexedDbService.subscribe(() => loadData());
    const unsubSync = syncManager.subscribe((s) => setSyncState(s));
    return () => {
      unsubDb();
      unsubSync();
    };
  }, []);

  const handleVoiceChip = (queryText: string) => {
    onClose();
    onVoiceQuery(queryText);
  };

  const evalItem = summary?.evaluations[0];
  const fertRemaining =
    summary?.inventoryStock
      .filter((i) => i.category === 'fertilizer')
      .reduce((acc, i) => acc + i.recordedStock, 0) ?? 0;

  const localizedCrops = summary
    ? summary.cropsPlanted.map((c) => translateCropName(c, language)).join(', ')
    : '';

  const syncStatusLabel = syncState
    ? t(language, `sync.state.${syncState.globalStatus}` as TranslationKey)
    : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={t(language, 'farmModal.title')}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col border border-[#102F24]/15 overflow-hidden">
        <div className="bg-[#102F24] text-white p-4 sm:p-5 px-5 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-white/10 text-[#D9AD55] border border-white/15">
              <Tractor className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-extrabold leading-tight">
                  {t(language, 'farmModal.title')}
                </h2>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#D9AD55] text-[#102F24] uppercase tracking-wider">
                  {t(language, 'farmModal.badge')}
                </span>
              </div>
              <p className="text-xs text-[#E5EFE5]/85">
                {t(language, 'farmModal.subtitle')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#E5EFE5] hover:text-white hover:bg-white/10 transition"
            aria-label={t(language, 'farmModal.closeAria')}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-[#F8F6EF] border-b border-[#102F24]/10 px-4 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto text-xs">
          {[
            { id: 'overview', label: t(language, 'farmModal.tabOverview') },
            { id: 'crops', label: t(language, 'farmModal.tabCrops') },
            { id: 'inventory', label: t(language, 'farmModal.tabInventory') },
            { id: 'expenses', label: t(language, 'farmModal.tabExpenses') },
            { id: 'diary', label: t(language, 'farmModal.tabDiary') }
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#102F24] text-white'
                  : 'text-[#202D27] hover:bg-[#E5EFE5]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {loading || !summary ? (
            <div className="p-12 text-center text-[#718078] text-sm flex items-center justify-center gap-2">
              <RefreshCw className="w-4 h-4 animate-spin text-[#176B45]" aria-hidden="true" />
              <span>{t(language, 'farmModal.loading')}</span>
            </div>
          ) : activeTab === 'crops' ? (
            <div className="space-y-4">
              <h3 className="text-xs sm:text-sm font-bold text-[#102F24] uppercase tracking-wider">
                {t(language, 'farmModal.activePlansTitle')}
              </h3>
              {summary.evaluations.length > 0 ? (
                summary.evaluations.map((ev, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#E5EFE5]/50 border border-[#176B45]/20 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#102F24] text-sm">
                        {translateCropName(ev.crop, language)} ({ev.currentCropStage})
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E5EFE5] text-[#176B45] font-bold">
                        {t(language, 'farmModal.actualSpentLabel', { amount: ev.actualSpent })}
                      </span>
                    </div>
                    <p className="text-[#202D27]">
                      {language === 'te' ? ev.summaryMessage.te : language === 'hi' ? ev.summaryMessage.hi : ev.summaryMessage.en}
                    </p>
                    <p className="text-[#718078]">
                      {t(language, 'farmModal.seedProgress', {
                        purchased: ev.purchasedSeedQty,
                        planned: ev.plannedSeedQty,
                        budget: ev.budgetEstimated
                      })}
                    </p>
                  </div>
                ))
              ) : (
                <div className="p-6 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/12 text-xs text-[#718078]">
                  {t(language, 'farmModal.noCropsEmpty')}
                </div>
              )}
            </div>
          ) : activeTab === 'expenses' ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-red-50/70 border border-[#C64C4C]/25 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[#C64C4C] font-bold uppercase block">
                    {t(language, 'farmModal.totalExpUpper')}
                  </span>
                  <span className="text-2xl font-black text-[#102F24]">₹{summary.totalExpenditure}</span>
                </div>
                <div className="text-right">
                  <span className="text-[#718078] block">
                    {t(language, 'farmModal.salesRevInline', { amount: summary.totalRevenue })}
                  </span>
                  <span className="font-bold text-[#176B45]">
                    {t(language, 'records.netPrefix')} {summary.profitLoss >= 0 ? '+' : '-'}₹{Math.abs(summary.profitLoss)}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#718078]">
                {t(language, 'farmModal.expenseVoiceHint')}
              </p>
            </div>
          ) : activeTab === 'diary' ? (
            <div className="space-y-3">
              <h3 className="text-xs sm:text-sm font-bold text-[#102F24] uppercase tracking-wider">
                {t(language, 'farmModal.diaryHeading')}
              </h3>
              {summary.recentActivities.length > 0 ? (
                summary.recentActivities.map((act) => (
                  <div key={act.id} className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12 text-xs flex items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-[#102F24] capitalize">
                        {translateActivityType(act.activityType, language)}
                      </span>
                      <span className="text-[#718078]"> — {translateCropName(act.crop, language)} ({act.date})</span>
                      {act.notes && <p className="text-[11px] text-[#718078] mt-0.5">{act.notes}</p>}
                    </div>
                    {act.cost ? <span className="font-bold text-[#C64C4C] shrink-0">₹{act.cost}</span> : null}
                  </div>
                ))
              ) : (
                <div className="p-6 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/12 text-xs text-[#718078]">
                  {t(language, 'farmModal.diaryEmpty')}
                </div>
              )}
            </div>
          ) : activeTab === 'inventory' ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-1">
                <h3 className="text-xs sm:text-sm font-bold text-[#102F24] uppercase tracking-wider flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                  <span>{t(language, 'farmModal.fullLedgerTitle')}</span>
                </h3>
                <span className="text-[11px] text-[#718078]">
                  {t(language, 'farmModal.ledgerFormula')}
                </span>
              </div>
              {summary.inventoryStock.length > 0 ? (
                <div className="space-y-2">
                  {summary.inventoryStock.map((item, idx) => (
                    <div key={item.id || idx} className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12 text-xs flex items-center justify-between">
                      <div>
                        <span className="font-bold text-[#102F24]">{item.itemName}</span>
                        <span className="text-[11px] text-[#718078] block">
                          {t(language, 'farmModal.ledgerRowStats', {
                            category: translateCategory(item.category, language),
                            purchased: item.purchasedQuantity,
                            returned: item.returnedQuantity,
                            used: item.usedQuantity,
                            losses: item.lossesQuantity
                          })}
                        </span>
                      </div>
                      <span className="font-black text-[#176B45] text-sm">{item.recordedStock} {item.unit}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/12 text-xs text-[#718078]">
                  {t(language, 'farmModal.inventoryEmpty')}
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Synchronization Banner */}
              {syncState && (
                <div className="p-3 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/12 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    {syncState.globalStatus === 'synchronized' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                    ) : syncState.conflictCount > 0 ? (
                      <AlertTriangle className="w-4 h-4 text-[#C64C4C]" aria-hidden="true" />
                    ) : (
                      <CloudUpload className="w-4 h-4 text-amber-700" aria-hidden="true" />
                    )}
                    <span className="font-bold text-[#102F24]">
                      {t(language, 'farmModal.syncStatusPrefix')} {syncStatusLabel}
                    </span>
                    <span className="text-[#718078]">
                      • {t(language, 'farmModal.pendingInline')} <strong>{syncState.pendingCount}</strong>
                      {syncState.lastSyncTimestamp && (
                        <> • {t(language, 'farmModal.lastSyncedInline')} {formatLocaleTime(syncState.lastSyncTimestamp, language)}</>
                      )}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => syncManager.syncNow(true)}
                    disabled={syncState.isSyncing}
                    className="min-h-[36px] px-3 py-1 rounded-xl bg-[#176B45] hover:bg-[#102F24] text-white font-bold text-[11px] flex items-center gap-1 disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3 h-3 ${syncState.isSyncing ? 'animate-spin' : ''}`} aria-hidden="true" />
                    <span>{t(language, 'farmModal.syncNowBtn')}</span>
                  </button>
                </div>
              )}

              {/* Top Overview Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#E5EFE5] border border-[#176B45]/20 shadow-xs">
                  <div className="flex items-center justify-between text-[#176B45] text-xs font-semibold mb-1">
                    <span>{t(language, 'farmModal.kpiLand')}</span>
                    <Layers className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="text-xl font-black text-[#102F24]">
                    {summary.totalLandAcres} <span className="text-xs font-normal">{t(language, 'farmModal.kpiAcres')}</span>
                  </div>
                  <span className="text-[10px] text-[#718078] font-medium">
                    {t(language, 'farm.fieldsAndFarms', {
                      fields: summary.activeFieldsCount,
                      farms: summary.activeFarmsCount
                    })}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#D9AD55]/15 border border-[#D9AD55]/40 shadow-xs">
                  <div className="flex items-center justify-between text-[#102F24] text-xs font-semibold mb-1">
                    <span>{t(language, 'farmModal.kpiCrops')}</span>
                    <Tractor className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                  </div>
                  <div className="text-lg font-black text-[#102F24] truncate">
                    {summary.cropsPlanted.length > 0 ? localizedCrops : t(language, 'farmModal.kpiNoneYet')}
                  </div>
                  <span className="text-[10px] text-[#718078] font-medium truncate">
                    {evalItem?.currentCropStage || t(language, 'farmModal.kpiRegisterViaVoice')}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-red-50/75 border border-[#C64C4C]/25 shadow-xs">
                  <div className="flex items-center justify-between text-[#C64C4C] text-xs font-semibold mb-1">
                    <span>{t(language, 'farmModal.kpiExpenses')}</span>
                    <DollarSign className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="text-xl font-black text-[#102F24]">
                    ₹{summary.totalExpenditure}
                  </div>
                  <span className="text-[10px] text-[#718078] font-medium">{t(language, 'farmModal.kpiActualRecorded')}</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/15 shadow-xs">
                  <div className="flex items-center justify-between text-[#102F24] text-xs font-semibold mb-1">
                    <span>{t(language, 'farmModal.kpiRevNet')}</span>
                    <TrendingUp className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                  </div>
                  <div className="text-lg font-black text-[#102F24]">
                    ₹{summary.totalRevenue}
                  </div>
                  <span className={`text-[10px] font-bold ${summary.profitLoss >= 0 ? 'text-[#176B45]' : 'text-[#C64C4C]'}`}>
                    {t(language, 'records.netPrefix')} {summary.profitLoss >= 0 ? '+' : '-'}₹{Math.abs(summary.profitLoss)}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#E5EFE5]/60 border border-[#176B45]/20 shadow-xs">
                  <div className="flex items-center justify-between text-[#176B45] text-xs font-semibold mb-1">
                    <span>{t(language, 'farmModal.kpiFertStock')}</span>
                    <Package className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="text-xl font-black text-[#102F24]">
                    {t(language, 'bento.inventoryKg', { amount: fertRemaining })}
                  </div>
                  <span className="text-[10px] text-[#718078] font-medium">
                    {summary.lowStockItems.length > 0
                      ? `${t(language, 'farmModal.kpiLowPrefix')} ${summary.lowStockItems[0]}`
                      : t(language, 'farmModal.kpiVerifiedLedger')}
                  </span>
                </div>
              </div>

              {/* Plan vs Actual Evaluation Banner */}
              {evalItem && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/15 shadow-xs">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                    <h3 className="text-xs sm:text-sm font-bold text-[#102F24] uppercase tracking-wider">
                      {t(language, 'farmModal.planVsActualTitle')}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#202D27] leading-relaxed font-medium mb-3">
                    {language === 'te'
                      ? evalItem.summaryMessage.te
                      : language === 'hi'
                      ? evalItem.summaryMessage.hi
                      : evalItem.summaryMessage.en}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/12">
                      <span className="text-[10px] text-[#718078] font-bold block">{t(language, 'farmModal.seedStatusCard')}</span>
                      <span className="font-semibold text-[#102F24]">
                        {t(language, 'farmModal.seedStatusText', {
                          purchased: evalItem.purchasedSeedQty,
                          planned: evalItem.plannedSeedQty
                        })}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/12">
                      <span className="text-[10px] text-[#718078] font-bold block">{t(language, 'farmModal.fertAppliedCard')}</span>
                      <span className="font-semibold text-[#102F24]">
                        {t(language, 'farmModal.fertAppliedText', {
                          applied: evalItem.actualFertilizerApplied,
                          remaining: evalItem.fertilizerStockRemaining
                        })}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/12">
                      <span className="text-[10px] text-[#718078] font-bold block">{t(language, 'farmModal.budgetCard')}</span>
                      <span className="font-semibold text-[#102F24]">
                        {t(language, 'farmModal.budgetText', {
                          spent: evalItem.actualSpent,
                          est: evalItem.budgetEstimated
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Recorded Input Inventory Stock Table */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-1">
                  <h3 className="text-xs sm:text-sm font-bold text-[#102F24] uppercase tracking-wider flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                    <span>{t(language, 'records.inventoryLedgerTitle')}</span>
                  </h3>
                  <span className="text-[11px] text-[#718078]">
                    {t(language, 'farmModal.ledgerFormula')}
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-[#102F24]/12 bg-white">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#F8F6EF] border-b border-[#102F24]/12 text-[#718078] font-bold uppercase text-[10px]">
                      <tr>
                        <th className="p-3">{t(language, 'farmModal.colItemName')}</th>
                        <th className="p-3">{t(language, 'records.colCategory')}</th>
                        <th className="p-3 text-right">{t(language, 'farmModal.colOpenPurch')}</th>
                        <th className="p-3 text-right">{t(language, 'farmModal.colUsedLosses')}</th>
                        <th className="p-3 text-right">{t(language, 'farmModal.colClosingStock')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#102F24]/10">
                      {summary.inventoryStock.length > 0 ? (
                        summary.inventoryStock.map((item, idx) => (
                          <tr key={item.id || idx} className="hover:bg-[#E5EFE5]/40">
                            <td className="p-3 font-semibold text-[#102F24]">
                              {item.itemName}
                              {item.isLowStock && (
                                <span className="ml-2 px-1.5 py-0.5 text-[9px] font-bold bg-amber-100 text-amber-800 rounded">
                                  {t(language, 'farmModal.lowBadge')}
                                </span>
                              )}
                            </td>
                            <td className="p-3 text-[#718078] capitalize">
                              {translateCategory(item.category, language)}
                            </td>
                            <td className="p-3 text-right text-[#202D27]">
                              {+(item.openingStock + item.purchasedQuantity + item.returnedQuantity + item.transfersInQuantity).toFixed(2)} {item.unit}
                            </td>
                            <td className="p-3 text-right text-[#202D27]">
                              {+(item.usedQuantity + item.lossesQuantity + item.transfersOutQuantity).toFixed(2)} {item.unit}
                            </td>
                            <td className="p-3 text-right font-bold text-[#176B45]">
                              {item.recordedStock} {item.unit}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-6 text-center text-[#718078]">
                            {t(language, 'farmModal.inventoryEmpty')}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Voice-First Interactive Quick Queries */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-[#102F24] uppercase tracking-wider flex items-center gap-1.5">
                    <Mic className="w-3.5 h-3.5 text-[#176B45]" aria-hidden="true" />
                    <span>{t(language, 'farmModal.voiceQueriesTitle')}</span>
                  </h4>
                  <span className="text-[11px] text-[#718078] font-medium">{t(language, 'farmModal.tapToSpeak')}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleVoiceChip(t(language, 'farmModal.queryFert'))}
                    className="p-3 rounded-xl bg-white hover:bg-[#E5EFE5] border border-[#102F24]/15 hover:border-[#176B45]/40 text-left text-xs font-semibold text-[#102F24] flex items-center justify-between transition group"
                  >
                    <span>“{t(language, 'farmModal.queryFert')}”</span>
                    <ChevronRight className="w-4 h-4 text-[#176B45] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleVoiceChip(t(language, 'farmModal.queryPnl'))}
                    className="p-3 rounded-xl bg-white hover:bg-[#E5EFE5] border border-[#102F24]/15 hover:border-[#176B45]/40 text-left text-xs font-semibold text-[#102F24] flex items-center justify-between transition group"
                  >
                    <span>“{t(language, 'farmModal.queryPnl')}”</span>
                    <ChevronRight className="w-4 h-4 text-[#176B45] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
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
