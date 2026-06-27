import React, { useState } from 'react';
import { X, ArrowUp, Send, CheckCircle2, AlertCircle, Clock, Shield, Award, MessageCircle, Calendar } from 'lucide-react';
import { Report, Comment, ReportStatus } from '../types';

interface ReportDetailModalProps {
  report: Report;
  onClose: () => void;
  onUpvote: () => void;
  onAddComment: (commentText: string, authorRole: 'Resident' | 'Volunteer' | 'Official') => void;
  onAdvanceStatus?: (newStatus: ReportStatus, commentText?: string) => void;
}

export default function ReportDetailModal({
  report,
  onClose,
  onUpvote,
  onAddComment,
  onAdvanceStatus
}: ReportDetailModalProps) {
  const [newComment, setNewComment] = useState('');
  const [commentRole, setCommentRole] = useState<'Resident' | 'Volunteer' | 'Official'>('Resident');
  const [showOfficialActionPanel, setShowOfficialActionPanel] = useState(false);
  const [actionComment, setActionComment] = useState('');

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onAddComment(newComment.trim(), commentRole);
    setNewComment('');
  };

  const handleAdvanceStatusAction = (status: ReportStatus) => {
    if (onAdvanceStatus) {
      onAdvanceStatus(status, actionComment.trim() || undefined);
      setActionComment('');
      setShowOfficialActionPanel(false);
    }
  };

  const formatDate = (isoStr: string) => {
    if (!isoStr) return 'Pending...';
    const d = new Date(isoStr);
    return d.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm h-full flex flex-col">
      {/* Header */}
      <div className="bg-slate-50 px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="min-w-0">
          <span className="text-[10px] uppercase font-extrabold tracking-widest text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
            Issue Timeline & Chat
          </span>
          <h2 className="text-base font-bold text-slate-800 truncate mt-1">
            {report.title}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1.5 rounded-lg transition-colors md:hidden"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Body (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* Banner Image */}
        {report.imageUrl && (
          <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden border border-slate-100 bg-slate-50">
            <img
              src={report.imageUrl}
              alt={report.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Dark gradient shadow */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-3 left-3 text-xs font-semibold text-white bg-slate-900/70 backdrop-blur-md px-2.5 py-1 rounded-md flex items-center gap-1.5">
              <span>📍</span> {report.locationName}
            </span>
          </div>
        )}

        {/* Info Box */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100/60">
          <p className="text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-line">
            {report.description}
          </p>
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <img src={report.reporterAvatar} alt={report.reporterName} className="w-6 h-6 rounded-full object-cover" />
              <span>Reported by <strong className="text-slate-700">{report.reporterName}</strong> ({report.reporterRole})</span>
            </div>
            <span>Filed {formatDate(report.timestamp)}</span>
          </div>
        </div>

        {/* Upvote Call to Action */}
        <div className="flex items-center justify-between bg-emerald-50/40 border border-emerald-100/50 p-3.5 rounded-xl">
          <div>
            <h4 className="text-sm font-bold text-slate-800">Do you experience this too?</h4>
            <p className="text-xs text-slate-500 mt-0.5">Upvote to signal priority to municipal officers.</p>
          </div>
          <button
            onClick={onUpvote}
            className={`flex items-center gap-2 py-2 px-4 rounded-xl text-sm font-bold transition-all shadow-sm ${
              report.hasUpvoted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 active:scale-95'
            }`}
          >
            <ArrowUp className={`w-4 h-4 ${report.hasUpvoted ? 'animate-bounce' : ''}`} />
            <span>{report.upvotes} {report.hasUpvoted ? 'Upvoted' : 'Upvote'}</span>
          </button>
        </div>

        {/* Progress Stepper Section */}
        <div>
          <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-600" />
            Official Resolution Stepper
          </h3>
          <div className="relative pl-6 space-y-6 border-l-2 border-slate-200">
            {report.timeline.map((milestone, idx) => {
              const isCompleted = milestone.isCompleted;
              const isLastCompleted = isCompleted && (idx === report.timeline.length - 1 || !report.timeline[idx + 1]?.isCompleted);

              return (
                <div key={idx} className="relative">
                  {/* Stepper Node Icon */}
                  <span className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    isCompleted
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-slate-300 text-slate-400'
                  } ${isLastCompleted ? 'ring-4 ring-emerald-100 animate-pulse' : ''}`}>
                    {isCompleted && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className={`text-sm font-bold ${isCompleted ? 'text-slate-800' : 'text-slate-400'}`}>
                        {milestone.title}
                      </h4>
                      {milestone.timestamp && (
                        <span className="text-[10px] font-medium text-slate-400">
                          {formatDate(milestone.timestamp)}
                        </span>
                      )}
                    </div>
                    <p className={`text-xs mt-1 ${isCompleted ? 'text-slate-500' : 'text-slate-400'}`}>
                      {milestone.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Official Response block */}
        {report.officialResponse ? (
          <div className="bg-slate-50 border-l-4 border-emerald-600 p-4 rounded-r-xl relative overflow-hidden">
            <div className="absolute top-2 right-2 opacity-5 pointer-events-none">
              <Award className="w-16 h-16" />
            </div>
            <div className="flex items-center gap-2.5">
              <img
                src={report.officialResponse.responderAvatar}
                alt={report.officialResponse.responderName}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-emerald-50"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
                  {report.officialResponse.responderName}
                  <span className="inline-flex items-center text-[9px] uppercase tracking-wider font-extrabold px-1.5 bg-emerald-100 text-emerald-800 rounded">
                    Official
                  </span>
                </h4>
                <p className="text-[10px] text-slate-500 font-medium">{report.officialResponse.responderTitle}</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mt-2.5 italic">
              "{report.officialResponse.text}"
            </p>
            <p className="text-[9px] text-slate-400 text-right mt-1.5">
              Response issued {formatDate(report.officialResponse.timestamp)}
            </p>
          </div>
        ) : (
          <div className="bg-slate-50 p-4 rounded-xl border border-dashed border-slate-200 text-center text-slate-400 py-6">
            <Shield className="w-6 h-6 mx-auto text-slate-300" />
            <h4 className="text-xs font-semibold mt-2 text-slate-600">Awaiting Official Acknowledgment</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">District authorities usually respond within 48 business hours.</p>
          </div>
        )}

        {/* Administrator Quick Simulation Actions */}
        {onAdvanceStatus && (
          <div className="border-t border-slate-100 pt-4">
            <button
              onClick={() => setShowOfficialActionPanel(!showOfficialActionPanel)}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all"
            >
              🛠️ {showOfficialActionPanel ? 'Hide Officer Tools' : 'Officer Tools: Advance Resolution Status'}
            </button>

            {showOfficialActionPanel && (
              <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 mt-3 space-y-3">
                <p className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">Simulate Civil Officer Duty</p>
                
                <textarea
                  placeholder="Provide an official update text (e.g., 'Maintenance crew is wrapping up...')"
                  value={actionComment}
                  onChange={(e) => setActionComment(e.target.value)}
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[60px]"
                />

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleAdvanceStatusAction('In Progress')}
                    disabled={report.status === 'In Progress'}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-1.5 px-3 rounded-md transition-all disabled:opacity-40"
                  >
                    Mark "In Progress"
                  </button>
                  <button
                    onClick={() => handleAdvanceStatusAction('Resolved')}
                    disabled={report.status === 'Resolved'}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-1.5 px-3 rounded-md transition-all disabled:opacity-40"
                  >
                    Mark "Resolved"
                  </button>
                  <button
                    onClick={() => handleAdvanceStatusAction('Open')}
                    disabled={report.status === 'Open'}
                    className="bg-slate-600 hover:bg-slate-700 text-white font-bold text-xs py-1.5 px-3 rounded-md transition-all disabled:opacity-40"
                  >
                    Reopen "Open"
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Comments Feed */}
        <div className="space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            Resident Chat & Debates ({report.comments.length})
          </h3>

          <div className="space-y-3">
            {report.comments.map((comment) => (
              <div key={comment.id} className="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={comment.authorAvatar}
                      alt={comment.authorName}
                      className="w-6 h-6 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-800 block leading-tight">
                        {comment.authorName}
                      </span>
                      <span className={`text-[9px] uppercase tracking-wider font-semibold ${
                        comment.authorRole === 'Official' ? 'text-emerald-700' :
                        comment.authorRole === 'Volunteer' ? 'text-blue-700' :
                        'text-slate-500'
                      }`}>
                        {comment.authorRole}
                      </span>
                    </div>
                  </div>
                  <span className="text-[9px] text-slate-400">
                    {formatDate(comment.timestamp)}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-2 font-normal leading-relaxed">
                  {comment.text}
                </p>
              </div>
            ))}

            {report.comments.length === 0 && (
              <p className="text-xs text-slate-400 italic text-center py-4">No comments yet. Start the conversation!</p>
            )}
          </div>
        </div>

      </div>

      {/* Footer commenting box */}
      <div className="p-3 border-t border-slate-100 bg-slate-50">
        <form onSubmit={handlePostComment} className="space-y-2">
          {/* Persona selector (to allow simulating different viewpoints) */}
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-slate-400 font-semibold">Post comment as:</span>
            <div className="flex gap-2">
              {(['Resident', 'Volunteer', 'Official'] as const).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setCommentRole(role)}
                  className={`px-2 py-0.5 rounded font-bold transition-all ${
                    commentRole === role
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder={`Write a comment as a ${commentRole}...`}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 text-xs p-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
            />
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white p-2.5 rounded-lg flex items-center justify-center transition-all shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
