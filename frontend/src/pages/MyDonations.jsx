import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import {
  PackageCheck,
  PlusCircle,
  Clock,
  MapPin,
  CheckCircle,
  KeyRound,
  Phone,
  AlertCircle
} from 'lucide-react';

export const MyDonations = () => {
  const { user, token } = useAuth();
  const { liveEvent } = useSocket();

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyDonations = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await fetch('/api/donations/my-donations', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setDonations(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyDonations();
  }, [token]);

  useEffect(() => {
    if (liveEvent) {
      fetchMyDonations();
    }
  }, [liveEvent]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <PackageCheck className="w-7 h-7 text-emerald-600" />
            My Food Donation Listings
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track reported surplus, review claiming NGOs, and verify handover codes when volunteers arrive.
          </p>
        </div>

        <Link
          to="/donor/post"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md shadow-emerald-200 transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Report Another Surplus Batch</span>
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-16 text-sm text-slate-400">Loading your listings...</div>
      ) : donations.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
          <p className="text-sm font-semibold text-slate-700">No surplus food listings created yet.</p>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Whenever your kitchen has leftover edible food from a banquet, lunch service, or buffet, post it here to connect with nearby NGOs.
          </p>
          <Link
            to="/donor/post"
            className="inline-block mt-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
          >
            Create First Donation
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {donations.map((item) => {
            const isAvailable = item.status === 'AVAILABLE';
            const isClaimed = item.status === 'CLAIMED';
            const isPickedUp = item.status === 'PICKED_UP';
            const isDistributed = item.status === 'DISTRIBUTED';

            return (
              <div
                key={item._id}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        isAvailable
                          ? 'bg-emerald-100 text-emerald-800'
                          : isClaimed
                          ? 'bg-amber-100 text-amber-800'
                          : isPickedUp
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}
                    >
                      {item.status}
                    </span>

                    <span className="text-xs font-extrabold text-slate-900">
                      {item.quantity.amount} {item.quantity.unit}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base leading-snug">
                    {item.title}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>
                        Pickup Deadline:{' '}
                        {new Date(item.pickupDeadline).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{item.pickupLocation?.address}</span>
                    </div>
                  </div>
                </div>

                {/* Handover & Claim Status Block */}
                <div className="pt-3 border-t border-slate-100">
                  {isAvailable && (
                    <div className="p-3 rounded-xl bg-slate-50 text-slate-500 text-xs flex items-center justify-between">
                      <span>Waiting for NGO claim...</span>
                      <span className="animate-pulse w-2 h-2 rounded-full bg-emerald-500" />
                    </div>
                  )}

                  {isClaimed && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
                      <div className="text-xs font-semibold text-amber-900 flex items-center justify-between">
                        <span>Claimed by: {item.claimedBy?.organizationName || 'NGO Partner'}</span>
                      </div>
                      <div className="text-[11px] text-amber-700 flex items-center gap-1.5">
                        <Phone className="w-3 h-3" />
                        <span>Contact: {item.claimedBy?.phone || 'Dispatched volunteer'}</span>
                      </div>
                      <div className="mt-1 flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-amber-200">
                        <span className="text-[11px] font-medium text-slate-600 flex items-center gap-1">
                          <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                          Handover OTP:
                        </span>
                        <span className="text-xs font-mono font-bold text-amber-900">
                          {item.verificationCode || '4821'}
                        </span>
                      </div>
                    </div>
                  )}

                  {(isPickedUp || isDistributed) && (
                    <div className="p-3 rounded-xl bg-purple-50 text-purple-900 text-xs space-y-1">
                      <div className="font-semibold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5 text-purple-600" />
                        <span>Food Collected & Delivered</span>
                      </div>
                      <div className="text-[11px] text-purple-700">
                        Handled by {item.claimedBy?.organizationName} • {item.peopleServed || item.quantity.amount} people nourished.
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
