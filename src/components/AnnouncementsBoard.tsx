import React from 'react';
import { Announcement } from '../types';
import { Megaphone, AlertCircle, Calendar, Sparkles, Eye } from 'lucide-react';

interface AnnouncementsBoardProps {
  announcements: Announcement[];
}

export default function AnnouncementsBoard({ announcements }: AnnouncementsBoardProps) {
  const getBannerType = (type: 'Alert' | 'Event' | 'Update') => {
    switch (type) {
      case 'Alert':
        return {
          bg: 'bg-red-50 border-red-100',
          badge: 'bg-red-100 text-red-800',
          icon: <AlertCircle className="w-4 h-4 text-red-600" />
        };
      case 'Event':
        return {
          bg: 'bg-emerald-50 border-emerald-100',
          badge: 'bg-emerald-100 text-emerald-800',
          icon: <Calendar className="w-4 h-4 text-emerald-600" />
        };
      case 'Update':
        return {
          bg: 'bg-indigo-50 border-indigo-100',
          badge: 'bg-indigo-100 text-indigo-800',
          icon: <Sparkles className="w-4 h-4 text-indigo-600" />
        };
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 tracking-tight">
            Official Broadcast Center
          </h3>
          <p className="text-xs text-slate-400">Notices and public notifications from district superintendents.</p>
        </div>
        <Megaphone className="w-4 h-4 text-slate-400" />
      </div>

      <div className="space-y-3.5">
        {announcements.map((ann) => {
          const style = getBannerType(ann.type);
          return (
            <div
              key={ann.id}
              className={`p-4 rounded-xl border ${style.bg} transition-all duration-150 hover:shadow-sm`}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className={`text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-md ${style.badge} flex items-center gap-1`}>
                  {style.icon}
                  {ann.type}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">{formatDate(ann.date)}</span>
              </div>

              <h4 className="text-xs font-bold text-slate-800 mt-2 tracking-tight">
                {ann.title}
              </h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed font-normal">
                {ann.content}
              </p>

              <div className="mt-3 pt-2.5 border-t border-slate-100/50 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                <span>By: {ann.department}</span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" /> {ann.readCount} views
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
