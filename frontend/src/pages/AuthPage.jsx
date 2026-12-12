import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, DEMO_ACCOUNTS } from '../context/AuthContext';
import {
  UtensilsCrossed,
  Sparkles,
  AlertCircle,
  Building2,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const AuthPage = () => {
  const { login, register, quickLogin, loading } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [error, setError] = useState(null);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('donor');
  const [organizationName, setOrganizationName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (mode === 'login') {
        const user = await login(email, password);
        redirectUser(user.role);
      } else {
        const user = await register({
          name,
          email,
          password,
          role,
          organizationName,
          phone,
          address
        });
        redirectUser(user.role);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDemoLogin = async (roleKey) => {
    setError(null);
    try {
      const user = await quickLogin(roleKey);
      redirectUser(user.role);
    } catch (err) {
      setError(err.message);
    }
  };

  const redirectUser = (userRole) => {
    if (userRole === 'donor') navigate('/donor/my-donations');
    else if (userRole === 'ngo') navigate('/ngo/claims');
    else if (userRole === 'admin') navigate('/admin');
    else navigate('/explore');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-xl w-full bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-emerald-600 items-center justify-center text-white shadow-md shadow-emerald-200 mb-2">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {mode === 'login' ? 'Sign in to AnnSetu' : 'Join the Redistribution Network'}
          </h1>
          <p className="text-xs text-slate-500">
            {mode === 'login'
              ? 'Enter your credentials or choose a 1-click evaluation persona.'
              : 'Register your restaurant, hostel mess, or NGO to start rescuing surplus.'}
          </p>
        </div>

        {/* 1-Click Demo Profiles for Viva / Testing */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>One-Click Academic Evaluation Profiles</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleDemoLogin('donor')}
              className="p-2.5 rounded-xl bg-white hover:bg-amber-100/50 border border-amber-200 text-left transition-colors flex flex-col justify-between text-xs"
            >
              <div className="font-bold text-slate-800 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-amber-600" />
                Donor
              </div>
              <div className="text-[10px] text-slate-500 mt-1">Grand Horizon Banquet</div>
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin('ngo')}
              className="p-2.5 rounded-xl bg-white hover:bg-amber-100/50 border border-amber-200 text-left transition-colors flex flex-col justify-between text-xs"
            >
              <div className="font-bold text-slate-800 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-emerald-600" />
                NGO
              </div>
              <div className="text-[10px] text-slate-500 mt-1">Feeding Hands Relief</div>
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin('admin')}
              className="p-2.5 rounded-xl bg-white hover:bg-amber-100/50 border border-amber-200 text-left transition-colors flex flex-col justify-between text-xs"
            >
              <div className="font-bold text-slate-800 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                Admin
              </div>
              <div className="text-[10px] text-slate-500 mt-1">System Oversight</div>
            </button>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`w-1/2 py-2 rounded-lg text-xs font-bold transition-all ${
              mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`w-1/2 py-2 rounded-lg text-xs font-bold transition-all ${
              mode === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="p-3 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Main Form */}
        <form onSubmit={handleAuth} className="space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  I am registering as a *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('donor')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-left transition-all ${
                      role === 'donor'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    🏢 Food Donor
                    <span className="block font-normal text-[10px] text-slate-500 mt-0.5">
                      Restaurant, Hostel, Caterer
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole('ngo')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-left transition-all ${
                      role === 'ngo'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    🤝 NGO / Volunteer
                    <span className="block font-normal text-[10px] text-slate-500 mt-0.5">
                      Collection & Distribution
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Organization / Entity Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. City Central Hostel or Feeding India"
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="+91 98450 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    City / Address
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. MG Road, Bangalore"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              placeholder="name@organization.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Password *
            </label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md shadow-emerald-200 transition-all disabled:opacity-50 flex items-center justify-center gap-1.5 mt-2"
          >
            <span>{loading ? 'Authenticating...' : mode === 'login' ? 'Sign In' : 'Complete Registration'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
