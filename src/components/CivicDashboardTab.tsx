import React from 'react';
import { NeighborhoodStats, Report, ReportCategory } from '../types';
import { Activity, ShieldCheck, CheckCircle, Clock, AlertTriangle, Timer, BarChart3, TrendingUp, Award, Flame } from 'lucide-react';

interface CivicDashboardTabProps {
  stats: NeighborhoodStats;
  reports: Report[];
  leaderboard: Array<{ name: string; points: number; reportsFiled: number; badge: string; avatar: string }>;
}

const CATEGORY_COLORS: Record<ReportCategory, string> = {
  Infrastructure: 'bg-amber-500',
  Sanitation: 'bg-teal-500',
  Safety: 'bg-rose-500',
  Utilities: 'bg-indigo-500',
  Environment: 'bg-emerald-500'
};

const CATEGORY_TEXT_COLORS: Record<ReportCategory, string> = {
  Infrastructure: 'text-amber-700',
  Sanitation: 'text-teal-700',
  Safety: 'text-rose-700',
  Utilities: 'text-indigo-700',
  Environment: 'text-emerald-700'
};

export default function CivicDashboardTab({
  stats,
  reports,
  leaderboard
}: CivicDashboardTabProps) {
  // Calculate category distribution counts
  const categoryCounts: Record<ReportCategory, number> = {
    Infrastructure: 0,
    Sanitation: 0,
    Safety: 0,
    Utilities: 0,
    Environment: 0
  };

  reports.forEach(r => {
    if (categoryCounts[r.category] !== undefined) {
      categoryCounts[r.category]++;
    }
  });

  const totalReportsCount = reports.length || 1;

  // Calculate resolution rates
  const resolutionRate = stats.totalIssues > 0 
    ? Math.round((stats.resolvedIssues / stats.totalIssues) * 100)
    : 0;

  return (
    <div className="space-y-6 font-sans">
      
      {/* 4 Core Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Civic Health Index card */}
        <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 p-5 rounded-2xl shadow-sm text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
            <ShieldCheck className="w-32 h-32" />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                Civic Integrity
              </span>
              <Activity className="w-4 h-4 text-emerald-200 animate-pulse" />
            </div>
            <h3 className="text-2xl font-extrabold tracking-tight mt-1.5">
              {stats.civicHealthScore}%
            </h3>
            <p className="text-xs text-emerald-100 mt-1 font-medium">
              District Civic Health Index
            </p>
          </div>
          
          <div className="mt-4">
            <div className="w-full bg-emerald-950/50 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-300 h-full rounded-full transition-all duration-1000" 
                style={{ width: `${stats.civicHealthScore}%` }}
              />
            </div>
            <div className="flex justify-between items-center mt-2 text-[10px] text-emerald-200 font-semibold">
              <span>Critical</span>
              <span>Stable</span>
              <span>Excellent</span>
            </div>
          </div>
        </div>

        {/* Resolved Card */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Closed Resolutions
              </span>
              <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight mt-1">
                {stats.resolvedIssues} <span className="text-xs text-slate-400 font-bold">/ {stats.totalIssues}</span>
              </h3>
            </div>
            <span className="p-2 rounded-xl bg-green-50 text-emerald-600">
              <CheckCircle className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
              <span>Resolution Rate</span>
              <span className="text-emerald-600 font-extrabold">{resolutionRate}%</span>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-600 h-full rounded-full transition-all duration-1000"
                style={{ width: `${resolutionRate}%` }}
              />
            </div>
          </div>
        </div>

        {/* Active Workload Card */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Active Dispatch
              </span>
              <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight mt-1">
                {stats.inProgressIssues} <span className="text-xs text-slate-400 font-bold">In-Transit</span>
              </h3>
            </div>
            <span className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Clock className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-slate-500 font-medium pt-1 border-t border-slate-50">
            <span>Unassigned Queue:</span>
            <span className="font-bold text-slate-800 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              {stats.openIssues} Open
            </span>
          </div>
        </div>

        {/* Average Turnaround Speed */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Response SLA
              </span>
              <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight mt-1">
                {stats.averageTurnaroundHours} Hrs
              </h3>
            </div>
            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <Timer className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4">
            <p className="text-[11px] text-slate-400 font-medium leading-normal">
              Turnaround is <span className="text-emerald-600 font-bold">12% faster</span> than the previous fiscal quarter due to Auto-Escalation triggers.
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Graphical breakdown & Leaderboard stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Category Distribution bar chart (Col: 7) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-600" />
              Category Issue Distribution
            </h3>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Live board load</span>
          </div>

          <div className="space-y-4.5">
            {(Object.keys(categoryCounts) as ReportCategory[]).map((cat) => {
              const count = categoryCounts[cat];
              const pct = Math.round((count / totalReportsCount) * 100);
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span className="flex items-center gap-1.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${CATEGORY_COLORS[cat]}`} />
                      {cat}
                    </span>
                    <span className="text-slate-500">{count} reports ({pct}%)</span>
                  </div>

                  <div className="w-full bg-slate-50 h-3 rounded-full overflow-hidden border border-slate-100">
                    <div 
                      className={`h-full rounded-full transition-all duration-700 ${CATEGORY_COLORS[cat]}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 bg-emerald-50/40 p-4 rounded-xl border border-emerald-100/30 flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-emerald-900">AI Auto-Classification Report</h4>
              <p className="text-[11px] text-emerald-700 leading-relaxed mt-0.5">
                Our Gemini-driven analyzer handles <span className="font-extrabold">95%+</span> of incoming image reports correctly, avoiding classification bottlenecks and placing tickets inside relevant department queues instantly.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Active Public Champions (Col: 5) */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-600" />
              Cantonment Champions
            </h3>
            <span className="text-[10px] font-bold text-emerald-600 uppercase flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-emerald-100" /> Streak Board
            </span>
          </div>

          <div className="space-y-3.5">
            {leaderboard.slice(0, 4).map((user, idx) => {
              return (
                <div key={user.name} className="flex items-center justify-between gap-3 p-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative shrink-0">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-slate-900 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                        #{idx + 1}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-800 truncate">{user.name}</h4>
                      <p className="text-[10px] text-slate-400 font-semibold truncate">{user.badge}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="block text-xs font-black text-slate-800">{user.points} XP</span>
                    <span className="block text-[9px] text-slate-400 font-bold">{user.reportsFiled} issues filed</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
