import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Image as ImageIcon, MapPin, Calendar, DollarSign, Package, Info, ArrowRight } from 'lucide-react';
import MapComponent from '../components/MapComponent';

export default function CreateListing() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    materialType: 'plastic',
    quality: 'medium',
    quantity: 0,
    unit: 'kg',
    minPrice: 0,
    expiryDate: '',
    imageUrl: '',
    location: { lat: 20.5937, lng: 78.9629, address: '' }
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData({ ...formData, imageUrl: event.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        navigate('/');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-emerald-900">Create New Listing</h1>
        <p className="text-gray-500">List your waste material and start receiving bids from buyers.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Basic Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-emerald-100 space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 font-bold mb-2">
              <Package className="h-5 w-5" />
              <span>Product Details</span>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-emerald-900 mb-2">Listing Title</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g., 50kg Mixed Plastic Bottles"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-emerald-900 mb-2">Description</label>
              <textarea
                required
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="Describe the material, condition, and any specific details..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-semibold text-emerald-900 mb-2">Material Type</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={formData.materialType}
                  onChange={(e) => setFormData({ ...formData, materialType: e.target.value as any })}
                >
                  <option value="plastic">Plastic</option>
                  <option value="metal">Metal</option>
                  <option value="paper">Paper</option>
                  <option value="glass">Glass</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-900 mb-2">Quantity</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    required
                    min="0"
                    className="flex-1 px-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="Amount"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                  />
                  <select
                    className="w-24 px-2 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value as any })}
                  >
                    <option value="kg">kg</option>
                    <option value="ton">ton</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-emerald-900 mb-2">Quality</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={formData.quality}
                  onChange={(e) => setFormData({ ...formData, quality: e.target.value as any })}
                >
                  <option value="low">Low Quality</option>
                  <option value="medium">Medium Quality</option>
                  <option value="high">High Quality</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-emerald-100">
            <div className="flex items-center gap-2 text-emerald-700 font-bold mb-4">
              <MapPin className="h-5 w-5" />
              <span>Location & Pickup</span>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-emerald-900 mb-2">Pickup Address</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="Street address, City, State"
                value={formData.location.address}
                onChange={(e) => setFormData({ ...formData, location: { ...formData.location, address: e.target.value } })}
              />
            </div>
            <div className="h-64 rounded-2xl overflow-hidden border border-emerald-100">
              <MapComponent 
                isSelectable 
                onLocationSelect={(lat, lng) => setFormData({ ...formData, location: { ...formData.location, lat, lng } })} 
              />
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Image */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-emerald-100 space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 font-bold mb-2">
              <DollarSign className="h-5 w-5" />
              <span>Pricing & Expiry</span>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-emerald-900 mb-2">Minimum Price (₹)</label>
              <input
                type="number"
                required
                min="0"
                className="w-full px-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                value={formData.minPrice}
                onChange={(e) => setFormData({ ...formData, minPrice: Number(e.target.value) })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-emerald-900 mb-2">Bidding Expiry Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="datetime-local"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-emerald-100 space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 font-bold mb-2">
              <ImageIcon className="h-5 w-5" />
              <span>Product Image</span>
            </div>
            
            <div className="aspect-video bg-emerald-50 rounded-2xl border-2 border-dashed border-emerald-200 flex flex-col items-center justify-center text-emerald-600 p-4 text-center">
              {formData.imageUrl ? (
                <img src={formData.imageUrl} className="w-full h-full object-cover rounded-xl" alt="Preview" referrerPolicy="no-referrer" />
              ) : (
                <>
                  <ImageIcon className="h-10 w-10 mb-2 opacity-50" />
                  <p className="text-xs font-medium">Image URL for MVP</p>
                </>
              )}
            </div>
            
            <input
              type="url"
              className="w-full px-4 py-2 text-sm rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Paste image URL here..."
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            />
            
            <div>
              <label className="block text-sm font-semibold text-emerald-900 mb-2">Or Upload Image</label>
              <input
                type="file"
                accept="image/*"
                className="w-full px-4 py-2 text-sm rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                onChange={handleImageUpload}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-100 disabled:opacity-50"
          >
            {loading ? 'Publishing...' : 'Publish Listing'}
            <ArrowRight className="h-5 w-5" />
          </button>

          <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl flex gap-3">
            <Info className="h-5 w-5 text-amber-600 shrink-0" />
            <p className="text-xs text-amber-800 leading-relaxed">
              Ensure your location is accurate. Buyers use this to calculate distance and plan their pickup route.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
