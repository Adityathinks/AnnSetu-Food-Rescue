import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth, DEMO_ACCOUNTS } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import {
  UtensilsCrossed,
  MapPin,
  PlusCircle,
  PackageCheck,
  ShieldCheck,
  Bell,
  LogOut,
  User,
  ChevronDown,
  Sparkles,
  Menu,
  X,
  Building2,
  Users,
  Sun,
  Moon
} from 'lucide-react';

export const Navbar = () => {
  const { user, logout, quickLogin, isDonor, isNGO, isAdmin } = useAuth();
  const { notifications, clearNotification } = useSocket();
  const navigate = useNavigate();
  const location = useLocation();

  const [showDemoMenu, setShowDemoMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

useEffect(() => {
  if (darkMode) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
}, [darkMode]);

  const handleQuickSwitch = async (roleKey) => {
    await quickLogin(roleKey);
    setShowDemoMenu(false);
    setMobileMenuOpen(false);
    if (roleKey === 'donor') navigate('/donor/my-donations');
    else if (roleKey === 'ngo') navigate('/ngo/claims');
    else if (roleKey === 'admin') navigate('/admin');
    else navigate('/explore');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="glass-navbar sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setMobileMenuOpen(false)}>
              <img src="/logo.png" alt="AnnSetu Logo" className="w-10 h-10 rounded-xl object-contain" />
              <div>
                <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Ann<span className="text-emerald-600">Setu</span>
                </span>
                <span className="hidden sm:block text-[10px] text-slate-500 font-medium tracking-wide uppercase">
                  Connecting Surplus Food With People in Need
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
              <Link
                to="/explore"
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                  isActive('/explore')
                    ? 'bg-emerald-50 text-emerald-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <MapPin className="w-4 h-4 text-emerald-600" />
                Live Map
              </Link>

              {isDonor && (
                <>
                  <Link
                    to="/donor/post"
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                      isActive('/donor/post')
                        ? 'bg-emerald-50 text-emerald-700 font-semibold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <PlusCircle className="w-4 h-4 text-emerald-600" />
                    Donate Surplus
                  </Link>
                  <Link
                    to="/donor/my-donations"
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                      isActive('/donor/my-donations')
                        ? 'bg-emerald-50 text-emerald-700 font-semibold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <PackageCheck className="w-4 h-4 text-emerald-600" />
                    My Listings
                  </Link>
                </>
              )}

              {isNGO && (
                <Link
                  to="/ngo/claims"
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                    isActive('/ngo/claims')
                      ? 'bg-emerald-50 text-emerald-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <PackageCheck className="w-4 h-4 text-emerald-600" />
                  My Pickups
                </Link>
              )}

              {isAdmin && (
                <Link
                  to="/admin"
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                    isActive('/admin')
                      ? 'bg-indigo-50 text-indigo-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  Admin Oversight
                </Link>
              )}
            </nav>
          </div>

          {/* Right Section: Demo Switcher, Alerts, Profile & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
                        {/* Light / Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-slate-200 dark:border-emerald-800/60 bg-white/70 dark:bg-white/10 text-slate-700 dark:text-emerald-300 hover:scale-105 transition"
              title="Toggle Light/Dark Theme"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Quick Demo Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowDemoMenu(!showDemoMenu)}
                className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors"
                title="Quickly switch demo personas"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="hidden sm:inline">Demo Role</span>
                <ChevronDown className="w-3 h-3 text-amber-700" />
              </button>

              {showDemoMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                    Evaluation Switcher
                  </div>
                  {Object.entries(DEMO_ACCOUNTS).map(([key, item]) => (
                    <button
                      key={key}
                      onClick={() => handleQuickSwitch(key)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex flex-col hover:bg-slate-50 transition-colors ${
                        user?.email === item.email ? 'bg-emerald-50 text-emerald-800' : 'text-slate-700'
                      }`}
                    >
                      <span className="font-semibold flex items-center justify-between">
                        {item.label}
                        {user?.email === item.email && (
                          <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.2 rounded font-bold">
                            Active
                          </span>
                        )}
                      </span>
                      <span className="text-[10px] text-slate-400 font-normal">{item.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                title="Real-time alerts"
              >
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white animate-pulse" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
                    <span className="text-xs font-bold text-slate-800">Live Platform Stream</span>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                      {notifications.length} events
                    </span>
                  </div>
                  {notifications.length === 0 ? (
                    <div className="text-center py-6 text-xs text-slate-400">
                      No new live events yet. Waiting for donations or claims...
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-xs flex justify-between items-start gap-2 border border-slate-100"
                        >
                          <div>
                            <div className="font-semibold text-slate-800">{n.title}</div>
                            <div className="text-slate-600 text-[11px] mt-0.5">{n.message}</div>
                          </div>
                          <button
                            onClick={() => clearNotification(n.id)}
                            className="text-slate-400 hover:text-slate-600 text-xs"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Desktop User Profile / Auth Button */}
            {user ? (
              <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-200">
                <div className="text-right">
                  <div className="text-xs font-bold text-slate-800 truncate max-w-[130px]">
                    {user.organizationName || user.name}
                  </div>
                  <div className="text-[10px] uppercase font-bold text-emerald-600 tracking-wider">
                    {user.role}
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold shadow hover:bg-emerald-700 transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-1">
            <Link
              to="/explore"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-2 ${
                isActive('/explore') ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-700'
              }`}
            >
              <MapPin className="w-4 h-4 text-emerald-600" />
              Live Food Map
            </Link>

            {isDonor && (
              <>
                <Link
                  to="/donor/post"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-2 ${
                    isActive('/donor/post') ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-700'
                  }`}
                >
                  <PlusCircle className="w-4 h-4 text-emerald-600" />
                  Donate Surplus Food
                </Link>
                <Link
                  to="/donor/my-donations"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-2 ${
                    isActive('/donor/my-donations') ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-700'
                  }`}
                >
                  <PackageCheck className="w-4 h-4 text-emerald-600" />
                  My Food Listings
                </Link>
              </>
            )}

            {isNGO && (
              <Link
                to="/ngo/claims"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-2 ${
                  isActive('/ngo/claims') ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-700'
                }`}
              >
                <PackageCheck className="w-4 h-4 text-emerald-600" />
                My Claimed Pickups
              </Link>
            )}

            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-2 ${
                  isActive('/admin') ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-700'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                Admin Oversight
              </Link>
            )}
          </nav>

          {/* Mobile User Profile Section */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            {user ? (
              <div className="flex items-center justify-between w-full">
                <div>
                  <div className="text-sm font-bold text-slate-800">{user.organizationName || user.name}</div>
                  <div className="text-xs text-emerald-600 font-semibold uppercase">{user.role}</div>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-100 flex items-center gap-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out</span>
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-center text-xs font-bold shadow"
              >
                Sign In to Platform
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
