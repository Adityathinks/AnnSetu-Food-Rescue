import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import {
  PackageCheck,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ArrowRight,
  HeartHandshake,
  AlertCircle
} from 'lucide-react';

export const NgoDashboard = () => {
  const { user, token } = useAuth();
  const { liveEvent } = useSocket();

  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  // Distribution modal state
  const [activeDistributionItem, setActiveDistributionItem] = useState(null);
  const [peopleServed, setPeopleServed] = useState('');
  const [distNotes, setDistNotes] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchClaims = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await fetch('/api/donations/my-claims', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setClaims(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClaims();
  }, [token]);

  useEffect(() => {
    if (liveEvent) {
      fetchClaims();
    }
  }, [liveEvent]);

  const handleUpdateStatus = async (donationId, status, extra = {}) => {
    try {
      setUpdatingId(donationId);
      const res = await fetch(`/api/donations/${donationId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status, ...extra })
      });

      if (res.ok) {
        setActiveDistributionItem(null);
        setPeopleServed('');
        setDistNotes('');
        fetchClaims();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Truck className="w-7 h-7 text-emerald-600" />
            NGO Pickup & Redistribution Operations
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Coordinate collection logistics, update pickup progression, and log distribution headcounts.
          </p>
        </div>

        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md shadow-emerald-200 transition-colors"
        >
          <span>Find Available Food on Map</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Distribution Completion Modal */}
      {activeDistributionItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 space-y-5">
            <div>
              <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
                Final Step
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Log Completed Redistribution
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Record the impact of "{activeDistributionItem.title}"
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Number of People Nourished *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder={`Estimated (e.g. ${activeDistributionItem.quantity.amount})`}
                  value={peopleServed}
                  onChange={(e) => setPeopleServed(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Distribution Venue / Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Distributed to families at the community night shelter."
                  value={distNotes}
                  onChange={(e) => setDistNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveDistributionItem(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() =>
                  handleUpdateStatus(activeDistributionItem._id, 'DISTRIBUTED', {
                    peopleServed: Number(peopleServed) || activeDistributionItem.quantity.amount,
                    notes: distNotes
                  })
                }
                disabled={updatingId === activeDistributionItem._id}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-md shadow-emerald-200"
              >
                {updatingId === activeDistributionItem._id ? 'Saving...' : 'Confirm Distribution'}
              </button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-16 text-sm text-slate-400">Loading your claims...</div>
      ) : claims.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
          <p className="text-sm font-semibold text-slate-700">No active claims currently assigned to your NGO.</p>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Browse the real-time food map to claim available cooked meals, bakeries, and groceries for distribution.
          </p>
          <Link
            to="/explore"
            className="inline-block mt-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
          >
            Explore Live Surplus Food
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {claims.map((item) => {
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
                        isClaimed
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

                  <div className="mt-3 space-y-2 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5 font-medium text-slate-800">
                      <HeartHandshake className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item.donor?.organizationName || 'Donor Kitchen'}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{item.pickupLocation?.address}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{item.contactPhone || item.donor?.phone || 'No phone listed'}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-rose-600 font-medium">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Deadline:{' '}
                        {new Date(item.pickupDeadline).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progressive Status Actions */}
                <div className="pt-3 border-t border-slate-100">
                  {isClaimed && (
                    <button
                      onClick={() => handleUpdateStatus(item._id, 'PICKED_UP')}
                      disabled={updatingId === item._id}
                      className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                    >
                      <Truck className="w-4 h-4" />
                      <span>{updatingId === item._id ? 'Updating...' : 'Confirm Food Picked Up'}</span>
                    </button>
                  )}

                  {isPickedUp && (
                    <button
                      onClick={() => {
                        setActiveDistributionItem(item);
                        setPeopleServed(item.quantity.amount);
                      }}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Record Distribution Complete</span>
                    </button>
                  )}

                  {isDistributed && (
                    <div className="p-3 rounded-xl bg-purple-50 text-purple-900 text-xs">
                      <div className="font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-purple-600" />
                        <span>Distribution Verified</span>
                      </div>
                      <div className="text-[11px] text-purple-700 mt-1">
                        {item.distributionProof?.peopleServed || item.peopleServed} people served.{' '}
                        {item.distributionProof?.notes && `"${item.distributionProof.notes}"`}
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
