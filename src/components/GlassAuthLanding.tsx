import React, { useState } from 'react';
import { Smartphone, Lock, User, Check, Compass, Sparkles, Shield, ArrowRight, Star, HelpCircle, Eye } from 'lucide-react';

interface GlassAuthLandingProps {
  onLoginSuccess: (user: {
    name: string;
    role: 'Resident' | 'Volunteer' | 'Official';
    points: number;
    avatar: string;
    badge: string;
  }) => void;
}

export default function GlassAuthLanding({ onLoginSuccess }: GlassAuthLandingProps) {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'Resident' | 'Volunteer' | 'Official'>('Resident');
  
  // OTP flow states
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);

  // Send OTP handler
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic validation
    if (!phone || phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (activeTab === 'signup' && !name.trim()) {
      setError('Please enter your full name to register.');
      return;
    }

    setIsSendingOtp(true);

    // Simulate OTP generation after short delay
    setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(code);
      setOtpSent(true);
      setIsSendingOtp(false);
      setShowNotification(true);

      // Auto-hide OTP SMS simulation after 10 seconds
      setTimeout(() => {
        setShowNotification(false);
      }, 10000);
    }, 1200);
  };

  // Verify OTP handler
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otpCode.length !== 6) {
      setError('Please enter the 6-digit OTP code.');
      return;
    }

    if (otpCode !== generatedOtp) {
      setError('Invalid verification code. Please check the simulated SMS banner at the top and try again.');
      return;
    }

    setIsVerifying(true);

    // Simulate database lookup/creation
    setTimeout(() => {
      setIsVerifying(false);
      
      // Determine final user details
      const user = {
        name: activeTab === 'signup' ? name.trim() : (phone === '9876543210' ? 'Meera Deshmukh' : (phone === '8888888888' ? 'Suresh Kumar' : 'Citizen ' + phone.slice(-4))),
        role: activeTab === 'signup' ? role : (phone === '8888888888' ? ('Official' as const) : ('Resident' as const)),
        points: activeTab === 'signup' ? (role === 'Official' ? 950 : 100) : (phone === '8888888888' ? 950 : 350),
        avatar: activeTab === 'signup' 
          ? (role === 'Official' ? 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150' : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150')
          : (phone === '8888888888' ? 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150' : 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'),
        badge: activeTab === 'signup' ? (role === 'Official' ? 'District Admin Lead' : 'Registered Citizen') : (phone === '8888888888' ? 'District Admin Lead' : 'Vigilant Neighbor')
      };

      onLoginSuccess(user);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-800 flex flex-col justify-between relative overflow-hidden">
      
      {/* Visual background dynamic glass blobs (Soft and ambient for absolute professional look) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none" />

      {/* Simulated SMS Toast Notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 left-4 sm:left-auto sm:w-96 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xl flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center text-lg shrink-0">
              💬
            </div>
            <div className="flex-1 text-left">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SMS GATEWAY</span>
                <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">Just Now</span>
              </div>
              <p className="text-xs text-slate-800 font-medium mt-1">
                Your verification code is <span className="font-extrabold text-emerald-600 text-sm tracking-wider select-all">{generatedOtp}</span>. Do not share this with anyone.
              </p>
            </div>
            <button 
              onClick={() => setShowNotification(false)}
              className="text-slate-400 hover:text-slate-800 text-xs font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm">
              <Compass className="w-5 h-5 text-emerald-600 animate-spin" style={{ animationDuration: '20s' }} />
            </span>
            <div>
              <span className="text-base font-extrabold tracking-tight text-slate-900 block leading-tight">
                Civic Action Portal
              </span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                India Civic Action Initiative
              </span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-xs">
              🇮🇳 India
            </span>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        {/* Left Side: Dynamic Landing Pitch & Glass Stats */}
        <div className="text-left space-y-6 max-w-xl lg:w-1/2">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full text-xs text-emerald-700 font-bold">
            <Sparkles className="w-3.5 h-3.5 fill-emerald-100" />
            Empowering Citizen-Led Administration
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Pioneer of Civic Health in <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">India</span>
          </h1>
          
          <p className="text-slate-600 text-sm leading-relaxed">
            Report issues, pin coordinates on our GIS canvas, track resolving SLAs, chat with the AI Civic Assistant, and collaborate directly with municipal ward engineers.
          </p>

          {/* Elegant Professional Light Stats Grid */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-xs">
              <span className="block text-2xl font-black text-slate-900">94%</span>
              <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-500 mt-0.5">SLA Solved</span>
            </div>
            <div className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-xs">
              <span className="block text-2xl font-black text-emerald-600">1.2k+</span>
              <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-500 mt-0.5">Citizens</span>
            </div>
            <div className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-xs">
              <span className="block text-2xl font-black text-teal-600">12 Hrs</span>
              <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-500 mt-0.5">Avg Repair</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 font-bold">✓</div>
              <span>1-Click Gemini AI Visual Image analysis and autofill.</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 font-bold">✓</div>
              <span>Realtime interactive GIS map coordination.</span>
            </div>
          </div>
        </div>

        {/* Right Side: Professional Light Glassmorphic Auth Form */}
        <div className="lg:w-1/2 w-full max-w-md">
          <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
            
            {/* Top decorative glass ring */}
            <div className="absolute top-[-20%] right-[-20%] w-[150px] h-[150px] rounded-full border border-slate-100 bg-gradient-to-br from-slate-100/50 to-transparent pointer-events-none" />

            {/* Form Toggle Tabs */}
            {!otpSent && (
              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200/60">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('signin');
                    setError(null);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === 'signin'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('signup');
                    setError(null);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === 'signup'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Sign Up
                </button>
              </div>
            )}

            {/* Display status header */}
            <div className="text-center">
              <h2 className="text-lg font-black text-slate-900">
                {otpSent 
                  ? 'Enter Verification Code' 
                  : activeTab === 'signin' 
                    ? 'Welcome back!' 
                    : 'Create Citizen Account'}
              </h2>
              <p className="text-[11px] text-slate-500 mt-1">
                {otpSent 
                  ? `We have simulated an OTP message to +91 ${phone}`
                  : 'Get instant secure access with mobile OTP.'}
              </p>
            </div>

            {/* Error display */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl text-center">
                ⚠️ {error}
              </div>
            )}

            {/* STEP 1: Send OTP Form */}
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                
                {/* Full name (Sign Up only) */}
                {activeTab === 'signup' && (
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                      Your Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Meera Deshmukh"
                        className="w-full text-xs p-3.5 pl-10 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 placeholder-slate-400 font-semibold"
                      />
                    </div>
                  </div>
                )}

                {/* Mobile number input */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-xs font-extrabold text-slate-400">+91</span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="e.g. 9876543210"
                      className="w-full text-xs p-3.5 pl-12 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 placeholder-slate-400 font-semibold tracking-wider font-mono"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1.5 leading-relaxed font-semibold">
                    Demo bypass: Enter <span className="font-extrabold text-slate-700 bg-slate-100 px-1 py-0.5 rounded">9876543210</span> for Resident or <span className="font-extrabold text-slate-700 bg-slate-100 px-1 py-0.5 rounded">8888888888</span> for Official Admin!
                  </p>
                </div>

                {/* Role selection (Sign up only) */}
                {activeTab === 'signup' && (
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                      Join as Civic Role
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setRole('Resident')}
                        className={`py-2 px-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer truncate ${
                          role === 'Resident'
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-xs'
                            : 'bg-transparent border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        Resident
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole('Volunteer')}
                        className={`py-2 px-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer truncate ${
                          role === 'Volunteer'
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-xs'
                            : 'bg-transparent border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        Volunteer
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole('Official')}
                        className={`py-2 px-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer truncate ${
                          role === 'Official'
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-xs'
                            : 'bg-transparent border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        Official Admin
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSendingOtp}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] disabled:bg-slate-100 disabled:text-slate-400 transition-all text-white text-xs font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-600/10"
                >
                  {isSendingOtp ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending Secure OTP...
                    </span>
                  ) : (
                    <>
                      <span>Send Verification OTP</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* STEP 2: Verify OTP Form */
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 text-center">
                    6-Digit SMS Verification Code
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="Enter 6-digit code"
                      className="w-full text-center text-sm p-3.5 pl-10 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 placeholder-slate-400 font-extrabold tracking-widest font-mono"
                    />
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <button
                      type="button"
                      onClick={() => setShowNotification(true)}
                      className="text-[10px] text-emerald-600 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3 h-3" /> See SMS Code again
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSent(false);
                        setOtpCode('');
                        setError(null);
                      }}
                      className="text-[10px] text-slate-500 hover:text-slate-800 font-bold cursor-pointer"
                    >
                      Edit phone
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isVerifying}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] disabled:bg-slate-100 disabled:text-slate-400 transition-all text-white text-xs font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-600/10"
                >
                  {isVerifying ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Verifying OTP...
                    </span>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Verify & Access Portal</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Quick Guest Access */}
            <div className="border-t border-slate-100 pt-4 text-center">
              <button
                type="button"
                onClick={() => {
                  onLoginSuccess({
                    name: 'Guest Citizen',
                    role: 'Resident',
                    points: 50,
                    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
                    badge: 'Guest Viewer'
                  });
                }}
                className="text-slate-500 hover:text-slate-800 text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1"
              >
                Continue as Guest Explorer <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center border-t border-slate-200/60">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          Civic Action Management Portal © {new Date().getFullYear()}
        </p>
      </footer>

    </div>
  );
}
