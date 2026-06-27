import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  ShieldAlert, 
  Search, 
  SlidersHorizontal, 
  Inbox, 
  ArrowUp, 
  MessageSquare, 
  User, 
  FileText, 
  Calendar, 
  AlertCircle, 
  Mail, 
  Check, 
  Bookmark,
  Building,
  Activity,
  Send
} from 'lucide-react';
import { Report, ReportCategory, ReportStatus } from '../types';

interface OfficialControlTabProps {
  reports: Report[];
  supportMessages: any[];
  onAdvanceStatus: (reportId: string, newStatus: ReportStatus, commentText?: string) => Promise<void>;
  onUpdateDeskMessageStatus: (messageId: string, status: string) => Promise<void>;
}

export default function OfficialControlTab({
  reports,
  supportMessages,
  onAdvanceStatus,
  onUpdateDeskMessageStatus
}: OfficialControlTabProps) {
  // Tabs within Official Control
  const [adminTab, setAdminTab] = useState<'issues' | 'desk'>('issues');

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState<ReportCategory | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<ReportStatus | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  // Status Action state
  const [actionComment, setActionComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Derived selected report
  const selectedReport = reports.find(r => r.id === selectedReportId) || null;

  // Filter issues
  const filteredReports = reports.filter(report => {
    const categoryMatch = selectedCategory === 'All' || report.category === selectedCategory;
    const statusMatch = selectedStatus === 'All' || report.status === selectedStatus;
    const searchMatch = searchQuery === '' || 
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.locationName.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && statusMatch && searchMatch;
  });

  const handleStatusChange = async (status: ReportStatus) => {
    if (!selectedReport) return;
    setIsSubmitting(true);
    setSuccessMessage(null);
    try {
      await onAdvanceStatus(selectedReport.id, status, actionComment.trim() || undefined);
      setSuccessMessage(`Successfully updated status to "${status}"!`);
      setActionComment('');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (isoStr: string) => {
    if (!isoStr) return 'N/A';
    const d = new Date(isoStr);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6" id="official-control-tab">
      
      {/* Overview stats header banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1 z-10">
          <div className="inline-flex items-center gap-2 bg-emerald-950 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-800/50">
            <Activity className="w-3.5 h-3.5" />
            Live Command & SLA Operations Desk
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">Cantonment Official Hub</h2>
          <p className="text-xs text-slate-400">Review real-time citizen-lodged grievances, approve resolved claims, and process official inquiries from the Board Office.</p>
        </div>
        <div className="flex flex-wrap gap-3 z-10 shrink-0">
          <div className="bg-slate-800/60 border border-slate-700/50 p-3 rounded-xl min-w-[100px]">
            <span className="block text-2xl font-black text-amber-400">{reports.filter(r => r.status === 'Open').length}</span>
            <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-0.5">Open Issues</span>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/50 p-3 rounded-xl min-w-[100px]">
            <span className="block text-2xl font-black text-blue-400">{reports.filter(r => r.status === 'In Progress').length}</span>
            <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-0.5">In Progress</span>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/50 p-3 rounded-xl min-w-[100px]">
            <span className="block text-2xl font-black text-emerald-400">{reports.filter(r => r.status === 'Resolved').length}</span>
            <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-0.5">Resolved</span>
          </div>
        </div>
      </div>

      {/* Navigation sub-tabs */}
      <div className="flex border-b border-slate-200 gap-4">
        <button
          onClick={() => setAdminTab('issues')}
          className={`pb-3 text-xs font-extrabold uppercase tracking-wider transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
            adminTab === 'issues'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="admin-issues-tab"
        >
          <FileText className="w-4 h-4" />
          Citizen Complaint Auditing ({reports.length})
        </button>

        <button
          onClick={() => setAdminTab('desk')}
          className={`pb-3 text-xs font-extrabold uppercase tracking-wider transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
            adminTab === 'desk'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="admin-desk-tab"
        >
          <Inbox className="w-4 h-4" />
          Board Office Desk Inbox ({supportMessages.length})
        </button>
      </div>

      {/* ADMIN SUB-TAB 1: Grievance Auditing */}
      {adminTab === 'issues' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left list pane (Cols: 7) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Filters */}
            <div className="bg-white border border-slate-150 p-4 rounded-xl shadow-xs space-y-3.5">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search live reports to audit..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 p-2.5 pl-9 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium text-slate-800"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                {/* Category select */}
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-bold">Category:</span>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as any)}
                    className="bg-slate-50 border border-slate-200 rounded p-1.5 font-bold text-slate-700 text-xs focus:outline-none"
                  >
                    <option value="All">All Categories</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Sanitation">Sanitation</option>
                    <option value="Safety">Safety</option>
                    <option value="Utilities">Utilities</option>
                    <option value="Environment">Environment</option>
                  </select>
                </div>

                {/* Status select */}
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-bold">Status:</span>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value as any)}
                    className="bg-slate-50 border border-slate-200 rounded p-1.5 font-bold text-slate-700 text-xs focus:outline-none"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>
            </div>

            {/* List Feed */}
            <div className="space-y-2 max-h-[550px] overflow-y-auto pr-1">
              {filteredReports.map((report) => {
                const isSelected = selectedReportId === report.id;
                return (
                  <div
                    key={report.id}
                    onClick={() => setSelectedReportId(report.id)}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-emerald-50/55 border-emerald-500 ring-1 ring-emerald-200'
                        : 'bg-white hover:bg-slate-50 border-slate-100 shadow-2xs'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                          {report.category}
                        </span>
                        {report.status === 'Resolved' && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-green-50 text-emerald-700 border border-green-100 flex items-center gap-0.5">
                            <CheckCircle2 className="w-2.5 h-2.5" /> Resolved
                          </span>
                        )}
                        {report.status === 'In Progress' && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100 flex items-center gap-0.5">
                            <Clock className="w-2.5 h-2.5 animate-spin" /> In Progress
                          </span>
                        )}
                        {report.status === 'Open' && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-50 text-slate-500 border border-slate-200 flex items-center gap-0.5">
                            <ShieldAlert className="w-2.5 h-2.5" /> Open
                          </span>
                        )}
                      </div>
                      <h4 className="text-xs font-extrabold text-slate-900 truncate leading-snug">{report.title}</h4>
                      <p className="text-[10px] text-slate-400 font-medium truncate mt-0.5">{report.locationName}</p>
                    </div>

                    <div className="shrink-0 flex items-center gap-2 text-xs font-bold text-slate-500">
                      <span className="flex items-center gap-0.5 bg-slate-50 px-2 py-1 rounded">
                        <ArrowUp className="w-3 h-3 text-slate-400" /> {report.upvotes}
                      </span>
                    </div>
                  </div>
                );
              })}

              {filteredReports.length === 0 && (
                <div className="bg-white border border-slate-100 rounded-xl p-8 text-center text-slate-400">
                  <p className="text-sm">No issues matching your filters.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Action & Inspect Pane (Cols: 5) */}
          <div className="lg:col-span-5">
            {selectedReport ? (
              <div className="bg-white border border-slate-150 rounded-2xl p-5 shadow-xs space-y-5 text-left">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 block w-max">
                      {selectedReport.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 mt-2 leading-snug">{selectedReport.title}</h3>
                    <p className="text-[11px] text-slate-500 font-medium mt-1">📍 {selectedReport.locationName}</p>
                  </div>
                </div>

                {/* Attached Image */}
                {selectedReport.imageUrl && (
                  <div className="rounded-xl overflow-hidden border border-slate-100 bg-slate-50 h-36">
                    <img
                      src={selectedReport.imageUrl}
                      alt={selectedReport.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider">Citizen Description</label>
                  <p className="text-xs text-slate-700 bg-slate-50/50 border border-slate-100/70 rounded-lg p-2.5 leading-relaxed">
                    {selectedReport.description}
                  </p>
                </div>

                <div className="text-[10px] text-slate-400 border-t border-slate-50 pt-3 space-y-1">
                  <p><strong>Lodged by:</strong> {selectedReport.reporterName} ({selectedReport.reporterRole})</p>
                  <p><strong>Lodged date:</strong> {formatDate(selectedReport.timestamp)}</p>
                  <p><strong>Current Status:</strong> <span className="font-extrabold uppercase text-slate-700">{selectedReport.status}</span></p>
                </div>

                {/* Administrator Resolution Control */}
                <div className="border-t border-slate-100 pt-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1">
                    <span>⚙️</span> Officer SLA Resolution Desk
                  </h4>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Official Response Note</label>
                    <textarea
                      placeholder="Write administrative action message (e.g. 'PWD road crews have patched and asphalted Sector 4 road.')"
                      value={actionComment}
                      onChange={(e) => setActionComment(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[80px]"
                    />
                  </div>

                  {successMessage && (
                    <div className="p-2.5 bg-emerald-50 border border-emerald-100 text-[10px] font-extrabold text-emerald-800 rounded-lg flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600" /> {successMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => handleStatusChange('In Progress')}
                      disabled={isSubmitting || selectedReport.status === 'In Progress'}
                      className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 active:scale-95 text-white text-[11px] font-bold py-2 rounded-lg transition-all"
                    >
                      In Progress
                    </button>
                    <button
                      onClick={() => handleStatusChange('Resolved')}
                      disabled={isSubmitting || selectedReport.status === 'Resolved'}
                      className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-100 disabled:text-slate-400 active:scale-95 text-white text-[11px] font-bold py-2 rounded-lg transition-all"
                    >
                      Resolve Issue
                    </button>
                    <button
                      onClick={() => handleStatusChange('Open')}
                      disabled={isSubmitting || selectedReport.status === 'Open'}
                      className="bg-slate-600 hover:bg-slate-750 disabled:bg-slate-100 disabled:text-slate-400 active:scale-95 text-white text-[11px] font-bold py-2 rounded-lg transition-all"
                    >
                      Reopen
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-slate-100 rounded-2xl p-6 text-center py-12 flex flex-col items-center">
                <AlertCircle className="w-8 h-8 text-slate-300 mb-2 animate-pulse" />
                <h4 className="text-xs font-bold text-slate-700">Audit Grievance</h4>
                <p className="text-[10px] text-slate-400 mt-1 max-w-xs leading-normal">Select a grievance from the left sidebar feed to audit milestones, inspect evidence, and execute resolution updates.</p>
              </div>
            )}
          </div>

        </div>
      )}

      {/* ADMIN SUB-TAB 2: Board Office Desk Messages */}
      {adminTab === 'desk' && (
        <div className="space-y-4 text-left">
          <div className="bg-white border border-slate-150 p-4 rounded-xl shadow-xs">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-emerald-600" />
              Incoming Administrative Inquiries
            </h3>
            <p className="text-[10px] text-slate-400 mt-1 leading-normal">
              These are inquiries submitted by citizens through the <strong>Board Office Desk</strong>. Mark them as handled or under review to log resolution tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {supportMessages.map((msg) => {
              const dateStr = formatDate(msg.timestamp);
              return (
                <div key={msg.id} className="bg-white border border-slate-100 rounded-xl p-4 shadow-2xs flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        msg.status === 'Handled' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        msg.status === 'Under Review' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                        'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}>
                        {msg.status || 'Pending'}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono">{dateStr}</span>
                    </div>

                    <h4 className="text-xs font-extrabold text-slate-800 leading-snug line-clamp-1">{msg.subject}</h4>
                    <p className="text-[11px] text-slate-500 font-normal leading-relaxed min-h-[48px] line-clamp-3">
                      "{msg.message}"
                    </p>
                  </div>

                  <div className="border-t border-slate-50 pt-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
                    <span className="font-bold text-slate-600">👤 {msg.reporterName || 'Citizen'}</span>
                    
                    <div className="flex gap-1">
                      <button
                        onClick={() => onUpdateDeskMessageStatus(msg.id, 'Under Review')}
                        disabled={msg.status === 'Under Review'}
                        className="bg-slate-50 hover:bg-slate-100 text-[9px] font-extrabold px-1.5 py-1 rounded border border-slate-200 transition-all disabled:opacity-40"
                      >
                        Review
                      </button>
                      <button
                        onClick={() => onUpdateDeskMessageStatus(msg.id, 'Handled')}
                        disabled={msg.status === 'Handled'}
                        className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[9px] font-extrabold px-1.5 py-1 rounded border border-emerald-200 transition-all disabled:opacity-40"
                      >
                        Handle
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {supportMessages.length === 0 && (
              <div className="bg-white border border-slate-100 rounded-xl p-8 text-center text-slate-400 col-span-full">
                <p className="text-xs">No incoming Board Office Desk inquiries yet.</p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
