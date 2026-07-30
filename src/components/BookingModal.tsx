import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MessageSquare,
  Check,
  Sparkles,
  Send,
  CalendarDays,
} from 'lucide-react';
import { REAGAN_CONTACT } from '../data/contactData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [service, setService] = useState('AI Systems & Automation');
  const [timePreference, setTimePreference] = useState('Morning (09:00 - 12:00)');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleWhatsAppBooking = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const formattedDate = date ? date : 'Next Available Slot';
    const msg = `Hi Reagan, I would like to book a Discovery Call with Rexus Digital.

• Name: ${name || 'Not specified'}
• Contact: ${contactInfo || 'Not specified'}
• Service Interest: ${service}
• Preferred Day: ${formattedDate}
• Time Preference: ${timePreference}
${notes ? `• Notes: ${notes}` : ''}

Looking forward to hearing from you.`;

    window.open(`https://wa.me/27731711284?text=${encodeURIComponent(msg)}`, '_blank');
    setSubmitted(true);
  };

  const handleEmailBooking = () => {
    const formattedDate = date ? date : 'Next Available Slot';
    const subject = `Discovery Call Booking Request - ${name || 'Inquiry'}`;
    const body = `Hi Reagan,

I would like to request a 15-20 minute Discovery Call regarding Rexus Digital services.

Details:
- Name: ${name || 'Not specified'}
- Contact Number/Email: ${contactInfo || 'Not specified'}
- Area of Interest: ${service}
- Preferred Date: ${formattedDate}
- Preferred Time Window: ${timePreference}
${notes ? `- Additional Notes: ${notes}` : ''}

Kind regards,
${name || 'A Potential Client'}`;

    window.open(
      `mailto:${REAGAN_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      '_blank'
    );
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setContactInfo('');
    setNotes('');
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl relative text-white my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/80 hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2.5 mb-1">
          <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white">
              Book a Discovery Call
            </h3>
            <p className="text-xs text-slate-400">
              Schedule a 15-minute introductory session with Reagan Nichols
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="my-6 p-6 rounded-xl bg-slate-950 border border-emerald-500/40 text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <h4 className="font-bold text-white text-base">Request Initiated!</h4>
            <p className="text-xs text-slate-300">
              Your booking preferences have been compiled. We will confirm your time slot shortly via WhatsApp or Email.
            </p>
            <div className="pt-2 flex justify-center gap-2">
              <button
                onClick={resetForm}
                className="px-4 py-2 rounded-lg bg-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Book Another Call
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-blue-600 text-xs font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleWhatsAppBooking} className="mt-5 space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Your Name / Company
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins (TechCorp)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Mobile / Email
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  placeholder="+27 82 000 0000 or sarah@example.com"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Topic of Interest
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
                >
                  <option value="AI Systems & Automation">AI Systems & Automation</option>
                  <option value="Web & App Development">Web & App Development</option>
                  <option value="Brand & Growth Strategy">Brand & Growth Strategy</option>
                  <option value="AI Training & Upskilling">AI Training & Upskilling</option>
                  <option value="General Exploration">General Exploration</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Time Window
                </label>
                <select
                  value={timePreference}
                  onChange={(e) => setTimePreference(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
                >
                  <option value="Morning (09:00 - 12:00)">Morning (09:00 - 12:00)</option>
                  <option value="Afternoon (13:00 - 16:00)">Afternoon (13:00 - 16:00)</option>
                  <option value="Late Afternoon (16:00 - 18:00)">Late Afternoon (16:00 - 18:00)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Preferred Date (Optional)
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Brief Notes / Requirements (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="What challenge or goal would you like to discuss?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-2">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-600/20 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm & Send via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleEmailBooking}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors border border-slate-700 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Request via Email Instead</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
