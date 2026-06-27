import React, { useState, useMemo, useEffect } from 'react';
import { db } from './firebase';
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  doc,
  query,
  orderBy,
  arrayUnion
} from 'firebase/firestore';
import { 
  Compass, 
  Plus, 
  Map, 
  Search, 
  FileText, 
  SlidersHorizontal, 
  Award, 
  Flame, 
  X,
  Sparkles,
  UserCheck,
  BarChart3,
  User,
  Building2,
  Settings,
  HelpCircle,
  ChevronDown,
  LayoutDashboard,
  LogOut
} from 'lucide-react';
import { 
  Report, 
  ReportCategory, 
  ReportStatus, 
  Comment, 
  ProgressMilestone 
} from './types';
import { 
  SEED_REPORTS, 
  SEED_ANNOUNCEMENTS, 
  SEED_LEADERBOARD, 
  SEED_STATS 
} from './data';
import CivicMap from './components/CivicMap';
import ReportCard from './components/ReportCard';
import ReportDetailModal from './components/ReportDetailModal';
import NewReportModal from './components/NewReportModal';
import AnalyticsSection from './components/AnalyticsSection';
import LeaderboardSection from './components/LeaderboardSection';
import AnnouncementsBoard from './components/AnnouncementsBoard';
import CivicChatbot from './components/CivicChatbot';

// New Modular Tabs
import CivicDashboardTab from './components/CivicDashboardTab';
import MyProfileTab from './components/MyProfileTab';
import DepartmentsTab from './components/DepartmentsTab';
import SettingsTab from './components/SettingsTab';
import SupportTab from './components/SupportTab';
import PredictiveInsights from './components/PredictiveInsights';

// Authentic Glassmorphic Landing page with Mobile OTP
import GlassAuthLanding from './components/GlassAuthLanding';
import OfficialControlTab from './components/OfficialControlTab';

export default function App() {
  // Session State
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Core Application States
  const [reports, setReports] = useState<Report[]>([]);
  const [announcements, setAnnouncements] = useState(SEED_ANNOUNCEMENTS);
  const [leaderboard, setLeaderboard] = useState(SEED_LEADERBOARD);
  const [stats, setStats] = useState(SEED_STATS);
  const [supportMessages, setSupportMessages] = useState<any[]>([]);
  
  // Interaction & UI States
  const [activeTab, setActiveTab] = useState<'map-feed' | 'dashboard' | 'profile' | 'departments' | 'settings' | 'support' | 'insights' | 'admin'>('map-feed');
  const [dashboardDropdownOpen, setDashboardDropdownOpen] = useState(false);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [showNewReportModal, setShowNewReportModal] = useState(false);
  const [prefilledCoords, setPrefilledCoords] = useState<{ lat: number; lng: number; locationName: string } | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<ReportCategory | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<ReportStatus | 'All'>('All');
  const [sortBy, setSortBy] = useState<'popular' | 'newest'>('popular');
  const [searchQuery, setSearchQuery] = useState('');

  // Active Logged User State (Simulated logged in user profile)
  const [userProfile, setUserProfile] = useState({
    name: 'Meera Deshmukh',
    role: 'Resident' as const,
    points: 350,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    badge: 'Vigilant Neighbor'
  });

  // Track viewport width for smart responsive rendering
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Real-time Support Messages Sync
  useEffect(() => {
    if (isLoggedIn) {
      const q = query(collection(db, 'support_messages'), orderBy('timestamp', 'desc'));
      const unsub = onSnapshot(q, (snap) => {
        const fetched = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setSupportMessages(fetched);
      });
      return () => unsub();
    }
  }, [isLoggedIn]);

  // ─── Firestore real-time listener ───────────────────────────────────────────
  useEffect(() => {
    const q = query(collection(db, 'reports'), orderBy('timestamp', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      const fetched = snap.docs.map(d => ({ id: d.id, ...d.data() } as Report));
      setReports(fetched);

      // Recompute stats from live data
      const total = fetched.length;
      const resolved = fetched.filter(r => r.status === 'Resolved').length;
      const inProgress = fetched.filter(r => r.status === 'In Progress').length;
      const open = fetched.filter(r => r.status === 'Open').length;
      const healthScore = total > 0 ? Math.max(60, Math.min(98, Math.round((resolved / total) * 100) + 15)) : 72;
      setStats({ civicHealthScore: healthScore, totalIssues: total, resolvedIssues: resolved, inProgressIssues: inProgress, openIssues: open, averageTurnaroundHours: 36 });

      // Auto-select first report if none selected
      if (fetched.length > 0) {
        setSelectedReportId(prev => prev ?? fetched[0].id);
      }
    });
    return () => unsub();
  }, []);

  // Recompute leaderboard dynamically whenever reports or user profile changes
  useEffect(() => {
    // 1. Calculate how many reports are filed and resolved by each leaderboard user
    const updatedLeaderboard = SEED_LEADERBOARD.map(user => {
      const isCurrentUser = user.name === userProfile.name;
      
      const userReports = reports.filter(r => r.reporterName === user.name);
      const reportsFiled = userReports.length;
      const reportsResolved = userReports.filter(r => r.status === 'Resolved').length;

      // For the current user or Meera Deshmukh, we want to reflect the absolute correct counts from Firestore.
      // For other seeded users, let's keep their seed count as a minimum so they still look like top heroes,
      // but let them grow if they have more in the DB.
      const finalFiled = (isCurrentUser || user.name === 'Meera Deshmukh') ? reportsFiled : Math.max(user.reportsFiled, reportsFiled);
      const finalResolved = (isCurrentUser || user.name === 'Meera Deshmukh') ? reportsResolved : Math.min(finalFiled, Math.max(user.reportsResolved, reportsResolved));

      // Calculate points: base + 50 points per filed, 100 points per resolved
      const points = (user.name === 'Meera Deshmukh' || isCurrentUser)
        ? (100 + finalFiled * 50 + finalResolved * 100)
        : user.points;

      return {
        ...user,
        reportsFiled: finalFiled,
        reportsResolved: finalResolved,
        points
      };
    });

    // 2. Also check if the current user is NOT in SEED_LEADERBOARD. If not, add them dynamically to the leaderboard!
    const isUserInSeed = SEED_LEADERBOARD.some(u => u.name === userProfile.name);
    if (!isUserInSeed && userProfile.name) {
      const userReports = reports.filter(r => r.reporterName === userProfile.name);
      const reportsFiled = userReports.length;
      const reportsResolved = userReports.filter(r => r.status === 'Resolved').length;
      const points = 100 + reportsFiled * 50 + reportsResolved * 100;

      updatedLeaderboard.push({
        id: 'user-current',
        name: userProfile.name,
        avatar: userProfile.avatar,
        role: userProfile.role as any,
        points: points,
        reportsFiled: reportsFiled,
        reportsResolved: reportsResolved,
        badge: userProfile.badge
      });
    }

    setLeaderboard(updatedLeaderboard);

    // Also update current userProfile points to match their computed leaderboard points
    const matchedUser = updatedLeaderboard.find(u => u.name === userProfile.name);
    if (matchedUser && matchedUser.points !== userProfile.points) {
      setUserProfile(prev => ({ ...prev, points: matchedUser.points }));
    }
  }, [reports, userProfile.name, userProfile.avatar, userProfile.role, userProfile.badge]);
  // ────────────────────────────────────────────────────────────────────────────

  // Derived selected report
  const selectedReport = useMemo(() => {
    return reports.find(r => r.id === selectedReportId) || null;
  }, [reports, selectedReportId]);

  // Handle GIS coordinate selection from map click
  const handleInitiateReportAtCoords = (lat: number, lng: number, locationName: string) => {
    setPrefilledCoords({ lat, lng, locationName });
    setShowNewReportModal(true);
  };

  // Upvote Report Action → persist to Firestore
  const handleUpvote = async (reportId: string) => {
    const report = reports.find(r => r.id === reportId);
    if (!report) return;
    const newHasUpvoted = !report.hasUpvoted;
    const change = newHasUpvoted ? 1 : -1;
    try {
      await updateDoc(doc(db, 'reports', reportId), {
        upvotes: report.upvotes + change,
        hasUpvoted: newHasUpvoted
      });
    } catch (err) {
      console.error('Upvote failed:', err);
    }
    if (newHasUpvoted) {
      setUserProfile(profile => ({ ...profile, points: profile.points + 10 }));
      setLeaderboard(board => board.map(u => u.name === userProfile.name ? { ...u, points: u.points + 10 } : u));
    }
  };

  // Create Report Submission → Firestore + n8n alert
  const handleCreateReport = async (reportData: {
    title: string;
    description: string;
    category: ReportCategory;
    locationName: string;
    latitude: number;
    longitude: number;
    imageUrl?: string;
  }) => {
    const timestamp = new Date().toISOString();

    const newReport = {
      title: reportData.title,
      description: reportData.description,
      category: reportData.category,
      status: 'Open' as ReportStatus,
      locationName: reportData.locationName,
      latitude: reportData.latitude,
      longitude: reportData.longitude,
      imageUrl: reportData.imageUrl || null,
      upvotes: 1,
      hasUpvoted: true,
      reporterName: userProfile.name,
      reporterAvatar: userProfile.avatar,
      reporterRole: userProfile.role,
      timestamp,
      comments: [],
      timeline: [
        { status: 'Logged', title: 'Issue Lodged', description: `Logged by ${userProfile.name}.`, timestamp, isCompleted: true },
        { status: 'In Progress', title: 'Officer Dispatch Scheduled', description: 'Awaiting inspector routing allocation.', timestamp: '', isCompleted: false },
        { status: 'Resolved', title: 'Final Action Report Issued', description: 'Awaiting technician team signoff.', timestamp: '', isCompleted: false }
      ]
    };

    try {
      // 1. Save to Firestore (onSnapshot will update UI automatically)
      const docRef = await addDoc(collection(db, 'reports'), newReport);

      // 2. Trigger n8n department alert webhook (fire-and-forget)
      fetch('http://localhost:5678/webhook/report-issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: docRef.id, ...newReport })
      }).catch(err => console.warn('n8n webhook failed (non-critical):', err));

      setSelectedReportId(docRef.id);
    } catch (err) {
      console.error('Failed to save report:', err);
      alert('Could not save report. Check Firestore connection.');
    }

    // Grant XP
    setUserProfile(profile => ({ ...profile, points: profile.points + 50 }));
    setLeaderboard(board => board.map(u => u.name === userProfile.name ? { ...u, points: u.points + 50, reportsFiled: u.reportsFiled + 1 } : u));

    setShowNewReportModal(false);
    setPrefilledCoords(null);
  };

  // Add Comment → persist to Firestore
  const handleAddComment = async (reportId: string, text: string, role: 'Resident' | 'Volunteer' | 'Official') => {
    const timestamp = new Date().toISOString();
    const commentId = `comm-${Date.now()}`;
    let authorName = userProfile.name;
    let authorAvatar = userProfile.avatar;
    if (role === 'Volunteer') { authorName = 'Anjali Gupta'; authorAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'; }
    else if (role === 'Official') { authorName = 'J.P. Yadav'; authorAvatar = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'; }

    const commentObj: Comment = { id: commentId, authorName, authorAvatar, authorRole: role, text, timestamp };
    try {
      await updateDoc(doc(db, 'reports', reportId), { comments: arrayUnion(commentObj) });
    } catch (err) { console.error('Comment failed:', err); }

    if (authorName === userProfile.name) {
      setUserProfile(p => ({ ...p, points: p.points + 15 }));
      setLeaderboard(board => board.map(u => u.name === userProfile.name ? { ...u, points: u.points + 15 } : u));
    }
  };

  // Status Advance → persist to Firestore
  const handleAdvanceStatus = async (reportId: string, newStatus: ReportStatus, commentText?: string) => {
    const timestamp = new Date().toISOString();
    const report = reports.find(r => r.id === reportId);
    if (!report) return;

    const updatedTimeline = report.timeline.map((milestone) => {
      if (milestone.status === newStatus) return { ...milestone, isCompleted: true, timestamp, description: commentText || milestone.description };
      if (newStatus === 'Open' && (milestone.status === 'In Progress' || milestone.status === 'Resolved')) return { ...milestone, isCompleted: false, timestamp: '' };
      if (newStatus === 'In Progress' && milestone.status === 'Resolved') return { ...milestone, isCompleted: false, timestamp: '' };
      if (newStatus === 'In Progress' && milestone.status === 'Logged') return { ...milestone, isCompleted: true };
      if (newStatus === 'Resolved' && (milestone.status === 'Logged' || milestone.status === 'In Progress')) return { ...milestone, isCompleted: true, timestamp: milestone.timestamp || timestamp };
      return milestone;
    });

    const officialResponse = (newStatus === 'Resolved' || newStatus === 'In Progress') ? {
      responderName: 'Suresh Kumar', responderTitle: 'District Admin Lead',
      responderAvatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150',
      text: commentText || (newStatus === 'Resolved' ? 'Status updated to RESOLVED. Maintenance completed.' : 'Status updated to IN PROGRESS. Crew scheduled.'),
      timestamp
    } : report.officialResponse;

    try {
      await updateDoc(doc(db, 'reports', reportId), {
        status: newStatus,
        timeline: updatedTimeline,
        ...(officialResponse ? { officialResponse } : {})
      });
    } catch (err) { console.error('Status update failed:', err); }
  };

  // Submit support desk message to Firestore
  const handleSubmitDeskMessage = async (subject: string, message: string) => {
    try {
      await addDoc(collection(db, 'support_messages'), {
        subject,
        message,
        reporterName: userProfile.name,
        reporterRole: userProfile.role,
        timestamp: new Date().toISOString(),
        status: 'Pending'
      });
    } catch (err) {
      console.error('Failed to submit support desk message:', err);
    }
  };

  // Update support desk message status in Firestore
  const handleUpdateDeskMessageStatus = async (messageId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'support_messages', messageId), { status });
    } catch (err) {
      console.error('Failed to update desk message status:', err);
    }
  };

  // Profile and Reset handlers
  const handleUpdateProfile = (updates: Partial<typeof userProfile>) => {
    setUserProfile(prev => {
      const next = { ...prev, ...updates };
      setLeaderboard(board => board.map(u => u.name === prev.name ? { ...u, name: next.name, avatar: next.avatar } : u));
      return next;
    });
  };

  const handleResetData = () => {
    setReports(SEED_REPORTS);
    setStats(SEED_STATS);
    setLeaderboard(SEED_LEADERBOARD);
    setAnnouncements(SEED_ANNOUNCEMENTS);
    setActiveTab('map-feed');
  };

  // Filter and Sort Computation
  const filteredReports = useMemo(() => {
    return reports
      .filter(report => {
        const categoryMatch = selectedCategory === 'All' || report.category === selectedCategory;
        const statusMatch = selectedStatus === 'All' || report.status === selectedStatus;
        const searchMatch = searchQuery === '' || 
          report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.locationName.toLowerCase().includes(searchQuery.toLowerCase());
        return categoryMatch && statusMatch && searchMatch;
      })
      .sort((a, b) => {
        if (sortBy === 'popular') {
          return b.upvotes - a.upvotes;
        } else {
          return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
        }
      });
  }, [reports, selectedCategory, selectedStatus, sortBy, searchQuery]);

  if (!isLoggedIn) {
    return (
      <GlassAuthLanding 
        onLoginSuccess={(user) => {
          setUserProfile(user);
          setIsLoggedIn(true);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-brand-surface font-sans antialiased text-brand-on-surface">
      
      {/* Platform Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-200">
              <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
            </span>
            <div>
              <span className="text-base font-extrabold tracking-tight text-slate-900 block leading-tight">
                Community Hero
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Civic Action Portal
              </span>
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-4">
            
            {/* Live active user indicator */}
            <div className="hidden sm:flex items-center gap-2.5 bg-slate-50 border border-slate-100 p-1.5 pr-3.5 rounded-full">
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-7 h-7 rounded-full object-cover ring-2 ring-emerald-100"
                referrerPolicy="no-referrer"
              />
              <div className="text-left">
                <span className="text-xs font-bold text-slate-800 block leading-tight">
                  {userProfile.name}
                </span>
                <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-widest flex items-center gap-1">
                  <Award className="w-3 h-3 text-amber-500 fill-amber-500" />
                  {userProfile.points} XP • {userProfile.badge}
                </span>
              </div>
            </div>

            {/* Logout icon button */}
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to sign out?')) {
                  setIsLoggedIn(false);
                }
              }}
              title="Sign Out"
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-50 border border-transparent hover:border-slate-100 rounded-xl transition-all cursor-pointer flex items-center justify-center shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>

            {/* Quick Action filing button */}
            <button
              onClick={() => {
                setPrefilledCoords(null);
                setShowNewReportModal(true);
              }}
              className="bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-100 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              File Local Issue
            </button>

          </div>
        </div>
      </header>

      {/* Sub-Header Tabs */}
      <div className="bg-slate-900 text-slate-300 border-t border-slate-800 shadow-sm sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start gap-1 overflow-visible h-12 scrollbar-none text-xs font-bold uppercase tracking-wider">
            <button
              onClick={() => {
                setActiveTab('map-feed');
                setDashboardDropdownOpen(false);
              }}
              className={`flex items-center gap-2 h-full px-4 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'map-feed'
                  ? 'border-emerald-500 text-white bg-slate-800/50'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Map className="w-4 h-4" />
              Live Map & Feed
            </button>

            {/* Combined Dashboard dropdown button */}
            <div className="relative h-full flex items-center">
              <button
                onClick={() => setDashboardDropdownOpen(!dashboardDropdownOpen)}
                className={`flex items-center gap-1.5 h-full px-4 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'dashboard' || activeTab === 'profile' || activeTab === 'settings' || activeTab === 'insights'
                    ? 'border-emerald-500 text-white bg-slate-800/50'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dashboardDropdownOpen ? 'rotate-180 text-emerald-400' : 'text-slate-400'}`} />
              </button>

              {dashboardDropdownOpen && (
                <>
                  {/* Invisible background overlay to handle outside click to close */}
                  <div 
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setDashboardDropdownOpen(false)}
                  />
                  
                  {/* Dropdown Menu */}
                  <div className="absolute top-[48px] left-0 mt-1 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-1.5 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                    <button
                      onClick={() => {
                        setActiveTab('dashboard');
                        setDashboardDropdownOpen(false);
                      }}
                      className={`w-full text-left flex items-center gap-2.5 px-4 py-2.5 hover:bg-slate-800 transition-colors cursor-pointer ${
                        activeTab === 'dashboard' ? 'text-emerald-400 bg-slate-800/40' : 'text-slate-300'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <div>
                        <span className="block font-bold text-xs uppercase tracking-wider">Civic Dashboard</span>
                        <span className="block text-[9px] text-slate-400 font-normal lowercase tracking-normal">Statistical views & performance</span>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('insights');
                        setDashboardDropdownOpen(false);
                      }}
                      className={`w-full text-left flex items-center gap-2.5 px-4 py-2.5 hover:bg-slate-800 transition-colors cursor-pointer border-t border-slate-800/60 ${
                        activeTab === 'insights' ? 'text-emerald-400 bg-slate-800/40' : 'text-slate-300'
                      }`}
                    >
                      <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
                      <div>
                        <span className="block font-bold text-xs uppercase tracking-wider">Predictive Insights</span>
                        <span className="block text-[9px] text-slate-400 font-normal lowercase tracking-normal">AI risk forecasting & predictive trends</span>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('profile');
                        setDashboardDropdownOpen(false);
                      }}
                      className={`w-full text-left flex items-center gap-2.5 px-4 py-2.5 hover:bg-slate-800 transition-colors cursor-pointer border-t border-slate-800/60 ${
                        activeTab === 'profile' ? 'text-emerald-400 bg-slate-800/40' : 'text-slate-300'
                      }`}
                    >
                      <User className="w-4 h-4 text-emerald-500 shrink-0" />
                      <div>
                        <span className="block font-bold text-xs uppercase tracking-wider">My Profile & Contributions</span>
                        <span className="block text-[9px] text-slate-400 font-normal lowercase tracking-normal">My lodged issues, badges & milestones</span>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('settings');
                        setDashboardDropdownOpen(false);
                      }}
                      className={`w-full text-left flex items-center gap-2.5 px-4 py-2.5 hover:bg-slate-800 transition-colors cursor-pointer border-t border-slate-800/60 ${
                        activeTab === 'settings' ? 'text-emerald-400 bg-slate-800/40' : 'text-slate-300'
                      }`}
                    >
                      <Settings className="w-4 h-4 text-emerald-500 shrink-0" />
                      <div>
                        <span className="block font-bold text-xs uppercase tracking-wider">Settings</span>
                        <span className="block text-[9px] text-slate-400 font-normal lowercase tracking-normal">Preferences & local options</span>
                      </div>
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => {
                setActiveTab('insights');
                setDashboardDropdownOpen(false);
              }}
              className={`flex items-center gap-2 h-full px-4 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'insights'
                  ? 'border-emerald-500 text-white bg-slate-800/50'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              Predictive Insights
            </button>

            <button
              onClick={() => {
                setActiveTab('departments');
                setDashboardDropdownOpen(false);
              }}
              className={`flex items-center gap-2 h-full px-4 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'departments'
                  ? 'border-emerald-500 text-white bg-slate-800/50'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Building2 className="w-4 h-4" />
              Departments
            </button>

            <button
              onClick={() => {
                setActiveTab('support');
                setDashboardDropdownOpen(false);
              }}
              className={`flex items-center gap-2 h-full px-4 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'support'
                  ? 'border-emerald-500 text-white bg-slate-800/50'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              Support & Contact
            </button>

            {userProfile.role === 'Official' && (
              <button
                onClick={() => {
                  setActiveTab('admin');
                  setDashboardDropdownOpen(false);
                }}
                className={`flex items-center gap-2 h-full px-4 border-b-2 transition-all cursor-pointer whitespace-nowrap font-black ${
                  activeTab === 'admin'
                    ? 'border-amber-500 text-amber-200 bg-slate-800/60'
                    : 'border-transparent text-amber-400 hover:text-amber-200'
                }`}
                id="admin-official-menu-tab"
              >
                <span>🛠️</span> Official Control
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {activeTab === 'map-feed' && (
          <>
            {/* Real-time stats band */}
            <AnalyticsSection stats={stats} />

            {/* Dynamic Map GIS Visualization (Expanded layout) */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Map className="w-4 h-4 text-emerald-600" />
                    Meerut Cantt Interactive GIS Canvas
                  </h2>
                  <p className="text-xs text-slate-400">Click empty blocks on map to auto-fill location coordinates for report.</p>
                </div>
                
                {/* Tiny live alert ticker */}
                <div className="hidden md:flex items-center gap-2 bg-emerald-50 border border-emerald-100/60 py-1 px-3 rounded-full text-xs text-emerald-800 font-semibold animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  PWD Road crew dispatched to Sector 4
                </div>
              </div>
              
              <CivicMap
                reports={reports}
                selectedReportId={selectedReportId}
                onSelectReport={(id) => {
                  setSelectedReportId(id);
                  // Scroll to details on mobile
                  const element = document.getElementById('details-container');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                onInitiateReportAtCoords={handleInitiateReportAtCoords}
              />
            </div>

            {/* Interactive feed and details splitting */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* LEFT Column: Filters & Issues feed (Cols: 7) */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Filter and search card bar */}
                <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-4">
                  
                  {/* Search bar */}
                  <div className="relative">
                    <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search issues (e.g. 'pothole', 'Sector 4', 'Circular Road')..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-slate-100 p-3 pl-10 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800 font-medium"
                    />
                  </div>

                  {/* Filters categories */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                      <span className="flex items-center gap-1">
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        Filter by Department Category
                      </span>
                      {selectedCategory !== 'All' && (
                        <button onClick={() => setSelectedCategory('All')} className="text-emerald-700 hover:underline">Reset</button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(['All', 'Infrastructure', 'Sanitation', 'Safety', 'Utilities', 'Environment'] as const).map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            selectedCategory === cat
                              ? 'bg-emerald-600 text-white shadow-sm'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sorting and Status controls row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-50 text-xs">
                    
                    {/* Status selector */}
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-semibold">Status:</span>
                      <div className="flex gap-1">
                        {(['All', 'Open', 'In Progress', 'Resolved'] as const).map((status) => (
                          <button
                            key={status}
                            onClick={() => setSelectedStatus(status)}
                            className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                              selectedStatus === status
                                ? 'bg-slate-800 text-white'
                                : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Sort Order */}
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-semibold">Sort by:</span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as 'popular' | 'newest')}
                        className="bg-slate-50 border border-slate-100 rounded p-1.5 font-bold text-slate-700 text-[11px] focus:outline-none"
                      >
                        <option value="popular">Most Upvotes 🗳️</option>
                        <option value="newest">Recent Date 📅</option>
                      </select>
                    </div>

                  </div>

                </div>

                {/* Total count badge */}
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">
                  Active Complaints Feed ({filteredReports.length} issues matching)
                </p>

                {/* List Feed */}
                <div className="space-y-3 max-h-[700px] overflow-y-auto pr-1">
                  {filteredReports.map((report) => (
                    <ReportCard
                      key={report.id}
                      report={report}
                      isSelected={selectedReportId === report.id}
                      onSelect={() => setSelectedReportId(report.id)}
                      onUpvote={(e) => {
                        e.stopPropagation();
                        handleUpvote(report.id);
                      }}
                    />
                  ))}

                  {filteredReports.length === 0 && (
                    <div className="bg-white border border-slate-100 p-8 rounded-2xl text-center shadow-sm">
                      <span className="text-4xl">🔍</span>
                      <h3 className="text-sm font-bold text-slate-700 mt-2">No Matching Reports</h3>
                      <p className="text-xs text-slate-400 mt-1">Try resetting the filters or clearing your search queries.</p>
                      <button
                        onClick={() => {
                          setSelectedCategory('All');
                          setSelectedStatus('All');
                          setSearchQuery('');
                        }}
                        className="mt-4 bg-slate-800 text-white text-xs font-bold py-2 px-4 rounded-xl"
                      >
                        Reset Filters
                      </button>
                    </div>
                  )}
                </div>

              </div>

              {/* RIGHT Column: Selected Report Inspection & Broadcast cards (Cols: 5) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Active detailed viewer container */}
                <div id="details-container" className="scroll-mt-20">
                  {(!isMobile && selectedReport) ? (
                    <ReportDetailModal
                      report={selectedReport}
                      onClose={() => setSelectedReportId(null)}
                      onUpvote={() => handleUpvote(selectedReport.id)}
                      onAddComment={(text, role) => handleAddComment(selectedReport.id, text, role)}
                      onAdvanceStatus={(status, cText) => handleAdvanceStatus(selectedReport.id, status, cText)}
                    />
                  ) : !isMobile ? (
                    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm text-center py-12 flex flex-col items-center">
                      <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mb-4 animate-bounce">
                        <Compass className="w-8 h-8" />
                      </div>
                      <h3 className="text-base font-bold text-slate-800">Select an Issue to Inspect</h3>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs leading-normal">
                        Click on a reported complaint pin on the interactive GIS map or choose from the list feed to inspect the timeline, read comments, and coordinate with municipal officers.
                      </p>
                    </div>
                  ) : null}
                </div>

                {/* Official Announcement Board */}
                <AnnouncementsBoard announcements={announcements} />

                {/* Leaderboard Honors */}
                <LeaderboardSection users={leaderboard} />

              </div>

            </div>
          </>
        )}

        {activeTab === 'dashboard' && (
          <CivicDashboardTab
            stats={stats}
            reports={reports}
            leaderboard={leaderboard}
          />
        )}

        {activeTab === 'profile' && (
          <MyProfileTab
            userProfile={userProfile}
            reports={reports}
            onSelectReport={(id) => setSelectedReportId(id)}
            onChangeTab={(tab) => setActiveTab(tab as any)}
          />
        )}

        {activeTab === 'departments' && (
          <DepartmentsTab />
        )}

        {activeTab === 'settings' && (
          <SettingsTab
            userProfile={userProfile}
            onUpdateProfile={handleUpdateProfile}
            onResetData={handleResetData}
            onLogout={() => setIsLoggedIn(false)}
          />
        )}

        {activeTab === 'support' && (
          <SupportTab onSubmitDeskMessage={handleSubmitDeskMessage} />
        )}

        {activeTab === 'admin' && (
          <OfficialControlTab
            reports={reports}
            supportMessages={supportMessages}
            onAdvanceStatus={handleAdvanceStatus}
            onUpdateDeskMessageStatus={handleUpdateDeskMessageStatus}
          />
        )}

        {activeTab === 'insights' && (
          <PredictiveInsights reports={reports} />
        )}

      </main>

      {/* Floating full screen New Report submission modal popup overlay */}
      {showNewReportModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <NewReportModal
              onClose={() => {
                setShowNewReportModal(false);
                setPrefilledCoords(null);
              }}
              onSubmit={handleCreateReport}
              prefilledCoords={prefilledCoords}
            />
          </div>
        </div>
      )}

      {/* Floating full-screen detail viewer on mobile */}
      {isMobile && selectedReport && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between sticky top-0 z-10 text-white">
              <span className="text-[10px] uppercase font-black tracking-widest text-emerald-400">Complaint Inspector</span>
              <button
                onClick={() => setSelectedReportId(null)}
                className="text-slate-400 hover:text-white p-1 bg-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <ReportDetailModal
                report={selectedReport}
                onClose={() => setSelectedReportId(null)}
                onUpvote={() => handleUpvote(selectedReport.id)}
                onAddComment={(text, role) => handleAddComment(selectedReport.id, text, role)}
                onAdvanceStatus={(status, cText) => handleAdvanceStatus(selectedReport.id, status, cText)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Floating chatbot assistant */}
      <CivicChatbot reports={reports} />

      {/* Footer Branding */}
      <footer className="bg-white border-t border-slate-100 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-400 space-y-2">
          <p className="font-semibold text-slate-500">Meerut Cantt Cantonment Board Civic Integrity Division</p>
          <p>This community-led reporting platform operates in collaboration with the District Public Works, Water, and Sanitation Departments.</p>
          <p className="text-[10px] text-slate-300 font-mono">Build ID: AIS-COMMUNITYHERO-2026.06.26</p>
        </div>
      </footer>

    </div>
  );
}
