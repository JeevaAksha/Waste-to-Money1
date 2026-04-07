import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Product, Bid, User } from '../types';
import { MapPin, Clock, ShieldCheck, DollarSign, Gavel, User as UserIcon, Calendar, ArrowLeft, Trophy } from 'lucide-react';
import MapComponent from '../components/MapComponent';
import { formatDistanceToNow } from 'date-fns';
import { calculateDistance } from '../lib/utils';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [bids, setBids] = useState<Bid[]>([]);
  const [bidAmount, setBidAmount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const currentUserStr = localStorage.getItem('user');
  const currentUser = currentUserStr ? JSON.parse(currentUserStr) : null;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/products`);
        const data = await res.json();
        const found = data.find((p: Product) => p.id === id);
        if (found) {
          setProduct(found);
          setBidAmount((found.highestBid || found.minPrice) + 1);
        }
        setLoading(false);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [id]);

  const handlePlaceBid = async () => {
    if (!currentUser) return navigate('/login');
    setError('');

    try {
      const res = await fetch('/api/bids', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ productId: id, amount: bidAmount }),
      });

      const data = await res.json();
      if (res.ok) {
        // Refresh product data
        window.location.reload();
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to place bid');
    }
  };

  if (loading) return <div className="p-20 text-center">Loading...</div>;
  if (!product) return <div className="p-20 text-center">Product not found</div>;

  const isExpired = new Date(product.expiryDate) < new Date();
  const isOwner = currentUser?.id === product.sellerId;
  const canRewardRequest = currentUser?.transactionsCount >= 15;

  const markers = [
    { id: product.id, position: [product.location.lat, product.location.lng] as [number, number], popupText: `Pickup: ${product.title}` }
  ];

  if (currentUser?.location) {
    markers.push({
      id: 'buyer-location',
      position: [currentUser.location.lat, currentUser.location.lng] as [number, number],
      popupText: 'Your Location'
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-emerald-600 font-semibold mb-6 hover:translate-x-1 transition-transform">
        <ArrowLeft className="h-5 w-5" />
        Back to Listings
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Images & Map */}
        <div className="space-y-8">
          <div className="aspect-video rounded-3xl overflow-hidden border border-emerald-100 shadow-lg">
            <img 
              src={product.imageUrl } 
              className="w-full h-full object-cover" 
              alt={product.title}
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="bg-white p-6 rounded-3xl border border-emerald-100">
            <h3 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-emerald-600" />
              Pickup & Delivery Route
            </h3>
            <div className="h-64 rounded-2xl overflow-hidden border border-emerald-50">
              <MapComponent 
                center={[product.location.lat, product.location.lng]} 
                zoom={10}
                markers={markers}
              />
            </div>
            <div className="mt-4 space-y-2">
              <p className="text-gray-600 text-sm flex items-center gap-2">
                <span className="font-bold text-emerald-700">Pickup:</span> {product.location.address}
              </p>
              {currentUser?.location && (
                <p className="text-gray-600 text-sm flex items-center gap-2">
                  <span className="font-bold text-blue-700">Distance:</span> 
                  {calculateDistance(product.location.lat, product.location.lng, currentUser.location.lat, currentUser.location.lng).toFixed(2)} km from you
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right: Info & Bidding */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                {product.materialType}
              </span>
              <span className="bg-emerald-900 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
                {product.quantity} {product.unit}
              </span>
              <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                {product.quality} Quality
              </span>
            </div>
            <h1 className="text-4xl font-bold text-emerald-900 mb-4">{product.title}</h1>
            <p className="text-gray-600 leading-relaxed text-lg">{product.description}</p>
          </div>

          <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <p className="text-emerald-700 font-semibold mb-1">Current Highest Bid</p>
                  <h2 className="text-5xl font-black text-emerald-900">₹{product.highestBid || product.minPrice}</h2>
                </div>
                <div className="text-right">
                  <p className="text-emerald-700 font-semibold mb-1">Time Remaining</p>
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-xl">
                    <Clock className="h-5 w-5" />
                    <span>{isExpired ? 'Expired' : formatDistanceToNow(new Date(product.expiryDate))}</span>
                  </div>
                </div>
              </div>

              {!isExpired && !isOwner && (
                <div className="space-y-4">
                  {error && <p className="text-red-600 text-sm font-medium">{error}</p>}
                  <div className="flex gap-4">
                    <div className="relative flex-1">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600 h-5 w-5" />
                      <input 
                        type="number" 
                        className="w-full pl-10 pr-4 py-4 rounded-2xl border-2 border-emerald-200 focus:outline-none focus:border-emerald-500 text-xl font-bold"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(Number(e.target.value))}
                        min={(product.highestBid || product.minPrice) + 1}
                      />
                    </div>
                    <button 
                      onClick={handlePlaceBid}
                      className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-emerald-200"
                    >
                      <Gavel className="h-6 w-6" />
                      Place Bid
                    </button>
                  </div>

                  {canRewardRequest && (
                    <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-emerald-200 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Trophy className="h-6 w-6 text-amber-500" />
                        <div>
                          <p className="text-sm font-bold text-emerald-900">Reward Unlocked!</p>
                          <p className="text-xs text-emerald-700">Directly request this product</p>
                        </div>
                      </div>
                      <button className="bg-amber-500 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-amber-600 transition-colors">
                        Request Now
                      </button>
                    </div>
                  )}
                </div>
              )}

              {isOwner && (
                <div className="bg-white/50 p-6 rounded-2xl border border-emerald-200">
                  <h4 className="font-bold text-emerald-900 mb-4">Seller Controls</h4>
                  <p className="text-sm text-emerald-700 mb-4">You can accept the highest bid or choose a preferred buyer once the timer expires.</p>
                  <button className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold opacity-50 cursor-not-allowed">
                    Manage Bidders
                  </button>
                </div>
              )}
            </div>
            <div className="absolute right-0 top-0 opacity-5 pointer-events-none">
              <Gavel size={200} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded-2xl border border-emerald-100 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Verified</p>
                <p className="text-sm font-bold text-emerald-900">Secure Bidding</p>
              </div>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-emerald-100 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Pickup</p>
                <p className="text-sm font-bold text-emerald-900">Flexible Schedule</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
