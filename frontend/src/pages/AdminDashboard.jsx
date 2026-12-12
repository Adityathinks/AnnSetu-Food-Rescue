import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  ShieldCheck,
  Users,
  Utensils,
  HeartHandshake,
  CheckCircle,
  XCircle,
  Building2,
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';

export const AdminDashboard = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'users'
  const [verifyLoadingId, setVerifyLoadingId] = useState(null);

  const fetchAdminData = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const [statsRes, usersRes] = await Promise.all([
        fetch('/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/users', { headers: { Authorization: `Bearer ${token}` } })
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (usersRes.ok) setUsers(await usersRes.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [token]);

  const handleToggleVerify = async (userId) => {
    try {
      setVerifyLoadingId(userId);
      const res = await fetch(`/api/admin/users/${userId}/verify`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setVerifyLoadingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-7 h-7 text-indigo-600" />
            Platform Administration & Governance
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            System metrics, stakeholder verification, and food rescue audit trails.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'overview'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Impact Overview
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'users'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Manage Users & NGOs ({users.length})
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16 text-sm text-slate-400">Loading admin metrics...</div>
      ) : activeTab === 'overview' ? (
        <div className="space-y-8">
          {/* KPI Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Total Food Rescued
                </span>
                <Utensils className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-3xl font-extrabold text-slate-900">
                {stats?.totalQuantity || 0}
              </div>
              <div className="text-[11px] text-emerald-600 font-medium">Portions / Kg saved from waste</div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  People Nourished
                </span>
                <HeartHandshake className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-3xl font-extrabold text-slate-900">
                {stats?.totalPeopleServed || 0}
              </div>
              <div className="text-[11px] text-blue-600 font-medium">Headcount in shelters & communities</div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Active Donors
                </span>
                <Building2 className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-3xl font-extrabold text-slate-900">
                {stats?.totalDonors || 0}
              </div>
              <div className="text-[11px] text-amber-600 font-medium">Restaurants, caterers & hostels</div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Partner NGOs
                </span>
                <Users className="w-4 h-4 text-purple-600" />
              </div>
              <div className="text-3xl font-extrabold text-slate-900">
                {stats?.totalNGOs || 0}
              </div>
              <div className="text-[11px] text-purple-600 font-medium">Registered collection units</div>
            </div>
          </div>

          {/* Breakdown & Status Funnel */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Status funnel */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Layers className="w-4 h-4 text-slate-600" />
                Donation Pipeline Distribution
              </h3>

              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Available for Claiming</span>
                    <span>{stats?.availableDonations || 0}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full"
                      style={{
                        width: `${Math.min(100, ((stats?.availableDonations || 0) / (stats?.totalDonations || 1)) * 100)}%`
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Claimed / In Transit</span>
                    <span>{stats?.claimedDonations || 0}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-amber-500 h-full rounded-full"
                      style={{
                        width: `${Math.min(100, ((stats?.claimedDonations || 0) / (stats?.totalDonations || 1)) * 100)}%`
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Successfully Distributed</span>
                    <span>{stats?.completedDonations || 0}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-purple-500 h-full rounded-full"
                      style={{
                        width: `${Math.min(100, ((stats?.completedDonations || 0) / (stats?.totalDonations || 1)) * 100)}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Food Categories */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Utensils className="w-4 h-4 text-slate-600" />
                Rescued Surplus by Category
              </h3>

              <div className="space-y-2 pt-2">
                {stats?.categoryStats?.map((cat) => (
                  <div
                    key={cat._id}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 text-xs"
                  >
                    <span className="font-semibold text-slate-800 capitalize">
                      {cat._id.replace('_', ' ')}
                    </span>
                    <span className="font-bold text-emerald-700">
                      {cat.quantity} portions ({cat.count} listings)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Users & NGO Management Table */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">Registered Stakeholders Directory</h3>
            <span className="text-xs text-slate-500 font-medium">Total: {users.length} users</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-4">Name / Contact</th>
                  <th className="py-3 px-4">Organization</th>
                  <th className="py-3 px-4">Platform Role</th>
                  <th className="py-3 px-4">Address</th>
                  <th className="py-3 px-4">Verification Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{u.name}</div>
                      <div className="text-slate-400 text-[11px]">{u.email}</div>
                    </td>

                    <td className="py-3.5 px-4 font-semibold text-slate-800">
                      {u.organizationName || 'Individual'}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider ${
                          u.role === 'admin'
                            ? 'bg-indigo-100 text-indigo-800'
                            : u.role === 'donor'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 max-w-[200px] truncate">
                      {u.address || 'Not specified'}
                    </td>

                    <td className="py-3.5 px-4">
                      {u.isVerified ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
                          <XCircle className="w-3.5 h-3.5 text-slate-400" />
                          Unverified
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      {u.role !== 'admin' && (
                        <button
                          onClick={() => handleToggleVerify(u._id)}
                          disabled={verifyLoadingId === u._id}
                          className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                            u.isVerified
                              ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              : 'bg-emerald-600 text-white hover:bg-emerald-700'
                          }`}
                        >
                          {verifyLoadingId === u._id
                            ? '...'
                            : u.isVerified
                            ? 'Revoke'
                            : 'Verify NGO'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
