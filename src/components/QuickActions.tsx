import React, { useState } from 'react';
import {
  UserPlus,
  Phone,
  MessageSquare,
  Mail,
  Globe,
  Share2,
  Briefcase,
  ExternalLink,
  Facebook,
  Instagram,
  Check,
  Copy,
  Calendar,
} from 'lucide-react';
import { REAGAN_CONTACT } from '../data/contactData';
import { downloadVCard } from '../utils/vcard';

interface QuickActionsProps {
  onShowServices: () => void;
  onOpenShare: () => void;
  onOpenBooking: () => void;
  onScrollToServices: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  onShowServices,
  onOpenShare,
  onOpenBooking,
  onScrollToServices,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const primaryActions = [
    {
      id: 'save',
      label: 'Save Contact',
      sublabel: 'Add to Phonebook',
      icon: UserPlus,
      type: 'button' as const,
      onClick: downloadVCard,
      color: 'bg-[#002c6c] hover:bg-[#001d4a] text-white shadow-lg shadow-[#002c6c]/20',
    },
    {
      id: 'call',
      label: 'Call Reagan',
      sublabel: '+27 73 171 1284',
      icon: Phone,
      type: 'link' as const,
      href: 'tel:+27731711284',
      color: 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      sublabel: '+27 73 171 1284',
      icon: MessageSquare,
      type: 'link' as const,
      href: `https://wa.me/27731711284?text=${encodeURIComponent(
        'Hello Reagan, I am inquiring about Rexus Digital AI & Engineering Solutions.'
      )}`,
      color: 'bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-[#25D366]/20',
    },
    {
      id: 'email',
      label: 'Email',
      sublabel: 'reagan@rexusdigital.co.za',
      icon: Mail,
      type: 'link' as const,
      href: `mailto:${REAGAN_CONTACT.email}?subject=${encodeURIComponent(
        'Inquiry: AI & Digital Solutions - Rexus Digital'
      )}`,
      color: 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700/60 shadow-md',
    },
  ];

  const secondaryActions = [
    {
      id: 'website',
      label: 'Website',
      sublabel: 'rexusdigital.co.za',
      icon: Globe,
      type: 'link' as const,
      href: REAGAN_CONTACT.website,
    },
    {
      id: 'services',
      label: 'Our Services',
      sublabel: 'Explore Solutions',
      icon: Briefcase,
      type: 'button' as const,
      onClick: () => {
        onShowServices();
        onScrollToServices();
      },
    },
    {
      id: 'facebook',
      label: 'Facebook',
      sublabel: 'RexusDigital',
      icon: Facebook,
      type: 'link' as const,
      href: REAGAN_CONTACT.facebook,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      sublabel: 'rexusdigital.ai',
      icon: Instagram,
      type: 'link' as const,
      href: REAGAN_CONTACT.instagram,
    },
    {
      id: 'booking',
      label: 'Book Discovery',
      sublabel: '15-Min Call',
      icon: Calendar,
      type: 'button' as const,
      onClick: onOpenBooking,
      isHighlighted: true,
    },
    {
      id: 'share',
      label: 'Share Card',
      sublabel: 'QR Code & Link',
      icon: Share2,
      type: 'button' as const,
      onClick: onOpenShare,
    },
  ];

  return (
    <div className="w-full max-w-[1100px] my-6">
      <div className="text-center mb-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Quick Actions
        </h2>
      </div>

      {/* Primary Priority Actions Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-4">
        {primaryActions.map((action) => {
          const Icon = action.icon;
          const buttonContent = (
            <>
              <div className="flex items-center gap-1.5 font-bold text-sm sm:text-base leading-tight">
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>{action.label}</span>
              </div>
              {action.sublabel && (
                <span className="text-[11px] sm:text-xs opacity-90 font-normal truncate max-w-full">
                  {action.sublabel}
                </span>
              )}
            </>
          );

          const className = `w-full min-h-[72px] sm:min-h-[80px] p-3.5 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-all duration-200 active:scale-95 cursor-pointer text-center ${action.color}`;

          return (
            <div key={action.id} className="relative">
              {action.type === 'link' ? (
                <a
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {buttonContent}
                </a>
              ) : (
                <button onClick={action.onClick} className={className}>
                  {buttonContent}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Secondary Actions Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
        {secondaryActions.map((action) => {
          const Icon = action.icon;
          const isHighlighted = action.isHighlighted;
          const className = isHighlighted
            ? 'w-full py-3 px-3 rounded-xl bg-blue-50 border border-blue-300 hover:border-blue-400 hover:bg-blue-100/80 text-blue-900 font-bold text-xs sm:text-sm flex flex-col items-center justify-center gap-1 shadow-sm transition-all active:scale-95 cursor-pointer text-center'
            : 'w-full py-3 px-3 rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/80 text-slate-700 font-semibold text-xs sm:text-sm flex flex-col items-center justify-center gap-1 shadow-sm transition-all active:scale-95 cursor-pointer text-center';

          if (action.type === 'link') {
            return (
              <a
                key={action.id}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                <div className="flex items-center gap-1.5">
                  <Icon className="w-4 h-4 text-[#002c6c] shrink-0" />
                  <span>{action.label}</span>
                </div>
                {action.sublabel && (
                  <span className="text-[10px] text-slate-400 font-normal truncate max-w-full">
                    {action.sublabel}
                  </span>
                )}
              </a>
            );
          }

          return (
            <button
              key={action.id}
              onClick={action.onClick}
              className={className}
            >
              <div className="flex items-center gap-1.5">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isHighlighted ? 'text-blue-600' : 'text-[#002c6c]'
                  }`}
                />
                <span>{action.label}</span>
              </div>
              {action.sublabel && (
                <span
                  className={`text-[10px] font-normal truncate max-w-full ${
                    isHighlighted ? 'text-blue-700 font-medium' : 'text-slate-400'
                  }`}
                >
                  {action.sublabel}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

