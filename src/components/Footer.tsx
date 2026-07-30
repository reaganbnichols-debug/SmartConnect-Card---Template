import React from 'react';
import { UserPlus, Share2, Smartphone } from 'lucide-react';
import { downloadVCard } from '../utils/vcard';
import { REAGAN_CONTACT } from '../data/contactData';
import { RexusLogo } from './RexusLogo';

interface FooterProps {
  onOpenShare: () => void;
  onOpenInstall: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenShare, onOpenInstall }) => {
  return (
    <footer className="w-full max-w-[1100px] mt-4 mb-6 border-t border-slate-200/80 pt-4 pb-2 text-xs text-slate-500 flex flex-col items-center gap-2.5 text-center">
      {/* Top: Logo & Slogan */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <RexusLogo size="sm" variant="icon" lightMode />
        <span className="hidden sm:inline text-slate-300">•</span>
        <span className="text-[10px] sm:text-xs font-bold text-[#002c6c] tracking-wider uppercase">
          BUILD. GROW. SCALE. EMPOWER.
        </span>
      </div>

      {/* Compact Action Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={downloadVCard}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 hover:text-[#002c6c] transition-all shadow-xs active:scale-95 cursor-pointer text-[11px] whitespace-nowrap"
        >
          <UserPlus className="w-3.5 h-3.5 text-[#002c6c]" />
          <span>Save Contact (.vcf)</span>
        </button>
        <button
          onClick={onOpenShare}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 hover:text-[#002c6c] transition-all shadow-xs active:scale-95 cursor-pointer text-[11px] whitespace-nowrap"
        >
          <Share2 className="w-3.5 h-3.5 text-[#002c6c]" />
          <span>Share Digital Card</span>
        </button>
        <button
          onClick={onOpenInstall}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 hover:text-[#002c6c] transition-all shadow-xs active:scale-95 cursor-pointer text-[11px] whitespace-nowrap"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#002c6c]" />
          <span>Add to Home Screen</span>
        </button>
      </div>

      {/* Copyright */}
      <p className="text-[10px] text-slate-400">
        © {new Date().getFullYear()} Rexus Digital • Reagan Nichols Smart Digital Business Card
      </p>
    </footer>
  );
};

