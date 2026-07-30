import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Share2, Copy, Check, Download, QrCode, Smartphone } from 'lucide-react';
import { REAGAN_CONTACT } from '../data/contactData';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://rexusdigital.co.za';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Reagan Nichols - Smart Digital Business Card',
          text: 'Digital Business Card for Reagan Nichols (Digital Strategist & AI Engineer, Rexus Digital)',
          url: currentUrl,
        });
      } catch (e) {
        console.log('Share canceled or not supported');
      }
    } else {
      handleCopyLink();
    }
  };

  const handleDownloadQr = () => {
    const svg = document.getElementById('digital-card-qrcode');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = 'Reagan-Nichols-Digital-Card-QR.png';
        downloadLink.href = pngFile;
        downloadLink.click();
      }
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-5">
          <div className="inline-flex p-3 rounded-full bg-blue-50 text-[#002c6c] mb-2">
            <QrCode className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Share Digital Business Card</h3>
          <p className="text-xs text-slate-500 mt-1">
            Scan QR code with phone camera to open Reagan Nichols’ digital business card
          </p>
        </div>

        {/* QR Code Container */}
        <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-xl border border-slate-200/80 mb-5">
          <div className="p-3 bg-white rounded-xl shadow-md border border-slate-100">
            <QRCodeSVG
              id="digital-card-qrcode"
              value={currentUrl}
              size={180}
              level="H"
              includeMargin={true}
              fgColor="#002c6c"
            />
          </div>
          <div className="mt-3 text-[11px] font-semibold text-slate-600 flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5 text-[#002c6c]" />
            <span>Reagan Nichols • Rexus Digital</span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2.5">
          {navigator.share && (
            <button
              onClick={handleNativeShare}
              className="w-full py-3 px-4 rounded-xl bg-[#002c6c] hover:bg-[#001d4a] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Share via Phone Apps</span>
            </button>
          )}

          <button
            onClick={handleCopyLink}
            className="w-full py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-600" />}
            <span>{copied ? 'Link Copied to Clipboard!' : 'Copy Webpage Link'}</span>
          </button>

          <button
            onClick={handleDownloadQr}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download QR Code Image</span>
          </button>
        </div>
      </div>
    </div>
  );
};

