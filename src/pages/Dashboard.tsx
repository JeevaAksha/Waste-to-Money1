import React, { useState, useEffect } from 'react';
import { User, Product, Transaction } from '../types';
import { LayoutDashboard, Package, Gavel, CreditCard, Trophy, Star, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [myProducts, setMyProducts] = useState<Product[]>([]);
  const [myBids, setMyBids] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const u = JSON.parse(userStr);
      setUser(u);
      
      // Fetch user specific data
      fetch('/api/products')
        .then(res => res.json())
        .then(data => {
          setMyProducts(data.filter((p: Product) => p.sellerId === u.id));
          setLoading(false);
        });
    }
  }, []);

  if (!user) return <div className="p-20 text-center">Please login to view dashboard</div>;

  const rewardProgress = Math.min((user.transactionsCount / 15) * 100, 100);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Sidebar Profile */}
        <div className="w-full md:w-80 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-emerald-100 text-center">
            <div className="h-24 w-24 rounded-3xl bg-emerald-600 mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
              {user.name.charAt(0)}
            </div>
            <h2 className="text-2xl font-bold text-emerald-900">{user.name}</h2>
            <p className="text-gray-500 text-sm mb-4 capitalize">{user.role} Account</p>
            
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < 4 ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-emerald-50">
              <div>
                <p className="text-2xl font-bold text-emerald-900">{user.transactionsCount}</p>
                <p className="text-xs text-gray-400 font-bold uppercase">Deals</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-900">4.8</p>
                <p className="text-xs text-gray-400 font-bold uppercase">Rating</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-900 p-6 rounded-3xl text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="h-6 w-6 text-amber-400" />
                <h3 className="font-bold">Reward Program</h3>
              </div>
              <p className="text-emerald-100 text-sm mb-4">Complete 15 deals to unlock direct purchase requests!</p>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-2">
                <div 
                  className="h-full bg-amber-400 transition-all duration-1000" 
                  style={{ width: `${rewardProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase text-emerald-300">
                <span>{user.transactionsCount} Deals</span>
                <span>15 Deals Goal</span>
              </div>
            </div>
            <TrendingUp className="absolute -right-4 -bottom-4 h-32 w-32 text-white/5" />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-emerald-100 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <Package className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-900">{myProducts.length}</p>
                <p className="text-sm text-gray-500 font-medium">My Listings</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-emerald-100 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
                <Gavel className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-900">8</p>
                <p className="text-sm text-gray-500 font-medium">Active Bids</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-emerald-100 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                <CreditCard className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-900">₹{user.transactionsCount * 12}</p>
                <p className="text-sm text-gray-500 font-medium">Total Earned</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-emerald-100 overflow-hidden">
            <div className="p-6 border-b border-emerald-50 flex justify-between items-center">
              <h3 className="text-xl font-bold text-emerald-900">Recent Activity</h3>
              <button className="text-emerald-600 text-sm font-bold hover:underline">View All</button>
            </div>
            <div className="divide-y divide-emerald-50">
              {myProducts.length > 0 ? myProducts.map(product => (
                <div key={product.id} className="p-6 flex items-center justify-between hover:bg-emerald-50/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl overflow-hidden">
                      <img src={product.imageUrl} className="h-full w-full object-cover" alt="" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="font-bold text-emerald-900">{product.title}</p>
                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Listed on {format(new Date(product.createdAt), 'MMM dd, yyyy')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-600">₹{product.highestBid || product.minPrice}</p>
                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${
                      product.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {product.status}
                    </span>
                  </div>
                </div>
              )) : (
                <div className="p-12 text-center text-gray-500">
                  <Package className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>No recent activity found.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
