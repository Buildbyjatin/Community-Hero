import React from 'react';
import { Building2, User2, PhoneCall, CheckSquare, Sparkles, TrendingUp, AlertTriangle } from 'lucide-react';

interface Department {
  name: string;
  category: string;
  lead: string;
  phone: string;
  activeIssues: number;
  resolvedIssues: number;
  slaRate: string; // e.g. "24 hours"
  performanceScore: number; // e.g. 98 (out of 100)
  icon: string;
}

const CANTONMENT_DEPARTMENTS: Department[] = [
  {
    name: 'Sanitation & Health Division',
    category: 'Sanitation',
    lead: 'Dr. Vivek Kumar (Health Officer)',
    phone: '+91 121 2640101 (Ext 22)',
    activeIssues: 12,
    resolvedIssues: 342,
    slaRate: '12-24 Hours',
    performanceScore: 96,
    icon: '🗑️'
  },
  {
    name: 'Public Works (PWD) Infrastructure',
    category: 'Infrastructure',
    lead: 'Er. Rajesh Mishra (Sub-Divisional Officer)',
    phone: '+91 121 2640101 (Ext 15)',
    activeIssues: 8,
    resolvedIssues: 184,
    slaRate: '3-5 Working Days',
    performanceScore: 89,
    icon: '🚧'
  },
  {
    name: 'Cantonment Security & Safety Force',
    category: 'Safety',
    lead: 'Capt. Sandeep Thapar (Retd.) (Security Chief)',
    phone: '+91 121 2645112',
    activeIssues: 3,
    resolvedIssues: 92,
    slaRate: 'Instant / 4 Hours',
    performanceScore: 98,
    icon: '🛡️'
  },
  {
    name: 'Water Supply & Streetlights Unit',
    category: 'Utilities',
    lead: 'Shri Manoj Chawla (Junior Engineer)',
    phone: '+91 121 2640101 (Ext 18)',
    activeIssues: 6,
    resolvedIssues: 219,
    slaRate: '24-48 Hours',
    performanceScore: 92,
    icon: '💡'
  },
  {
    name: 'Horticulture & Green Cantonment',
    category: 'Environment',
    lead: 'Smt. Anjali Sharma (Forest Ranger)',
    phone: '+91 121 2641104',
    activeIssues: 4,
    resolvedIssues: 105,
    slaRate: '2 Working Days',
    performanceScore: 94,
    icon: '🌲'
  }
];

export default function DepartmentsTab() {
  return (
    <div className="space-y-6">
      
      {/* Overview Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 text-xl font-bold shrink-0">
            🏢
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Departments</span>
            <span className="block text-xl font-black text-slate-800">5 Divisions</span>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 text-xl font-bold shrink-0">
            📊
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Average SLA Resolution</span>
            <span className="block text-xl font-black text-slate-800">93.8% Verified</span>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 text-xl font-bold shrink-0">
            ⚡
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Patrol Staff</span>
            <span className="block text-xl font-black text-slate-800">24 Crew Members</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Building2 className="w-5 h-5 text-emerald-600" />
          Cantonment Executive Divisions & SLAs
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CANTONMENT_DEPARTMENTS.map((dept) => {
            return (
              <div
                key={dept.name}
                className="bg-white border border-slate-100 rounded-xl p-5 hover:border-emerald-600/30 hover:shadow-md transition-all duration-200 space-y-4 relative overflow-hidden"
              >
                {/* Visual badge top corner */}
                <div className="absolute right-3 top-3 text-3xl opacity-20 pointer-events-none">
                  {dept.icon}
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl mt-0.5">{dept.icon}</span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{dept.name}</h4>
                    <span className="inline-block text-[9px] bg-slate-100 text-slate-600 font-bold uppercase tracking-wider px-2 py-0.5 rounded mt-1">
                      {dept.category} Area
                    </span>
                  </div>
                </div>

                {/* Team Lead & Contact Info */}
                <div className="space-y-1.5 border-t border-slate-50 pt-3">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <User2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-semibold">{dept.lead}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <PhoneCall className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-mono">{dept.phone}</span>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-lg text-center">
                  <div>
                    <span className="block text-xs font-semibold text-slate-400">Target SLA Response</span>
                    <span className="block text-xs font-bold text-emerald-800 mt-0.5">{dept.slaRate}</span>
                  </div>
                  <div className="border-l border-slate-200">
                    <span className="block text-xs font-semibold text-slate-400">Total Solved</span>
                    <span className="block text-xs font-bold text-slate-800 mt-0.5">{dept.resolvedIssues} Resolved</span>
                  </div>
                </div>

                {/* Efficiency slider progress */}
                <div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500 mb-1">
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-emerald-500" /> Department Efficiency
                    </span>
                    <span>{dept.performanceScore}% Score</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        dept.performanceScore >= 95 ? 'bg-emerald-500' : dept.performanceScore >= 90 ? 'bg-indigo-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${dept.performanceScore}%` }}
                    />
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
