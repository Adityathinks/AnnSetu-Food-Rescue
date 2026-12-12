import React from 'react';
import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  HeartHandshake,
  ShieldCheck,
  MapPin,
  ExternalLink,
  Mail,
  Phone,
  Sparkles
} from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white pt-16 pb-12 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200">
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-200 group-hover:scale-105 transition-transform">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
                Ann<span className="text-emerald-600">Setu</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
              An intelligent, real-time redistribution pipeline connecting food providers with verified NGOs
              to bridge the critical gap between surplus catering meals and community hunger relief.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                SDG 2: Zero Hunger
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-800 font-semibold border border-blue-200">
                SDG 12: Responsible Consumption
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Platform Discovery
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/explore" className="hover:text-emerald-600 transition-colors flex items-center gap-1">
                  <span>Live Surplus Map</span>
                </Link>
              </li>
              <li>
                <Link to="/auth" className="hover:text-emerald-600 transition-colors">
                  Donor Registration
                </Link>
              </li>
              <li>
                <Link to="/auth" className="hover:text-emerald-600 transition-colors">
                  NGO Onboarding
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-emerald-600 transition-colors">
                  Impact Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Stakeholders & Standards */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Operations & Safety
            </div>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Verified NGO Network</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Food Safety Time Limits</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Atomic Claim Protocol</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Handover OTP Verification</span>
              </li>
            </ul>
          </div>

          {/* Academic & Coordination Contacts */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Project Support
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-500">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>coordinator@foodshare.org</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>+91 3333333333 (Helpdesk)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>Kanpur Campus</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Academic Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} <span className="font-semibold text-slate-700">AnnSetu</span> — Food Waste Management Platform. Academic Capstone Project.
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[11px] bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md font-medium">
              MERN + Leaflet + Socket.io Architecture
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
