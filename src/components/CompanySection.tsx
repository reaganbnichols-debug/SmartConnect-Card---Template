import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  Award,
  MessageSquare,
  Facebook,
  Instagram,
  ShieldCheck,
} from 'lucide-react';
import { REAGAN_CONTACT, REXUS_COMPANY_INFO } from '../data/contactData';

export const CompanySection: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <section className="w-full max-w-[1100px] my-8">
      <div className="bg-white rounded-2xl p-5 sm:p-8 shadow-xl border border-slate-200/80">
        {/* Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: Principal Architect Profile */}
          <div className="bg-slate-50/90 rounded-xl p-5 border border-slate-200/70 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm sm:text-base mb-3">
                <Sparkles className="w-4 h-4 text-[#002c6c]" />
                <span>Principal Architect</span>
              </div>
              <p className="font-extrabold text-slate-900 text-base">
                Reagan Nichols
              </p>
              <p className="text-xs font-semibold text-[#002c6c] mt-0.5 mb-3">
                Digital Strategist & AI Engineer
              </p>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Specialising in digital strategy, intelligent automation, brand transformation, web and app development, and practical AI solutions for growing businesses.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200/80">
              <a
                href={`https://wa.me/27731711284?text=${encodeURIComponent('Hello Reagan, I would like to schedule a consultation.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Direct WhatsApp Chat</span>
              </a>
            </div>
          </div>

          {/* Column 2: Academic Qualifications */}
          <div className="bg-slate-50/90 rounded-xl p-5 border border-slate-200/70 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm sm:text-base mb-3">
                <GraduationCap className="w-4 h-4 text-[#002c6c]" />
                <span>Qualifications & Expertise</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-2">
                {REXUS_COMPANY_INFO.qualifications.map((qual, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Award className="w-3.5 h-3.5 text-[#002c6c] shrink-0 mt-0.5" />
                    <span className="font-medium">{qual}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Contact & Pillars */}
          <div className="bg-slate-50/90 rounded-xl p-5 border border-slate-200/70 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm sm:text-base mb-3">
                <ShieldCheck className="w-4 h-4 text-[#002c6c]" />
                <span>Core Pillars</span>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {REXUS_COMPANY_INFO.pillars.map((pillar) => (
                  <div
                    key={pillar}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-center text-xs font-extrabold text-[#002c6c] tracking-wide"
                  >
                    {pillar}
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-200/80 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Phone / WhatsApp:</span>
                  <a href="tel:+27731711284" className="font-bold text-slate-900 hover:text-[#002c6c]">
                    +27 73 171 1284
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Email:</span>
                  <a href={`mailto:${REAGAN_CONTACT.email}`} className="font-bold text-slate-900 hover:text-[#002c6c]">
                    reagan@rexusdigital.co.za
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
              <span className="text-slate-500">Social Handles:</span>
              <div className="flex items-center gap-2 font-bold text-[#002c6c]">
                <a href={REAGAN_CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                  <Facebook className="w-3.5 h-3.5" />
                  <span>FB</span>
                </a>
                <span>•</span>
                <a href={REAGAN_CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                  <Instagram className="w-3.5 h-3.5" />
                  <span>IG</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
