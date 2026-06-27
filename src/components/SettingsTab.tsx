import React, { useState } from 'react';
import { User, Bell, Map, RefreshCw, Check, Save, LogOut } from 'lucide-react';

interface SettingsTabProps {
  userProfile: {
    name: string;
    role: 'Resident' | 'Volunteer' | 'Official';
    points: number;
    avatar: string;
    badge: string;
  };
  onUpdateProfile: (updates: { name: string; role: 'Resident' | 'Volunteer' | 'Official'; avatar: string }) => void;
  onResetData: () => void;
  onLogout?: () => void;
}

export default function SettingsTab({
  userProfile,
  onUpdateProfile,
  onResetData,
  onLogout
}: SettingsTabProps) {
  const [name, setName] = useState(userProfile.name);
  const [role, setRole] = useState(userProfile.role);
  const [avatar, setAvatar] = useState(userProfile.avatar);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Notifications toggles state
  const [notifications, setNotifications] = useState({
    emailOnSlaUpdate: true,
    pointsNotification: true,
    weeklyDigest: false,
    localCantonmentAlerts: true
  });

  // Map filters toggles state
  const [mapSettings, setMapSettings] = useState({
    showHighIntensityHeatmap: true,
    clusterNearbyPoints: true,
    autoZoomOnSelection: true
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: name.trim() || userProfile.name,
      role,
      avatar: avatar.trim() || userProfile.avatar
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const AVATAR_PRESETS = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
  ];

  return (
    <div className="space-y-6">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Profile Form Settings (Col: 7) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 p-6 rounded-xl shadow-xs space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
            <User className="w-5 h-5 text-emerald-600" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">Resident Profile Configuration</h3>
              <p className="text-[10px] text-slate-400">Update how you appear on the Meerut Cantt Civic boards.</p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Full Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800 font-semibold"
                placeholder="Citizen Name"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Civic Role Tier
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Resident', 'Volunteer', 'Official'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`text-xs py-2 px-3 rounded-lg font-bold border transition-all cursor-pointer text-center ${
                      role === r
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                Volunteer and Official roles allow higher diagnostic capabilities and elevated badge caps.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Choose Profile Avatar
              </label>
              <div className="flex items-center gap-3">
                <img
                  src={avatar}
                  alt="Avatar preview"
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-emerald-500/20"
                />
                <div className="flex gap-2">
                  {AVATAR_PRESETS.map((pic) => (
                    <button
                      key={pic}
                      type="button"
                      onClick={() => setAvatar(pic)}
                      className={`relative w-10 h-10 rounded-full overflow-hidden border-2 cursor-pointer transition-all ${
                        avatar === pic ? 'border-emerald-600 scale-105' : 'border-transparent hover:scale-105'
                      }`}
                    >
                      <img src={pic} className="w-full h-full object-cover" alt="preset" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 flex items-center justify-between">
              {saveSuccess && (
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 py-1 px-2.5 rounded border border-emerald-100 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Profile Settings Updated!
                </span>
              )}
              <div className="flex-1" />
              <button
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 active:scale-95 text-white text-xs font-bold py-2.5 px-4 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save Profile
              </button>
            </div>
          </form>
        </div>

        {/* Right: Notifications & Administration (Col: 5) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Notifications config */}
          <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-emerald-600" />
              Notification Settings
            </h3>

            <div className="space-y-3">
              <label className="flex items-center justify-between text-xs cursor-pointer">
                <span className="text-slate-600 font-medium">SLA Resolution Updates</span>
                <input
                  type="checkbox"
                  checked={notifications.emailOnSlaUpdate}
                  onChange={(e) => setNotifications(prev => ({ ...prev, emailOnSlaUpdate: e.target.checked }))}
                  className="accent-emerald-600 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between text-xs cursor-pointer">
                <span className="text-slate-600 font-medium">Earned Points Alerts</span>
                <input
                  type="checkbox"
                  checked={notifications.pointsNotification}
                  onChange={(e) => setNotifications(prev => ({ ...prev, pointsNotification: e.target.checked }))}
                  className="accent-emerald-600 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between text-xs cursor-pointer">
                <span className="text-slate-600 font-medium">Local Cantonment Critical Alerts</span>
                <input
                  type="checkbox"
                  checked={notifications.localCantonmentAlerts}
                  onChange={(e) => setNotifications(prev => ({ ...prev, localCantonmentAlerts: e.target.checked }))}
                  className="accent-emerald-600 w-4 h-4"
                />
              </label>
            </div>
          </div>

          {/* Diagnostics and Reset */}
          <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 text-slate-700">
              👤 Account & Developer Session
            </h3>
            <p className="text-[10px] text-slate-400">
              Manage your active login session or restore the demo data defaults.
            </p>

            <div className="flex flex-col gap-2">
              {onLogout && (
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <LogOut className="w-4 h-4 text-emerald-400" />
                  Sign Out from Portal
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Are you sure you want to restore original default reports? This will reset custom reports.')) {
                    onResetData();
                  }
                }}
                className="w-full bg-red-50 hover:bg-red-100 text-red-800 border border-red-100 text-xs font-bold py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 text-red-600" />
                Reset App Data Defaults
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
