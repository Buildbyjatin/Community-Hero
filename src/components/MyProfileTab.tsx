import React from 'react';
import { Award, Shield, CheckCircle2, Clock, Calendar, FileText, ChevronRight, User } from 'lucide-react';
import { Report, ReportCategory } from '../types';

interface MyProfileTabProps {
  userProfile: {
    name: string;
    role: 'Resident' | 'Volunteer' | 'Official';
    points: number;
    avatar: string;
    badge: string;
  };
  reports: Report[];
  onSelectReport: (id: string) => void;
  onChangeTab: (tab: string) => void;
}

const CATEGORY_CHIPS: Record<ReportCategory, string> = {
  Infrastructure: 'bg-amber-50 text-amber-700 border-amber-100',
  Sanitation: 'bg-teal-50 text-teal-700 border-teal-100',
  Safety: 'bg-rose-50 text-rose-700 border-rose-100',
  Utilities: 'bg-indigo-50 text-indigo-700 border-indigo-100',
  Environment: 'bg-emerald-50 text-emerald-700 border-emerald-100'
};

export default function MyProfileTab({
  userProfile,
  reports,
  onSelectReport,
  onChangeTab
}: MyProfileTabProps) {
  // Filter reports submitted by the current user
  const myContributions = reports.filter(r => r.reporterName === userProfile.name);

  const resolvedCount = myContributions.filter(r => r.status === 'Resolved').length;
  const inProgressCount = myContributions.filter(r => r.status === 'In Progress').length;
  const openCount = myContributions.filter(r => r.status === 'Open').length;

  // Next badge target
  const xpForNextBadge = 1000;
  const progressPercent = Math.min(100, Math.round((userProfile.points / xpForNextBadge) * 100));

  return (
    <div className="space-y-6">
      
      {/* Profile Header Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10">
          <Award className="w-64 h-64 text-emerald-300" />
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
          <img
            src={userProfile.avatar}
            alt={userProfile.name}
            className="w-24 h-24 rounded-full object-cover ring-4 ring-emerald-500/30"
            referrerPolicy="no-referrer"
          />

          <div className="text-center md:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <h2 className="text-2xl font-extrabold tracking-tight">{userProfile.name}</h2>
              <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-emerald-600 text-white rounded">
                {userProfile.role}
              </span>
            </div>

            <p className="text-slate-300 text-xs mt-1 font-medium flex items-center justify-center md:justify-start gap-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              Civic Level: <span className="text-emerald-300 font-bold">{userProfile.badge}</span>
            </p>

            {/* XP progress bar */}
            <div className="mt-4 max-w-md">
              <div className="flex justify-between items-center text-[11px] font-bold text-slate-300 mb-1">
                <span>{userProfile.points} / {xpForNextBadge} XP</span>
                <span className="text-emerald-400">Next Badge: Cantonment Guardian</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-700">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick counters */}
          <div className="grid grid-cols-3 gap-3 bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10 shrink-0 w-full md:w-auto">
            <div className="text-center px-2">
              <span className="block text-xl font-black text-white">{myContributions.length}</span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-300">Filed</span>
            </div>
            <div className="text-center px-2 border-x border-white/10">
              <span className="block text-xl font-black text-emerald-400">{resolvedCount}</span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-300">Closed</span>
            </div>
            <div className="text-center px-2">
              <span className="block text-xl font-black text-amber-400">{inProgressCount + openCount}</span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-300">Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two column Contribution block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Contributions list (Col: 8) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              My Lodged Complaints ({myContributions.length})
            </h3>
            <button
              onClick={() => onChangeTab('map-feed')}
              className="text-xs font-bold text-emerald-700 hover:underline"
            >
              Go to Feed
            </button>
          </div>

          <div className="space-y-3">
            {myContributions.map((report) => (
              <div
                key={report.id}
                onClick={() => {
                  onSelectReport(report.id);
                  onChangeTab('map-feed');
                }}
                className="bg-white border border-slate-100 rounded-xl p-4 shadow-xs hover:border-emerald-600/50 hover:shadow-sm transition-all duration-150 cursor-pointer flex items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded border ${CATEGORY_CHIPS[report.category]}`}>
                      {report.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      Submitted {new Date(report.timestamp).toLocaleDateString()}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-800 mt-2 truncate">
                    {report.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    📍 {report.locationName}
                  </p>
                </div>

                {/* Status Indicator pill */}
                <div className="flex items-center gap-3 shrink-0">
                  {report.status === 'Resolved' ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-green-50 text-emerald-700 border border-green-100">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Closed
                    </span>
                  ) : report.status === 'In Progress' ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-blue-50 text-blue-700 border border-blue-100">
                      <Clock className="w-3.5 h-3.5 animate-spin" />
                      In-Progress
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-100 text-slate-600 border border-slate-200">
                      Open
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </div>
              </div>
            ))}

            {myContributions.length === 0 && (
              <div className="bg-white border border-slate-100 p-8 rounded-xl text-center py-12">
                <span className="text-3xl">🌱</span>
                <h4 className="text-xs font-bold text-slate-700 mt-2">No Active Submissions Yet</h4>
                <p className="text-[11px] text-slate-400 mt-1 max-w-xs mx-auto">
                  Help clean and improve Meerut Cantt by pinning your first issue on our map.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Personal Milestones Achievements (Col: 4) */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600" />
            My Badges
          </h3>

          <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-3">
            {/* Badge 1 */}
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-amber-50 border border-amber-100">
              <span className="text-2xl">🛡️</span>
              <div>
                <h4 className="text-xs font-bold text-amber-900">Vigilant Neighbor</h4>
                <p className="text-[10px] text-amber-700">Unlocked • Earned on joining the public board.</p>
              </div>
            </div>

            {/* Badge 2 */}
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200 opacity-60">
              <span className="text-2xl grayscale">🌲</span>
              <div>
                <h4 className="text-xs font-bold text-slate-700">Green Warden</h4>
                <p className="text-[10px] text-slate-500">Locked • File 3 verified Environment reports.</p>
              </div>
            </div>

            {/* Badge 3 */}
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200 opacity-60">
              <span className="text-2xl grayscale">🚀</span>
              <div>
                <h4 className="text-xs font-bold text-slate-700">Cantonment Catalyst</h4>
                <p className="text-[10px] text-slate-500">Locked • Reach 800 XP through active upvoting.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
