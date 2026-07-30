import React, { useState } from 'react';
import {
  Palette,
  Layout,
  Megaphone,
  Briefcase,
  Cpu,
  TrendingUp,
  Brain,
  GraduationCap,
  MessageSquare,
  CheckCircle2,
  Send,
  Copy,
  Check,
  Info,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { REXUS_SERVICES, REAGAN_CONTACT } from '../data/contactData';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Palette,
  Layout,
  Megaphone,
  Briefcase,
  Cpu,
  TrendingUp,
  Brain,
  GraduationCap,
};

const serviceColorMap: Record<
  number,
  {
    border: string;
    borderSelected: string;
    glow: string;
    topBar: string;
    iconText: string;
    iconBg: string;
    categoryText: string;
    checkBg: string;
    hoverBorder: string;
    innerGlow: string;
  }
> = {
  1: {
    // 1. Branding Solutions - Neon Blue
    border: 'border-blue-500/50',
    borderSelected: 'border-blue-400',
    glow: 'shadow-[0_0_25px_rgba(59,130,246,0.3)]',
    topBar: 'from-blue-600 via-blue-500 to-cyan-400',
    iconText: 'text-blue-400',
    iconBg: 'bg-blue-950/80 border-blue-800/80',
    categoryText: 'text-blue-300',
    checkBg: 'bg-blue-500 border-blue-400 text-slate-950',
    hoverBorder: 'hover:border-blue-400',
    innerGlow: 'from-blue-500/10 to-transparent',
  },
  2: {
    // 2. Web & App Development - Neon Cyan / Blue
    border: 'border-cyan-400/50',
    borderSelected: 'border-cyan-300',
    glow: 'shadow-[0_0_25px_rgba(34,211,238,0.3)]',
    topBar: 'from-cyan-500 via-teal-400 to-blue-500',
    iconText: 'text-cyan-400',
    iconBg: 'bg-cyan-950/80 border-cyan-800/80',
    categoryText: 'text-cyan-300',
    checkBg: 'bg-cyan-400 border-cyan-300 text-slate-950',
    hoverBorder: 'hover:border-cyan-300',
    innerGlow: 'from-cyan-500/10 to-transparent',
  },
  3: {
    // 3. Digital Marketing - Neon Violet / Purple
    border: 'border-purple-500/50',
    borderSelected: 'border-purple-400',
    glow: 'shadow-[0_0_25px_rgba(168,85,247,0.3)]',
    topBar: 'from-purple-600 via-indigo-500 to-purple-400',
    iconText: 'text-purple-400',
    iconBg: 'bg-purple-950/80 border-purple-800/80',
    categoryText: 'text-purple-300',
    checkBg: 'bg-purple-500 border-purple-400 text-slate-950',
    hoverBorder: 'hover:border-purple-400',
    innerGlow: 'from-purple-500/10 to-transparent',
  },
  4: {
    // 4. Business Services - Neon Orange / Amber / Gold
    border: 'border-amber-500/50',
    borderSelected: 'border-amber-400',
    glow: 'shadow-[0_0_25px_rgba(245,158,11,0.3)]',
    topBar: 'from-amber-500 via-orange-400 to-yellow-400',
    iconText: 'text-amber-400',
    iconBg: 'bg-amber-950/80 border-amber-800/80',
    categoryText: 'text-amber-300',
    checkBg: 'bg-amber-500 border-amber-400 text-slate-950',
    hoverBorder: 'hover:border-amber-400',
    innerGlow: 'from-amber-500/10 to-transparent',
  },
  5: {
    // 5. Business Automation - Neon Bright Teal / Cyan
    border: 'border-teal-400/50',
    borderSelected: 'border-teal-300',
    glow: 'shadow-[0_0_25px_rgba(45,212,191,0.3)]',
    topBar: 'from-teal-400 via-cyan-400 to-emerald-400',
    iconText: 'text-teal-300',
    iconBg: 'bg-teal-950/80 border-teal-800/80',
    categoryText: 'text-teal-300',
    checkBg: 'bg-teal-400 border-teal-300 text-slate-950',
    hoverBorder: 'hover:border-teal-300',
    innerGlow: 'from-teal-500/10 to-transparent',
  },
  6: {
    // 6. Growth Systems - Neon Lime Green
    border: 'border-lime-500/50',
    borderSelected: 'border-lime-400',
    glow: 'shadow-[0_0_25px_rgba(132,204,22,0.3)]',
    topBar: 'from-lime-500 via-emerald-400 to-yellow-400',
    iconText: 'text-lime-400',
    iconBg: 'bg-lime-950/80 border-lime-800/80',
    categoryText: 'text-lime-300',
    checkBg: 'bg-lime-500 border-lime-400 text-slate-950',
    hoverBorder: 'hover:border-lime-400',
    innerGlow: 'from-lime-500/10 to-transparent',
  },
  7: {
    // 7. AI Skills - Neon Sky Blue / Cyan
    border: 'border-sky-400/50',
    borderSelected: 'border-sky-300',
    glow: 'shadow-[0_0_25px_rgba(56,189,248,0.3)]',
    topBar: 'from-sky-500 via-blue-400 to-cyan-400',
    iconText: 'text-sky-400',
    iconBg: 'bg-sky-950/80 border-sky-800/80',
    categoryText: 'text-sky-300',
    checkBg: 'bg-sky-400 border-sky-300 text-slate-950',
    hoverBorder: 'hover:border-sky-300',
    innerGlow: 'from-sky-500/10 to-transparent',
  },
  8: {
    // 8. Education & Training - Neon Pink / Magenta / Fuchsia
    border: 'border-fuchsia-500/50',
    borderSelected: 'border-fuchsia-400',
    glow: 'shadow-[0_0_25px_rgba(217,70,239,0.3)]',
    topBar: 'from-fuchsia-600 via-pink-500 to-rose-400',
    iconText: 'text-fuchsia-400',
    iconBg: 'bg-fuchsia-950/80 border-fuchsia-800/80',
    categoryText: 'text-fuchsia-300',
    checkBg: 'bg-fuchsia-500 border-fuchsia-400 text-slate-950',
    hoverBorder: 'hover:border-fuchsia-400',
    innerGlow: 'from-fuchsia-500/10 to-transparent',
  },
};

export const ServicesSection: React.FC = () => {
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [expandedServices, setExpandedServices] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  const toggleService = (id: number) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleExpand = (id: number) => {
    setExpandedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const getSelectedNames = () => {
    return REXUS_SERVICES.filter((s) => selectedServices.includes(s.id))
      .map((s) => s.title)
      .join(', ');
  };

  const handleSendWhatsApp = () => {
    const selected = REXUS_SERVICES.filter((s) => selectedServices.includes(s.id));
    const selectedText =
      selected.length > 0
        ? selected.map((s) => `• ${s.title}: ${s.description}`).join('\n')
        : 'All Services / General Solutions';

    const msg = `Hi Reagan, I am interested in Rexus Digital AI & Engineering Solutions.\n\n*Services Inquired:*\n${selectedText}\n\nPlease get in touch regarding next steps.`;
    window.open(`https://wa.me/27731711284?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleCopySummary = () => {
    const selected = REXUS_SERVICES.filter((s) => selectedServices.includes(s.id));
    const text =
      selected.length > 0
        ? selected.map((s) => `${s.title} - ${s.description}`).join('\n')
        : REXUS_SERVICES.map((s) => `${s.title} - ${s.description}`).join('\n');

    const summary = `REXUS DIGITAL - OUR SERVICES\nAI-Powered Digital Solutions\n\n${text}\n\nContact: Reagan Nichols (${REAGAN_CONTACT.mobile})\nWebsite: https://rexusdigital.co.za`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="services-section" className="w-full max-w-[1100px] my-8 scroll-mt-6">
      <div className="bg-slate-900 rounded-2xl p-5 sm:p-7 shadow-2xl border border-slate-800 text-white relative overflow-hidden">
        {/* Subtle glowing backdrop */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Rexus Digital Services</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              AI-Powered Digital Solutions
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Select services below to inquire directly with Reagan Nichols & Rexus Digital.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition-colors cursor-pointer border border-slate-700"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied!' : 'Copy Services'}</span>
            </button>

            <button
              onClick={handleSendWhatsApp}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-blue-500/20 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Inquire via WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Selected Services Indicator */}
        {selectedServices.length > 0 && (
          <div className="my-4 p-3 bg-blue-950/60 rounded-xl border border-blue-800/60 flex items-center justify-between gap-3 text-xs sm:text-sm relative z-10">
            <div className="flex items-center gap-2 text-blue-300 font-medium">
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
              <span>
                {selectedServices.length} service{selectedServices.length > 1 ? 's' : ''} selected:
                <strong className="text-white ml-1.5">{getSelectedNames()}</strong>
              </span>
            </div>
            <button
              onClick={() => setSelectedServices([])}
              className="text-xs text-slate-400 hover:text-white underline shrink-0 cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}

        {/* Compact 2-Column Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-3.5 mt-5 relative z-10">
          {REXUS_SERVICES.map((service) => {
            const IconComp = iconMap[service.iconName] || Sparkles;
            const isSelected = selectedServices.includes(service.id);
            const isExpanded = expandedServices.includes(service.id);
            const theme = serviceColorMap[service.id] || serviceColorMap[1];

            return (
              <div
                key={service.id}
                className={`group p-3.5 sm:p-4 rounded-xl border transition-all duration-300 relative overflow-hidden bg-slate-950/70 ${
                  theme.hoverBorder
                } ${
                  isSelected
                    ? `${theme.borderSelected} ${theme.glow} bg-gradient-to-b ${theme.innerGlow}`
                    : `${theme.border}`
                }`}
              >
                {/* Top glowing bar matching back image neon color */}
                <div
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${theme.topBar} opacity-90`}
                />

                {/* Compact Row: Icon + Title + Description + Checkbox */}
                <div className="flex items-start justify-between gap-3">
                  <div
                    onClick={() => toggleExpand(service.id)}
                    className="flex items-start gap-3 cursor-pointer min-w-0 flex-1 group/title"
                  >
                    <div
                      className={`p-2 rounded-lg ${theme.iconBg} ${theme.iconText} shrink-0 mt-0.5 group-hover/title:scale-105 transition-transform`}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-white text-xs sm:text-sm truncate leading-snug">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-300 truncate mt-0.5 leading-snug">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Selection Checkbox */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleService(service.id);
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                      isSelected
                        ? `${theme.checkBg} shadow-sm`
                        : 'border-slate-700 bg-slate-900/80 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    {isSelected ? <Check className="w-3 h-3 stroke-[3]" /> : null}
                    <span>{isSelected ? 'Selected' : 'Tap to select'}</span>
                  </button>
                </div>

                {/* Compact Bottom Controls: "Learn more" & Category tag */}
                <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px]">
                  <button
                    type="button"
                    onClick={() => toggleExpand(service.id)}
                    className={`inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${theme.categoryText} hover:underline`}
                  >
                    <span>{isExpanded ? 'Show less' : 'Learn more'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    {service.category}
                  </span>
                </div>

                {/* Expandable Drawer for Details */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2 animate-in fade-in duration-200">
                    <p className="text-xs text-slate-200 leading-relaxed font-normal">
                      {service.description}
                    </p>
                    {service.details && service.details.length > 0 && (
                      <div className="pt-1.5 space-y-1">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                          Key Deliverables:
                        </span>
                        <ul className="space-y-1">
                          {service.details.map((detail, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                              <span className={`w-1.5 h-1.5 rounded-full ${theme.categoryText} bg-current shrink-0`} />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer info banner */}
        <div className="mt-6 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-400 flex items-start gap-3 relative z-10">
          <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="font-bold text-slate-200">
              BUILD. GROW. SCALE. EMPOWER.
            </p>
            <p className="text-[11px] sm:text-xs">
              Rexus Digital designs and deploys custom AI agents, automated workflows, modern web platforms, and growth strategies for enterprises and entrepreneurs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
