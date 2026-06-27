import React from 'react';
import { MapPin, MessageSquare, ArrowUp, Calendar, CheckCircle2, Clock, ShieldAlert } from 'lucide-react';
import { Report, ReportCategory } from '../types';

interface ReportCardProps {
  key?: string;
  report: Report;
  isSelected: boolean;
  onSelect: () => void;
  onUpvote: (e: React.MouseEvent) => void;
}

const CATEGORY_COLORS: Record<ReportCategory, { bg: string; text: string; border: string; accent: string }> = {
  Infrastructure: { bg: 'bg-amber-50 text-amber-700', text: 'text-amber-800', border: 'border-amber-100', accent: 'bg-amber-500' },
  Sanitation: { bg: 'bg-teal-50 text-teal-700', text: 'text-teal-800', border: 'border-teal-100', accent: 'bg-teal-500' },
  Safety: { bg: 'bg-rose-50 text-rose-700', text: 'text-rose-800', border: 'border-rose-100', accent: 'bg-rose-500' },
  Utilities: { bg: 'bg-indigo-50 text-indigo-700', text: 'text-indigo-800', border: 'border-indigo-100', accent: 'bg-indigo-500' },
  Environment: { bg: 'bg-emerald-50 text-emerald-700', text: 'text-emerald-800', border: 'border-emerald-100', accent: 'bg-emerald-600' }
};

export default function ReportCard({
  report,
  isSelected,
  onSelect,
  onUpvote
}: ReportCardProps) {
  const colorSchema = CATEGORY_COLORS[report.category] || CATEGORY_COLORS.Infrastructure;

  const formatDate = (isoStr: string) => {
    const d = new Date(isoStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div
      id={`report-card-${report.id}`}
      onClick={onSelect}
      className={`group relative bg-white border rounded-xl overflow-hidden cursor-pointer transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-md ${
        isSelected
          ? 'border-emerald-600 ring-2 ring-emerald-100'
          : 'border-slate-100 shadow-sm'
      }`}
    >
      {/* Visual Accent Strip */}
      <div className={`absolute top-0 left-0 w-full h-1 ${colorSchema.accent}`} />

      {/* Main Container */}
      <div className="p-4 sm:p-5">
        {/* Top meta row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`inline-flex items-center text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${colorSchema.bg}`}>
            {report.category}
          </span>
          
          {/* Status Indicator */}
          <div className="flex items-center gap-1.5">
            {report.status === 'Resolved' && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-green-50 text-emerald-700 border border-green-100">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Resolved
              </span>
            )}
            {report.status === 'In Progress' && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                <Clock className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
                In Progress
              </span>
            )}
            {report.status === 'Open' && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-100">
                <ShieldAlert className="w-3.5 h-3.5" />
                Open
              </span>
            )}
          </div>
        </div>

        {/* Title and image block */}
        <div className="mt-3 flex gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-bold text-slate-900 tracking-tight leading-tight line-clamp-1 group-hover:text-emerald-700 transition-colors">
              {report.title}
            </h3>
            <p className="mt-1 text-sm text-slate-500 line-clamp-2 leading-relaxed">
              {report.description}
            </p>
          </div>
          
          {report.imageUrl && (
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden flex-shrink-0 border border-slate-100 bg-slate-50">
              <img
                src={report.imageUrl}
                alt={report.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </div>

        {/* Location snippet */}
        <div className="mt-3 flex items-center gap-1 text-xs text-slate-500 font-medium">
          <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          <span className="truncate">{report.locationName}</span>
        </div>

        {/* Bottom divider */}
        <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
          
          {/* Reporter block */}
          <div className="flex items-center gap-2">
            <img
              src={report.reporterAvatar}
              alt={report.reporterName}
              className="w-5.5 h-5.5 rounded-full object-cover ring-1 ring-slate-100"
              referrerPolicy="no-referrer"
            />
            <div className="text-[11px] leading-tight text-slate-500">
              <span className="font-bold text-slate-700 block">{report.reporterName}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">{report.reporterRole}</span>
            </div>
          </div>

          {/* Action and stats group */}
          <div className="flex items-center gap-3">
            {/* Comments Counter */}
            <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
              <MessageSquare className="w-4 h-4" />
              <span>{report.comments.length}</span>
            </div>

            {/* Upvote Button */}
            <button
              onClick={onUpvote}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                report.hasUpvoted
                  ? 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 active:bg-slate-200'
              }`}
            >
              <ArrowUp className={`w-3.5 h-3.5 transition-transform ${report.hasUpvoted ? 'scale-110' : 'group-hover:translate-y-[-1px]'}`} />
              <span>{report.upvotes}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
