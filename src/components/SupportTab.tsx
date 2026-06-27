import React, { useState } from 'react';
import { HelpCircle, Phone, Mail, Send, CheckCircle2, ChevronDown, ShieldAlert } from 'lucide-react';

interface FAQ {
  q: string;
  a: string;
}

const FAQS: FAQ[] = [
  {
    q: "How does the AI Image Analyser categorize issues?",
    a: "When you upload/paste a photo URL, you can trigger our Gemini 1.5/3.5 models. It reads the pixels of the damaged asset (such as cracked roads or overflowing bins), drafts an objective title, writes an explanation, and tags it into one of our five core categories instantly."
  },
  {
    q: "What are the core civic categories?",
    a: "We monitor five major segments: Sanitation (waste/cleaning), Infrastructure (potholes/footpaths), Safety (hazards/faulty barriers), Utilities (broken streetlights/water leaks), and Environment (park maintenance/fallen trees)."
  },
  {
    q: "How do I earn points and reach new badges?",
    a: "Citizens earn 50 points for filing verified issues, 10 points for upvoting others' contributions, and additional XP when their reports are marked as 'Resolved' by Cantonment officers."
  },
  {
    q: "What is the typical SLA timeline for resolved issues?",
    a: "SLA stands for Service Level Agreement. While Sanitation and Safety issues are usually tackled within 24 hours, complex infrastructure or utility repairs can take up to 3 to 5 business days."
  }
];

interface SupportTabProps {
  onSubmitDeskMessage?: (subject: string, message: string) => Promise<void>;
}

export default function SupportTab({ onSubmitDeskMessage }: SupportTabProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Contact form
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  const handleSubmitSupport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    if (onSubmitDeskMessage) {
      await onSubmitDeskMessage(subject.trim(), message.trim());
    }

    // Simulate submission
    setFormSuccess(true);
    setSubject('');
    setMessage('');
    setTimeout(() => setFormSuccess(false), 4000);
  };

  return (
    <div className="space-y-6">
      
      {/* Emergency Helpline Rails */}
      <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-700 shrink-0">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-red-900">24/7 Cantonment Control Emergency Hub</h4>
            <p className="text-[10px] text-red-700 font-medium">For life-threatening security, water pipeline bursts, or severe fire hazards.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href="tel:+911212640101"
            className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" /> Call Control Room: +91 121 2640101
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: FAQs (Col: 7) */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            Citizen Help Center & FAQs
          </h3>

          <div className="space-y-2.5">
            {FAQS.map((faq, idx) => {
              const isExpanded = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-100 rounded-xl overflow-hidden transition-all shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isExpanded ? null : idx)}
                    className="w-full text-left p-4 flex justify-between items-center gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-xs font-bold text-slate-800">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 text-xs text-slate-600 border-t border-slate-50 pt-2 leading-relaxed bg-slate-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Message Desk Form (Col: 5) */}
        <div className="lg:col-span-5 bg-white border border-slate-100 p-5 rounded-xl shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <Mail className="w-4 h-4 text-emerald-600" />
            Write to Board Office Desk
          </h3>
          <p className="text-[10px] text-slate-400 leading-normal">
            For complex complaints, administrative queries, or policy proposals, send a message directly to our Cantonment division desk.
          </p>

          <form onSubmit={handleSubmitSupport} className="space-y-3.5 pt-1">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Subject Topic</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Multi-level park proposal, Sewerage SLA delay"
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium text-slate-800"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Detailed Message Description</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Provide details of your request, ward details, or specific locations..."
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium text-slate-800 h-24 resize-none"
                required
              />
            </div>

            {formSuccess && (
              <div className="text-[10px] text-emerald-800 font-bold bg-emerald-50 p-2.5 rounded-lg border border-emerald-100 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Inquiry received successfully! A representative will respond to your profile notifications.
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 active:scale-95 text-white text-xs font-bold py-2 px-3 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Submit Desk Message
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
