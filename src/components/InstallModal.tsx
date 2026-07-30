import React from 'react';
import { X, Smartphone, Share, MoreVertical, PlusSquare, Bookmark } from 'lucide-react';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstallModal: React.FC<InstallModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-5">
          <div className="inline-flex p-3 rounded-full bg-blue-50 text-[#002c6c] mb-2">
            <Smartphone className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Save to Home Screen</h3>
          <p className="text-xs text-slate-500 mt-1">
            Keep Reagan Nichols’ smart card accessible on your phone like a native app.
          </p>
        </div>

        <div className="space-y-4 text-xs sm:text-sm">
          {/* iOS Safari instructions */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
            <div className="font-bold text-slate-900 flex items-center gap-2 mb-2">
              <Share className="w-4 h-4 text-blue-600" />
              <span>iPhone / iPad (Safari)</span>
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-700">
              <li>Tap the <span className="font-semibold text-slate-900">Share</span> icon at the bottom of Safari.</li>
              <li>Scroll down and tap <span className="font-semibold text-slate-900">Add to Home Screen</span>.</li>
              <li>Tap <span className="font-semibold text-slate-900">Add</span> in the top right corner.</li>
            </ol>
          </div>

          {/* Android Chrome instructions */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
            <div className="font-bold text-slate-900 flex items-center gap-2 mb-2">
              <MoreVertical className="w-4 h-4 text-blue-600" />
              <span>Android (Chrome)</span>
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-700">
              <li>Tap the <span className="font-semibold text-slate-900">Three Dots (Menu)</span> in top right.</li>
              <li>Select <span className="font-semibold text-slate-900">Add to Home screen</span> or <span className="font-semibold text-slate-900">Install App</span>.</li>
              <li>Confirm by tapping <span className="font-semibold text-slate-900">Add</span>.</li>
            </ol>
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-5 w-full py-2.5 rounded-xl bg-[#002c6c] text-white font-semibold text-xs sm:text-sm hover:bg-[#001d4a] transition-colors cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
};
