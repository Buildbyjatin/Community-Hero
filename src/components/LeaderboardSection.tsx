import React from 'react';
import { LeaderboardUser } from '../types';
import { Trophy, Medal, Award, Flame, ThumbsUp } from 'lucide-react';

interface LeaderboardSectionProps {
  users: LeaderboardUser[];
}

export default function LeaderboardSection({ users }: LeaderboardSectionProps) {
  // Sorting users by points descending just in case
  const sortedUsers = [...users].sort((a, b) => b.points - a.points);

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 0:
        return <Trophy className="w-5 h-5 text-amber-500" />;
      case 1:
        return <Medal className="w-5 h-5 text-slate-400" />;
      case 2:
        return <Award className="w-5 h-5 text-amber-700" />;
      default:
        return <Flame className="w-4 h-4 text-slate-300" />;
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 tracking-tight">
            Community Honor Roll
          </h3>
          <p className="text-xs text-slate-400">Volunteers earning points for verified reporting and resolution help.</p>
        </div>
        <ThumbsUp className="w-4 h-4 text-slate-400" />
      </div>

      <div className="divide-y divide-slate-50">
        {sortedUsers.map((user, idx) => (
          <div key={user.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
            {/* Rank + Avatar + Name block */}
            <div className="flex items-center gap-3">
              <div className="w-6 flex items-center justify-center font-bold text-xs text-slate-500">
                {getRankBadge(idx) || (idx + 1)}
              </div>
              
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-slate-50"
                referrerPolicy="no-referrer"
              />
              
              <div>
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  {user.name}
                  {idx === 0 && (
                    <span className="bg-amber-100 text-amber-800 text-[9px] px-1.5 py-0.2 rounded font-extrabold uppercase">
                      #1 Hero
                    </span>
                  )}
                </h4>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                  <span>{user.badge}</span>
                  <span>•</span>
                  <span>{user.role}</span>
                </div>
              </div>
            </div>

            {/* Points & Stats info */}
            <div className="text-right">
              <span className="text-xs font-extrabold text-emerald-700 block">
                {user.points} XP
              </span>
              <span className="text-[10px] text-slate-400">
                {user.reportsResolved} resolved / {user.reportsFiled} filed
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
