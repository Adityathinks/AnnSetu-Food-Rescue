import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { FoodMap } from '../components/FoodMap';
import {
  Search,
  Filter,
  MapPin,
  Clock,
  Utensils,
  CheckCircle,
  AlertCircle,
  Phone,
  Sparkles,
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';

export const DonationsFeed = () => {
  const { user, token, isNGO, quickLogin } = useAuth();
  const { liveEvent } = useSocket();

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [claimLoadingId, setClaimLoadingId] = useState(null);
  const [claimMessage, setClaimMessage] = useState(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [dietaryFilter, setDietaryFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (statusFilter !== 'ALL') params.append('status', statusFilter);
      if (typeFilter !== 'ALL') params.append('foodType', typeFilter);
      if (dietaryFilter !== 'ALL') params.append('dietaryType', dietaryFilter);

      const res = await fetch(`/api/donations?${params.toString()}`);
      const data = await res.json();
      if (res.ok) {
        setDonations(data);
      }
    } catch (err) {
      console.error('Failed to load donations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, [statusFilter, typeFilter, dietaryFilter]);

  // Refresh automatically on incoming websocket broadcast
  useEffect(() => {
    if (liveEvent) {
      fetchDonations();
    }
  }, [liveEvent]);

  // Handle claiming donation
  const handleClaim = async (donationId) => {
    if (!token) {
      setClaimMessage({
        type: 'error',
        text: 'Please sign in with an NGO or Volunteer account to claim food.'
      });
      return;
    }

    if (!isNGO && user?.role !== 'admin') {
      setClaimMessage({
        type: 'error',
        text: 'Only verified NGOs and Volunteers can claim food donations.'
      });
      return;
    }

    setClaimLoadingId(donationId);
    setClaimMessage(null);

    try {
      const res = await fetch(`/api/donations/${donationId}/claim`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();

      if (res.ok) {
        setClaimMessage({
          type: 'success',
          text: `Success! You have claimed "${data.donation?.title}". Pickup scheduled.`
        });
        fetchDonations();
      } else {
        setClaimMessage({
          type: 'error',
          text: data.message || 'Could not claim donation.'
        });
      }
    } catch (err) {
      setClaimMessage({ type: 'error', text: 'Network error while attempting to claim.' });
    } finally {
      setClaimLoadingId(null);
    }
  };

  const filteredDonations = donations.filter((item) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      item.title?.toLowerCase().includes(query) ||
      item.donor?.organizationName?.toLowerCase().includes(query) ||
      item.pickupLocation?.address?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Utensils className="w-7 h-7 text-emerald-600" />
            Live Surplus Food Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Browse real-time donations on the interactive map or list. Claim directly to dispatch collection.
          </p>
        </div>

        {/* Quick demo NGO button if not logged in as NGO */}
        {!isNGO && (
          <button
            onClick={() => quickLogin('ngo')}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold hover:bg-emerald-100 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Switch to Demo NGO (Test Claiming)</span>
          </button>
        )}
      </div>

      {/* Claim Alerts */}
      {claimMessage && (
        <div
          className={`p-4 rounded-xl flex items-start justify-between text-xs font-medium ${
            claimMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {claimMessage.type === 'success' ? (
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600" />
            )}
            <span>{claimMessage.text}</span>
          </div>
          <button
            onClick={() => setClaimMessage(null)}
            className="text-slate-400 hover:text-slate-600 ml-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* Filter and Search Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by meal, donor, or area..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Status Filter */}
        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-slate-700"
          >
            <option value="ALL">All Statuses (Active & Past)</option>
            <option value="AVAILABLE">🟢 Available Only</option>
            <option value="CLAIMED">🟡 Claimed / In Transit</option>
            <option value="DISTRIBUTED">🟣 Completed & Distributed</option>
          </select>
        </div>

        {/* Food Category */}
        <div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-slate-700"
          >
            <option value="ALL">All Food Types</option>
            <option value="cooked_meals">Cooked Meals & Buffets</option>
            <option value="raw_food">Raw / Uncooked Food</option>
            <option value="packaged_groceries">Packaged Groceries</option>
            <option value="baked_goods">Bakery & Breads</option>
            <option value="fruits_vegetables">Fresh Produce</option>
          </select>
        </div>

        {/* Dietary Filter */}
        <div>
          <select
            value={dietaryFilter}
            onChange={(e) => setDietaryFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-slate-700"
          >
            <option value="ALL">All Dietary Profiles</option>
            <option value="veg">Vegetarian</option>
            <option value="non-veg">Non-Vegetarian</option>
            <option value="vegan">Vegan</option>
          </select>
        </div>
      </div>

      {/* Main Content: Map on Top/Left, Cards on Right/Bottom */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Map Column */}
        <div className="lg:col-span-6 h-[460px] lg:h-[620px] sticky top-24">
          <FoodMap
            donations={filteredDonations}
            selectedDonation={selectedDonation}
            onSelectDonation={(d) => setSelectedDonation(d)}
          />
        </div>

        {/* Donation Cards Column */}
        <div className="lg:col-span-6 space-y-4 max-h-[620px] overflow-y-auto pr-1">
          {loading ? (
            <div className="text-center py-16 text-slate-400 text-sm">
              Loading available surplus listings...
            </div>
          ) : filteredDonations.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 space-y-2">
              <p className="font-semibold text-sm">No donations match your selected filters.</p>
              <p className="text-xs text-slate-400">Try clearing filters to see all available surplus food.</p>
            </div>
          ) : (
            filteredDonations.map((item) => {
              const isAvailable = item.status === 'AVAILABLE';
              const isClaimed = item.status === 'CLAIMED';
              const isDistributed = item.status === 'DISTRIBUTED';
              const isSelected = selectedDonation?._id === item._id;

              return (
                <div
                  key={item._id}
                  onClick={() => setSelectedDonation(item)}
                  className={`p-5 rounded-2xl bg-white border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-500 ring-2 ring-emerald-100 shadow-md'
                      : 'border-slate-200 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  {/* Top line: Badges & Quantity */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          isAvailable
                            ? 'bg-emerald-100 text-emerald-800'
                            : isClaimed
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {item.status}
                      </span>

                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 capitalize">
                        {item.foodType.replace('_', ' ')}
                      </span>

                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          item.dietaryType === 'veg'
                            ? 'bg-green-50 text-green-700'
                            : 'bg-orange-50 text-orange-700'
                        }`}
                      >
                        {item.dietaryType.toUpperCase()}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-lg font-extrabold text-slate-900">
                        {item.quantity.amount}
                      </span>{' '}
                      <span className="text-xs font-semibold text-slate-500">
                        {item.quantity.unit}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="mt-3">
                    <h3 className="font-bold text-slate-900 text-sm leading-snug">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* Metadata Row */}
                  <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{item.pickupLocation?.address}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-rose-600 font-medium">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Deadline: {new Date(item.pickupDeadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>

                  {/* Donor Info & Claim Action */}
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="text-[11px]">
                      <span className="text-slate-400">Donor: </span>
                      <span className="font-semibold text-slate-700">
                        {item.donor?.organizationName || item.donor?.name || 'Local Kitchen'}
                      </span>
                    </div>

                    {isAvailable && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClaim(item._id);
                        }}
                        disabled={claimLoadingId === item._id}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm shadow-emerald-200 transition-colors disabled:opacity-50 flex items-center gap-1.5"
                      >
                        {claimLoadingId === item._id ? (
                          'Locking Claim...'
                        ) : (
                          <>
                            <span>Claim for Pickup</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    )}

                    {isClaimed && (
                      <div className="text-[11px] text-amber-700 font-medium flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Claimed by {item.claimedBy?.organizationName || 'NGO Partner'}</span>
                      </div>
                    )}

                    {isDistributed && (
                      <div className="text-[11px] text-purple-700 font-medium flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>{item.peopleServed || item.quantity.amount} People Served</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
