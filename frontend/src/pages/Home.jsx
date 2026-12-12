import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Utensils,
  HeartHandshake,
  ShieldCheck,
  MapPin,
  TrendingUp,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  Award,
  AlertTriangle,
  Building2,
  ChevronDown,
  HelpCircle,
  Truck,
  Leaf,
  Globe2,
  Lock
} from 'lucide-react';

export const Home = () => {
  const { user, isDonor, isNGO, quickLogin } = useAuth();
  const [stats, setStats] = useState({
    totalQuantity: 245,
    totalPeopleServed: 190,
    totalDonations: 18,
    totalNGOs: 6,
    totalDonors: 12
  });

  const [recentDonations, setRecentDonations] = useState([]);
  const [activeTab, setActiveTab] = useState('donor'); // 'donor' | 'ngo' | 'admin'
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    // Fetch system metrics
    fetch('/api/admin/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setStats(data);
      })
      .catch(() => {});

    // Fetch latest live donations for preview carousel
    fetch('/api/donations?status=AVAILABLE')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setRecentDonations(data.slice(0, 3));
      })
      .catch(() => {});
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'How does AnnSetu ensure perishable food safety and hygiene?',
      a: 'Food donors specify the preparation time and a strict pickup deadline (typically within 2 to 4 hours for cooked meals). If a batch is not collected before its safety threshold, the system flags it to prevent spoiled food distribution. Donors are also prompted to follow food safety checklists before listing.'
    },
    {
      q: 'How does the platform prevent two NGOs from claiming the same batch?',
      a: 'The backend executes atomic database operations (MongoDB findOneAndUpdate with state validation). When an NGO initiates a claim, the document is locked in a single atomic transaction, preventing double-claims even under high concurrency.'
    },
    {
      q: 'Who can register as a food donor?',
      a: 'Any commercial or institutional food provider—including wedding and banquet caterers, hotel buffets, college hostel messes, corporate cafeterias, and restaurants—can register and report excess edible meals.'
    },
    {
      q: 'How are NGOs and volunteers verified before collection?',
      a: 'Platform administrators review NGO credentials and registration details before granting full claiming privileges. Furthermore, donors verify a secure 4-digit handover OTP upon physical pickup.'
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Section */}
            <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 bg-[#F7F9F6] dark:bg-[#101713] dark:via-[#14231B] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 text-[#176B4D] dark:text-[#65D6A0] text-xs font-semibold tracking-wide border border-emerald-200 dark:border-emerald-800/60">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AnnSetu • Live Food Rescue across Kanpur &amp; UP</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#202B25] dark:text-[#F3F7F3] tracking-tight leading-[1.1]">
                Good food deserves a <span className="text-[#176B4D] dark:text-[#65D6A0]">second chance.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#66736A] dark:text-[#A5B5AA] leading-relaxed max-w-2xl font-normal">
                Connect surplus food from restaurants, banquet halls, and hostel messes in Kanpur and Lucknow directly with verified NGOs and communities that need it.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/explore"
                  className="px-6 py-3.5 rounded-xl bg-[#176B4D] hover:bg-[#12563E] dark:bg-[#65D6A0] dark:hover:bg-[#52C48E] text-white dark:text-[#101713] font-bold text-sm shadow-md shadow-emerald-900/10 flex items-center gap-2 transition-all group"
                >
                  <span>Explore donations</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to={user ? (isDonor ? '/donor/post' : '/explore') : '/auth'}
                  className="glass-card px-6 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <Utensils className="w-4 h-4" />
                  <span>Donate Surplus Food</span>
                </Link>
              </div>

              {/* Key Trust Badges */}
              <div className="pt-4 border-t border-[#E5EBE5] dark:border-[#29372F] flex flex-wrap items-center gap-5 text-xs text-[#66736A] dark:text-[#A5B5AA] font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#176B4D] dark:text-[#65D6A0]" />
                  <span>Verified Kanpur &amp; UP NGOs</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#176B4D] dark:text-[#65D6A0]" />
                  <span>Real-Time Expiry Tracking</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#176B4D] dark:text-[#65D6A0]" />
                  <span>Zero-Double-Claim Lock</span>
                </div>
              </div>
            </div>

            {/* Impact Metric Cards Banner */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:border-emerald-300 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                  <Utensils className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    {stats.totalQuantity}+
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-1">
                    Portions / Kg Rescued
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:border-blue-300 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    {stats.totalPeopleServed}+
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-1">
                    People Nourished
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:border-amber-300 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    {stats.totalDonors || 3}
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-1">
                    Kitchen Donors
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:border-purple-300 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    {stats.totalNGOs || 2}
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-1">
                    Verified Relief NGOs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Problem Statement vs. Platform Solution */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
            Transforming Food Waste Dynamics
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The Critical Gap in Food Redistribution
          </h2>
          <p className="text-sm text-slate-600">
            Over one-third of all prepared edible food is discarded while nearby communities face acute hunger.
            Here is how AnnSetu fixes the broken pipeline:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Traditional System */}
          <div className="p-8 rounded-3xl bg-rose-50/50 border border-rose-200/80 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-rose-700 font-bold text-sm uppercase tracking-wide">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                Traditional Manual Process (Inefficient)
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold text-lg leading-none">✕</span>
                  <span><strong>Ad-hoc Phone Calling:</strong> Kitchen staff have no unified registry of available volunteers at midnight.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold text-lg leading-none">✕</span>
                  <span><strong>Expiry & Spoilage:</strong> Delays in coordination cause cooked meals to spoil before transport can be arranged.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold text-lg leading-none">✕</span>
                  <span><strong>Zero Impact Accountability:</strong> Donors have no verification or proof of whether food was safely delivered.</span>
                </li>
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-rose-200 text-xs text-rose-900 font-medium">
              Result: Edible food enters municipal landfills, producing greenhouse methane emissions.
            </div>
          </div>

          {/* AnnSetu Proposed System */}
          <div className="p-8 rounded-3xl bg-emerald-50/60 border border-emerald-200/80 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm uppercase tracking-wide">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                The AnnSetu Digital Pipeline
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold text-lg leading-none">✓</span>
                  <span><strong>Instant Geospatial Discovery:</strong> Map-based radius search matches surplus batches with closest NGOs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold text-lg leading-none">✓</span>
                  <span><strong>Atomic Claim Protocol:</strong> Concurrency locks prevent duplicate dispatches and speed up mobilization.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold text-lg leading-none">✓</span>
                  <span><strong>Handover OTP & Headcount Proof:</strong> 4-digit verification code and distribution logging ensure full transparency.</span>
                </li>
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-emerald-200 text-xs text-emerald-900 font-medium">
              Result: Rapid redistribution to local shelters, measurable community impact, and reduced landfill load.
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Multi-Stakeholder Walkthrough */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
            Tailored User Experiences
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How AnnSetu Works for Every Stakeholder
          </h2>
        </div>

        {/* Role Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-slate-100 p-1.5 rounded-2xl gap-1">
            <button
              onClick={() => setActiveTab('donor')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'donor'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-4 h-4 text-emerald-600" />
              <span>For Food Donors</span>
            </button>
            <button
              onClick={() => setActiveTab('ngo')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'ngo'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Users className="w-4 h-4 text-blue-600" />
              <span>For NGOs & Volunteers</span>
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'admin'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>For Administrators</span>
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm">
          {activeTab === 'donor' && (
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <h3 className="font-bold text-slate-900 text-base">Quick Surplus Reporting</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Enter meal type, portion headcount, preparation timestamp, and collection deadline with automatic GPS geotagging.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <h3 className="font-bold text-slate-900 text-base">Instant Dispatch Alert</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Nearby relief volunteers receive real-time push alerts. The donor receives volunteer details upon claim.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <h3 className="font-bold text-slate-900 text-base">OTP Handover Verification</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Verify the arrived volunteer with a secure 4-digit code. Receive confirmation once meals are served.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'ngo' && (
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <h3 className="font-bold text-slate-900 text-base">Interactive Map Discovery</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  View color-coded live donation pins within a customizable radius filter (5km to 25km).
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <h3 className="font-bold text-slate-900 text-base">One-Click Atomic Claim</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Lock surplus meals instantaneously. Concurrency checks guarantee your volunteer vehicle is assigned.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <h3 className="font-bold text-slate-900 text-base">Distribution Impact Record</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Advance status from Picked Up to Distributed, logging people served and shelter delivery notes.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'admin' && (
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <h3 className="font-bold text-slate-900 text-base">NGO Verification & Safety</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Review applicant credentials and toggle authorized status before organizations can claim public food donations.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <h3 className="font-bold text-slate-900 text-base">SDG Impact Aggregation</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Monitor real-time food diversion statistics, meals rescued, and carbon-offset metrics.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <h3 className="font-bold text-slate-900 text-base">Complete Audit Trail</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Full lifecycle visibility from donor listing to recipient delivery for compliance and reporting.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Live Surplus Preview */}
      {recentDonations.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                Live From Commercial Kitchens
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Currently Available Surplus Batches
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
            >
              <span>View All on Interactive Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {recentDonations.map((item) => (
              <div
                key={item._id}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 hover:border-emerald-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase bg-emerald-100 text-emerald-800 tracking-wider">
                      Available Now
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {item.quantity.amount} {item.quantity.unit}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm line-clamp-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {item.description || 'Prepared fresh and maintained under sanitary temperature control.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-slate-500 text-[11px] truncate max-w-[170px]">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{item.pickupLocation?.address || 'Pickup point'}</span>
                  </div>

                  <Link
                    to="/explore"
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] shadow-sm"
                  >
                    Claim Batch
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. UN Sustainable Development Goals (SDG) Alignment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white space-y-8 shadow-xl">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold tracking-wide">
              <Globe2 className="w-3.5 h-3.5" />
              Global Impact Framework
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Aligned with the United Nations 2030 Agenda
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              AnnSetu contributes directly to two core UN Sustainable Development Goals through digital intervention:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
              <div className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-emerald-400" />
                SDG 2: Zero Hunger (Target 2.1)
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                By accelerating the transfer of nutritious, fresh catering meals to community shelters within hours of preparation,
                we provide immediate nourishment to vulnerable families.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
              <div className="text-sm font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2">
                <Leaf className="w-5 h-5 text-blue-400" />
                SDG 12: Responsible Consumption (Target 12.3)
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Targeting a 50% reduction in food loss from institutional dining services and hotel banquets, preventing
                methane generation in local waste dumps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Food Safety & Operational FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
            Operational Protocol
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3 pt-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all shadow-sm"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:text-emerald-700"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                    openFaq === idx ? 'rotate-180 text-emerald-600' : ''
                  }`}
                />
              </button>

              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. Bottom Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to Prevent Food Wastage in Your Area?
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl">
              Commercial kitchens and certified hunger relief NGOs can register in under 2 minutes. Start saving edible meals today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/auth"
              className="px-6 py-3 rounded-xl bg-white text-emerald-800 font-bold text-xs hover:bg-emerald-50 transition-colors shadow"
            >
              Get Started Now
            </Link>
            <button
              onClick={() => quickLogin('ngo')}
              className="px-5 py-3 rounded-xl bg-emerald-800/80 text-emerald-100 hover:text-white font-bold text-xs hover:bg-emerald-800 transition-colors border border-emerald-500/50"
            >
              Try Demo NGO
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
