import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from './assets/logo.png';
import { 
  Settings, 
  TrendingUp, 
  MousePointerClick, 
  Users, 
  LogOut, 
  Save, 
  CreditCard,
  Menu,
  X,
  Bell,
  Search,
  CheckCircle2,
  Activity,
  Check,
  Trash
} from 'lucide-react';

type Notification = {
  id: string;
  type: 'visit' | 'donate';
  message: string;
  timestamp: Date;
  read: boolean;
};

export default function AdminDashboard() {
  // --- AUTH STATE ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginStep, setLoginStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authCode, setAuthCode] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // --- DASHBOARD STATE ---
  const [activeTab, setActiveTab] = useState<'overview' | 'settings' | 'notifications'>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const [visits, setVisits] = useState(1245);
  const [donateClicks, setDonateClicks] = useState(86);

  const [bankName, setBankName] = useState('Access Bank');
  const [accountNumber, setAccountNumber] = useState('0123456789');
  const [accountName, setAccountName] = useState('Fortinova Global Impact Foundation');
  
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', type: 'visit', message: 'New user visited from Lagos, Nigeria', timestamp: new Date(Date.now() - 1000 * 60 * 2), read: false },
    { id: '2', type: 'donate', message: 'User clicked the "Donate" button', timestamp: new Date(Date.now() - 1000 * 60 * 15), read: false },
    { id: '3', type: 'visit', message: 'New user visited from Abuja, Nigeria', timestamp: new Date(Date.now() - 1000 * 60 * 60), read: true },
  ]);
  
  const unreadCount = notifications.filter(n => !n.read).length;

  // --- HANDLERS ---
  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => setNotifications([]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setAuthError('');
    
    setTimeout(() => {
      setIsLoggingIn(false);
      if (email && password) {
        setLoginStep(2);
      }
    }, 1000); 
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setAuthError('');

    setTimeout(() => {
      setIsLoggingIn(false);
      // Set your specific password here. (Make sure to match the case)
      if (authCode === 'FORT2026') {
        setIsAuthenticated(true);
      } else {
        setAuthError('Invalid authentication code. Please try again.');
      }
    }, 1000);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 800);
  };

  const simulateNotification = (type: 'visit' | 'donate') => {
    const newNotif: Notification = {
      id: Date.now().toString(),
      type,
      message: type === 'donate' ? 'User clicked the "Donate" button' : 'New user visited the website',
      timestamp: new Date(),
      read: false
    };
    
    setNotifications(prev => [newNotif, ...prev]);
    if (type === 'donate') setDonateClicks(prev => prev + 1);
    else setVisits(prev => prev + 1);
  };

  // --- RENDER LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 relative overflow-hidden font-sans">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-green-500/20 rounded-full blur-3xl pointer-events-none" />

        <motion.div 
          key={loginStep}
          initial={{ opacity: 0, x: loginStep === 2 ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl w-full max-w-sm relative z-10"
        >
          <div className="text-center mb-8 flex flex-col items-center">
            <img 
              src={logo} 
              alt="Fortinova Logo" 
              className="w-16 h-16 object-contain mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]" 
            />
            <h2 className="text-2xl font-bold text-white">
              {loginStep === 1 ? 'Admin Portal' : 'Two-Factor Auth'}
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              {loginStep === 1 ? 'Enter your credentials' : 'Enter the 6-digit code'}
            </p>
          </div>

          {authError && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold text-center">
              {authError}
            </div>
          )}
          
          {loginStep === 1 ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="admin@fortinova.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)} 
                  className="w-full p-3.5 bg-slate-900/50 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none transition-all placeholder:text-slate-600" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)} 
                  className="w-full p-3.5 bg-slate-900/50 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none transition-all placeholder:text-slate-600" 
                />
              </div>
              <button 
                type="submit" 
                disabled={isLoggingIn}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3.5 rounded-xl font-bold transition-all shadow-lg shadow-purple-500/25 flex justify-center items-center h-[52px]"
              >
                {isLoggingIn ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                ) : (
                  'Continue'
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyCode} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider text-center">Authentication Code</label>
                <input 
                  type="text" 
                  required
                  maxLength={12} // Increased length to fit the password
                  placeholder="Enter secure code"
                  value={authCode}
                  onChange={(e) => setAuthCode(e.target.value.toUpperCase())} // Auto-uppercase for easier typing
                  className="w-full p-3.5 bg-slate-900/50 border border-slate-700 text-white text-center tracking-[0.2em] text-lg font-mono rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none transition-all placeholder:text-slate-600 placeholder:tracking-normal placeholder:text-sm" 
                />
                <p className="text-[10px] text-slate-500 text-center mt-2">Enter the code from your authenticator app.</p>
              </div>
              <button 
                type="submit" 
                disabled={isLoggingIn || authCode.length === 0}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3.5 rounded-xl font-bold transition-all shadow-lg shadow-purple-500/25 flex justify-center items-center h-[52px] disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                ) : (
                  'Verify & Sign In'
                )}
              </button>
              <button 
                type="button"
                onClick={() => { setLoginStep(1); setAuthCode(''); setAuthError(''); }}
                className="w-full text-xs text-slate-400 hover:text-white transition-colors mt-2"
              >
                Back to Login
              </button>
            </form>
          )}
        </motion.div>
      </div>
    );
  }

  // --- RENDER DASHBOARD ---
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-950 text-white transform transition-transform duration-300 ease-in-out flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 flex items-center justify-between border-b border-slate-800/50">
          <div className="flex items-center gap-3">
            <img 
              src={logo} 
              alt="Fortinova Logo" 
              className="w-10 h-10 object-contain drop-shadow-md" 
            />
            <span className="font-bold text-lg tracking-wide">Fortinova</span>
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-6">
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 mt-4">Main Menu</p>
          <button 
            onClick={() => { setActiveTab('overview'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'overview' ? 'bg-purple-600/10 text-purple-400' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}
          >
            <TrendingUp size={18} /> Overview
          </button>
          <button 
            onClick={() => { setActiveTab('notifications'); setSidebarOpen(false); }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'notifications' ? 'bg-purple-600/10 text-purple-400' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}
          >
            <div className="flex items-center gap-3">
              <Bell size={18} /> Notifications
            </div>
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {unreadCount}
              </span>
            )}
          </button>
          <button 
            onClick={() => { setActiveTab('settings'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'settings' ? 'bg-purple-600/10 text-purple-400' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}
          >
            <Settings size={18} /> Site Settings
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800/50">
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors text-sm font-medium"
          >
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        <header className="bg-white border-b border-slate-200 h-16 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-slate-600 p-1.5 hover:bg-slate-100 rounded-md transition-colors" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            
            <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg text-slate-400 border border-slate-200 focus-within:border-purple-500 focus-within:bg-white transition-all">
              <Search size={16} />
              <input type="text" placeholder="Search settings..." className="bg-transparent border-none outline-none text-sm w-48 text-slate-700 placeholder:text-slate-400" />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setActiveTab('notifications')}
              className="relative p-2 text-slate-400 hover:text-slate-700 transition-colors"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
              )}
            </button>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="flex items-center gap-2.5">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-900 leading-tight">Admin User</p>
                <p className="text-[10px] text-slate-500 font-medium">Super Admin</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-red-500 flex items-center justify-center text-white font-bold text-xs shadow-sm ring-2 ring-white">
                A
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-8 flex-1 overflow-y-auto">
          
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="space-y-6 max-w-6xl mx-auto"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-2">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                    <p className="text-sm text-slate-500 mt-1">Monitor your site's performance and activity.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Users size={20} />
                      </div>
                      <span className="text-[11px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md flex items-center gap-1">
                        <TrendingUp size={12} /> +12%
                      </span>
                    </div>
                    <h3 className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Visits</h3>
                    <p className="text-2xl sm:text-3xl font-black text-slate-900">{visits.toLocaleString()}</p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <MousePointerClick size={20} />
                      </div>
                      <span className="text-[11px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md flex items-center gap-1">
                        <TrendingUp size={12} /> +5%
                      </span>
                    </div>
                    <h3 className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Donate Clicks</h3>
                    <p className="text-2xl sm:text-3xl font-black text-slate-900">{donateClicks.toLocaleString()}</p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Activity size={20} />
                      </div>
                      <span className="text-[11px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md">Healthy</span>
                    </div>
                    <h3 className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">System Status</h3>
                    <p className="text-2xl sm:text-3xl font-black text-slate-900">Online</p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <TrendingUp size={20} />
                      </div>
                      <span className="text-[11px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md flex items-center gap-1">
                        <TrendingUp size={12} /> +2.1%
                      </span>
                    </div>
                    <h3 className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Conversion Rate</h3>
                    <p className="text-2xl sm:text-3xl font-black text-slate-900">
                      {((donateClicks / visits) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-80 flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="font-bold text-slate-900">Traffic Overview (Last 12 Days)</h3>
                    </div>
                    <div className="flex-1 flex items-end justify-between gap-2 sm:gap-4">
                      {[40, 70, 45, 90, 65, 85, 100, 60, 80, 50, 95, 75].map((height, i) => (
                        <div key={i} className="w-full bg-slate-50 rounded-t-sm relative group flex items-end justify-center h-full">
                          <motion.div 
                            initial={{ height: 0 }} 
                            animate={{ height: `${height}%` }} 
                            transition={{ duration: 0.8, delay: i * 0.05 }}
                            className="w-full bg-purple-600 rounded-t-sm group-hover:bg-amber-500 transition-colors relative"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center items-center text-center">
                    <h3 className="font-bold text-slate-900 mb-2">Test Notifications</h3>
                    <p className="text-xs text-slate-500 mb-6">Click below to simulate a user action on the live site.</p>
                    <div className="flex flex-col gap-3 w-full">
                      <button 
                        onClick={() => simulateNotification('visit')}
                        className="w-full py-2.5 rounded-xl bg-blue-50 text-blue-600 font-bold text-sm hover:bg-blue-100 transition-colors"
                      >
                        Simulate Visit
                      </button>
                      <button 
                        onClick={() => simulateNotification('donate')}
                        className="w-full py-2.5 rounded-xl bg-red-50 text-red-600 font-bold text-sm hover:bg-red-100 transition-colors"
                      >
                        Simulate Donate Click
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div 
                key="notifications"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="max-w-4xl mx-auto"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
                    <p className="text-sm text-slate-500 mt-1">Recent activity from your website.</p>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={markAllRead}
                      disabled={unreadCount === 0}
                      className="inline-flex items-center gap-2 text-sm font-bold text-purple-600 hover:text-purple-700 transition-colors disabled:opacity-50"
                    >
                      <Check size={16} /> Mark read
                    </button>
                    <button 
                      onClick={clearAll}
                      disabled={notifications.length === 0}
                      className="inline-flex items-center gap-2 text-sm font-bold text-red-500 hover:text-red-700 transition-colors disabled:opacity-50"
                    >
                      <Trash size={16} /> Clear
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  {notifications.length === 0 ? (
                    <div className="p-12 text-center">
                      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Bell size={24} className="text-slate-300" />
                      </div>
                      <p className="text-slate-500 font-medium">No notifications yet.</p>
                      <p className="text-sm text-slate-400 mt-1">Go to the Overview tab and simulate an activity.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {notifications.map((notif) => (
                        <motion.div 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          key={notif.id} 
                          className={`p-4 sm:p-6 flex items-start gap-4 transition-colors ${notif.read ? 'bg-white' : 'bg-purple-50/50'}`}
                        >
                          <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${notif.type === 'donate' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                            {notif.type === 'donate' ? <MousePointerClick size={18} /> : <Users size={18} />}
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm ${notif.read ? 'text-slate-700' : 'text-slate-900 font-semibold'}`}>
                              {notif.message}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              {notif.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                          {!notif.read && (
                            <div className="w-2 h-2 rounded-full bg-red-500 shrink-0 mt-2"></div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="max-w-4xl mx-auto"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">Site Settings</h1>
                    <p className="text-sm text-slate-500 mt-1">Manage your donation details and site configuration.</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex items-center gap-4 bg-slate-50/50">
                    <div className="w-12 h-12 bg-white shadow-sm border border-slate-200 text-green-600 rounded-xl flex items-center justify-center">
                      <CreditCard size={24} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">Donation Details</h2>
                      <p className="text-xs text-slate-500 mt-0.5">This information is displayed inside the Donate modal on the landing page.</p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-8">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Bank Transfer Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Bank Name</label>
                          <input 
                            value={bankName} 
                            onChange={(e) => setBankName(e.target.value)} 
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none focus:bg-white transition-all text-sm font-medium" 
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Account Name</label>
                          <input 
                            value={accountName} 
                            onChange={(e) => setAccountName(e.target.value)} 
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none focus:bg-white transition-all text-sm font-medium" 
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Account Number</label>
                          <input 
                            value={accountNumber} 
                            onChange={(e) => setAccountNumber(e.target.value)} 
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none focus:bg-white transition-all font-mono text-lg tracking-widest" 
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Currency</label>
                          <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none focus:bg-white transition-all text-sm font-medium">
                            <option>NGN (Nigerian Naira)</option>
                            <option>USD (US Dollar)</option>
                            <option>GBP (British Pound)</option>
                            <option>EUR (Euro)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 sm:px-8 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
                    <button className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-200 transition-all text-sm">
                      Cancel
                    </button>
                    <button 
                      onClick={handleSave} 
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-md shadow-purple-500/20 transition-all disabled:opacity-70 text-sm"
                    >
                      {isSaving ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                      ) : (
                        <><Save size={16} /> Save Changes</>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[9999] bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700"
          >
            <CheckCircle2 className="text-green-500" size={20} />
            <div>
              <p className="text-sm font-bold">Settings Saved</p>
              <p className="text-xs text-slate-400">Donation details have been updated.</p>
            </div>
            <button onClick={() => setShowToast(false)} className="ml-4 text-slate-400 hover:text-white transition-colors">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}