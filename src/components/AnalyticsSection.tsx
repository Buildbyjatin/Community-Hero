import React from 'react';
import { NeighborhoodStats } from '../types';
import { Activity, CheckCircle, Clock, AlertTriangle, Timer, ShieldCheck } from 'lucide-react';

interface AnalyticsSectionProps {
  stats: NeighborhoodStats;
}

export default function AnalyticsSection({ stats }: AnalyticsSectionProps) {
  // Calculate percentage of resolved issues
  const resolutionRate = stats.totalIssues > 0 
    ? Math.round((stats.resolvedIssues / stats.totalIssues) * 100)
    : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Civic Health Index card */}
      <div className="bg-gradient-to-br from-emerald-700 to-emerald-900 p-5 rounded-2xl shadow-sm text-white flex flex-col justify-between relative overflow-hidden">
        <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
          <ShieldCheck className="w-32 h-32" />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">
              Civic Integrity
            </span>
            <Activity className="w-4 h-4 text-emerald-200" />
          </div>
          <h3 className="text-2xl font-extrabold tracking-tight mt-1.5">
            {stats.civicHealthScore}%
          </h3>
          <p className="text-xs text-emerald-100 mt-1 font-medium">
            District Civic Health Index
          </p>
        </div>
        
        {/* Simple Progress Bar */}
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
  );
}
