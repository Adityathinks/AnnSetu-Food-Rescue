import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Utensils,
  MapPin,
  Clock,
  AlertCircle,
  CheckCircle2,
  Phone,
  FileText,
  Sparkles
} from 'lucide-react';

export const PostDonation = () => {
  const { user, token, quickLogin } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    foodType: 'cooked_meals',
    dietaryType: 'veg',
    amount: '',
    unit: 'servings',
    pickupHours: '4', // 4 hours from now
    address: user?.address || 'Grand Horizon Banquet Gate 2, MG Road',
    lng: '77.6080',
    lat: '12.9750',
    contactPhone: user?.phone || '+91 98450 11223',
    notes: 'Kept warm in insulated food pans. Please bring hygienic collection containers.'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      setError('Please log in with a Donor account to report food surplus.');
      return;
    }

    setLoading(true);
    setError(null);

    const deadline = new Date(Date.now() + Number(formData.pickupHours) * 60 * 60 * 1000);

    const payload = {
      title: formData.title,
      description: formData.description,
      foodType: formData.foodType,
      dietaryType: formData.dietaryType,
      quantity: {
        amount: Number(formData.amount),
        unit: formData.unit
      },
      preparationTime: new Date(),
      pickupDeadline: deadline,
      coordinates: [parseFloat(formData.lng), parseFloat(formData.lat)],
      address: formData.address,
      contactPhone: formData.contactPhone,
      notes: formData.notes
    };

    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to submit donation');
      }

      setSuccess(true);
      setTimeout(() => {
        navigate('/donor/my-donations');
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-3">
            <Utensils className="w-3.5 h-3.5" />
            Food Donor Portal
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Report Available Surplus Food
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Provide details about the food quantity, preparation time, and collection deadline so nearby volunteers can mobilize.
          </p>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Donation published successfully! Real-time alerts sent to nearby NGOs. Redirecting...</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Meal / Item Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 50 Servings of Veg Biryani & Paneer Curry"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Description & Packaging Details
            </label>
            <textarea
              rows={3}
              placeholder="Detail how food is stored, temperature status, hygiene measures..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Food Type and Dietary Profile */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Food Category
              </label>
              <select
                value={formData.foodType}
                onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="cooked_meals">Cooked Meals / Buffet</option>
                <option value="raw_food">Raw / Uncooked Ingredients</option>
                <option value="packaged_groceries">Packaged Groceries</option>
                <option value="baked_goods">Breads & Bakery Items</option>
                <option value="fruits_vegetables">Fresh Fruits & Vegetables</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Dietary Type
              </label>
              <select
                value={formData.dietaryType}
                onChange={(e) => setFormData({ ...formData, dietaryType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="veg">Vegetarian</option>
                <option value="non-veg">Non-Vegetarian</option>
                <option value="vegan">Vegan</option>
              </select>
            </div>
          </div>

          {/* Quantity Amount and Unit */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Quantity Amount *
              </label>
              <input
                type="number"
                min="1"
                required
                placeholder="e.g. 60"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Unit of Measure
              </label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="servings">Servings (Individual Portions)</option>
                <option value="kg">Kilograms (Kg)</option>
                <option value="boxes">Boxes / Cartons</option>
                <option value="packets">Packets</option>
              </select>
            </div>
          </div>

          {/* Pickup Window */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Pickup Time Window *
            </label>
            <select
              value={formData.pickupHours}
              onChange={(e) => setFormData({ ...formData, pickupHours: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="2">Urgent: Within 2 Hours</option>
              <option value="4">Standard: Within 4 Hours</option>
              <option value="8">Within 8 Hours</option>
              <option value="24">Within 24 Hours (Bakery / Produce)</option>
            </select>
            <p className="text-[11px] text-slate-400 mt-1">
              Food must be claimed and collected before this deadline to maintain food safety standards.
            </p>
          </div>

          {/* Pickup Address & Coordinates */}
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Pickup Address & Gate *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Hotel Grand Horizon, Loading Dock 2, MG Road"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Longitude (GeoJSON)
                </label>
                <input
                  type="text"
                  value={formData.lng}
                  onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Latitude (GeoJSON)
                </label>
                <input
                  type="text"
                  value={formData.lat}
                  onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50"
                />
              </div>
            </div>
          </div>

          {/* Contact Phone & Notes */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Dispatch Contact Phone
              </label>
              <input
                type="text"
                placeholder="+91 98450 11223"
                value={formData.contactPhone}
                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Special Transport Notes
              </label>
              <input
                type="text"
                placeholder="e.g. Bring insulated pots / cartons"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-md shadow-emerald-200 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{loading ? 'Broadcasting...' : 'Publish Surplus Food Listing'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
