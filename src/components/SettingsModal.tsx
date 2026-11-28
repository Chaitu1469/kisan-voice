import React from 'react';
import {
  X,
  Settings,
  Shield,
  Mic,
  Volume2,
  HardDrive,
  Cpu,
  Info,
  CheckCircle2
} from 'lucide-react';
import { LanguageCode } from '../types';

interface SettingsModalProps {
  language: LanguageCode;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full max-h-[85vh] flex flex-col border border-emerald-900/15 overflow-hidden">
        {/* Header */}
        <div className="bg-[#f7faf5] border-b border-emerald-900/10 p-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
              <Settings className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-emerald-950 font-serif">
                Settings & Farmer Privacy
              </h2>
              <p className="text-xs text-stone-600">
                Audio permissions, local processing guarantees and system info
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs">
          {/* Privacy Guarantee Box */}
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
            <h3 className="font-bold text-emerald-950 flex items-center gap-1.5 text-sm">
              <Shield className="w-4 h-4 text-emerald-700" />
              Farmer Privacy Commitment
            </h3>
            <p className="text-stone-700 leading-relaxed">
              Kisan Voice is built with strict privacy standards for agricultural communities:
            </p>
            <ul className="space-y-1.5 text-stone-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>No Continuous Surveillance:</strong> Microphone access only activates when you explicitly tap Start Conversation.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Clean Session Termination:</strong> Ending a conversation immediately releases and shuts down all audio tracks.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Zero Audio Recording Storage:</strong> Raw voice audio is never stored on servers or sold to third parties.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Offline Processing:</strong> In offline mode, no data leaves your mobile device.</span>
              </li>
            </ul>
          </div>

          {/* Technical Diagnostics */}
          <div className="space-y-2">
            <h3 className="font-bold text-emerald-950 text-sm">System Diagnostics</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Web Audio VAD:</span>
                <span className="font-bold text-emerald-800">Supported (24-band AnalyserNode)</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Speech Synthesis:</span>
                <span className="font-bold text-emerald-800">Available (Barge-in Enabled)</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Offline Cache:</span>
                <span className="font-bold text-emerald-800">IndexedDB + ServiceWorker</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Knowledge Engine:</span>
                <span className="font-bold text-emerald-800">ICAR / ANGRAU / KVK Grounded</span>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 leading-relaxed">
            <strong>Agricultural Disclaimer:</strong> Kisan Voice provides advisories based on certified government research institutions. In case of severe pest outbreaks or chemical safety queries, always consult your local Agricultural Extension Officer or KVK scientist.
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#f7faf5] border-t border-emerald-900/10 p-3 px-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg font-bold text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
