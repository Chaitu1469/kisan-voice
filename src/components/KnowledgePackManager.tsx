import React, { useState, useEffect } from 'react';
import {
  X,
  Database,
  Download,
  Trash2,
  CheckCircle,
  HardDrive,
  RefreshCw,
  FolderDown,
  Sparkles
} from 'lucide-react';
import { KnowledgePack, LanguageCode } from '../types';
import { indexedDbService } from '../services/storage/indexedDbService';

interface KnowledgePackManagerProps {
  language: LanguageCode;
  onClose: () => void;
}

export const KnowledgePackManager: React.FC<KnowledgePackManagerProps> = ({
  language,
  onClose
}) => {
  const [packs, setPacks] = useState<KnowledgePack[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionInProgress, setActionInProgress] = useState<string | null>(null);

  const loadPacks = async () => {
    setLoading(true);
    try {
      const data = await indexedDbService.getPacks();
      setPacks(data);
    } catch (err) {
      console.error('Failed to load packs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPacks();
  }, []);

  const handleDownload = async (packId: string) => {
    setActionInProgress(packId);
    try {
      await indexedDbService.downloadPack(packId);
      await loadPacks();
    } finally {
      setActionInProgress(null);
    }
  };

  const handleRemove = async (packId: string) => {
    setActionInProgress(packId);
    try {
      await indexedDbService.removePack(packId);
      await loadPacks();
    } finally {
      setActionInProgress(null);
    }
  };

  const downloadedCount = packs.filter((p) => p.downloaded).length;
  const totalStorageKb = Math.round(
    packs.filter((p) => p.downloaded).reduce((acc, p) => acc + p.sizeBytes, 0) / 1024
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Offline Agricultural Knowledge Packs"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[88vh] flex flex-col border border-[#102F24]/15 overflow-hidden">
        <div className="bg-[#102F24] text-white p-4 px-5 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-white/10 text-[#D9AD55] border border-white/15">
              <Database className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-white">
                Offline Agricultural Knowledge Packs
              </h2>
              <p className="text-xs text-[#E5EFE5]/80">
                Download verified regional ICAR advisories directly to IndexedDB
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#E5EFE5] hover:bg-white/10 transition"
            aria-label="Close Knowledge Packs"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-[#E5EFE5]/75 px-5 sm:px-6 py-2.5 border-b border-[#176B45]/15 flex items-center justify-between text-xs font-semibold text-[#102F24]">
          <span className="flex items-center gap-1.5">
            <HardDrive className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
            <span>Local Storage Used: <strong>{totalStorageKb} KB</strong></span>
          </span>
          <span className="bg-white px-2.5 py-0.5 rounded-full text-[11px] font-bold text-[#176B45] border border-[#176B45]/20">
            {downloadedCount} / {packs.length} Installed
          </span>
        </div>

        {/* Pack List */}
        <div className="p-6 overflow-y-auto space-y-3.5 flex-1">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center text-stone-400 gap-2">
              <RefreshCw className="w-6 h-6 animate-spin text-emerald-600" />
              <span className="text-xs">Inspecting offline database...</span>
            </div>
          ) : (
            packs.map((pack) => {
              const title =
                language === 'te'
                  ? pack.title.te
                  : language === 'hi'
                  ? pack.title.hi
                  : pack.title.en;

              const description =
                language === 'te'
                  ? pack.description.te
                  : language === 'hi'
                  ? pack.description.hi
                  : pack.description.en;

              const isActing = actionInProgress === pack.id;

              return (
                <div
                  key={pack.id}
                  className={`p-4 rounded-xl border transition-all ${
                    pack.downloaded
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-stone-200 bg-white hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-emerald-950 text-sm">{title}</h3>
                        {pack.downloaded && (
                          <span className="flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                            <CheckCircle className="w-3 h-3" /> Ready Offline
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">{description}</p>
                      
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-stone-500 pt-1">
                        <span>Crops: <strong className="text-stone-700">{pack.crops.join(', ')}</strong></span>
                        <span>•</span>
                        <span>Size: <strong className="text-stone-700">{Math.round(pack.sizeBytes / 1024)} KB</strong></span>
                        <span>•</span>
                        <span>v{pack.version}</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="shrink-0">
                      {pack.downloaded ? (
                        <button
                          onClick={() => handleRemove(pack.id)}
                          disabled={isActing}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition"
                          title="Remove from offline storage"
                        >
                          {isActing ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                          <span>Remove</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleDownload(pack.id)}
                          disabled={isActing}
                          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-sm transition"
                        >
                          {isActing ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Download className="w-3.5 h-3.5" />
                          )}
                          <span>Download</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#f7faf5] border-t border-emerald-900/10 p-3 px-6 flex items-center justify-between text-xs text-stone-500">
          <span>Downloaded packs remain available when completely disconnected.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-emerald-800 text-white font-bold text-xs hover:bg-emerald-900"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
