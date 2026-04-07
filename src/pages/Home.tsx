import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { Search, Filter, Recycle, PlusCircle, ArrowRight, ShieldCheck, Zap, Globe, Award, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.materialType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || p.materialType === filter;
    return matchesSearch && matchesFilter;
  });

  const steps = [
    {
      title: 'List Your Waste',
      desc: 'Take a photo, describe your material, and set your minimum price.',
      icon: PlusCircle,
      color: 'bg-blue-500'
    },
    {
      title: 'Make Bids',
      desc: 'Access real-time bidding on nearby listings for faster, more convenient purchases.',
      icon: TrendingUp,
      color: 'bg-emerald-500'
    },
    {
      title: 'Get Paid',
      desc: 'Accept the best offer, schedule a pickup, and receive your payment.',
      icon: Award,
      color: 'bg-amber-500'
    }
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-emerald-950 text-white pt-16">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.3),transparent_70%)]" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[100px] rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold mb-6">
                <Zap className="h-4 w-4" />
                <span>The Future of Recycling is Here</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                Turn Your <span className="text-emerald-400">Waste</span> Into <span className="text-emerald-400">Wealth</span>
              </h1>
              <p className="text-emerald-100/80 text-xl mb-10 max-w-lg leading-relaxed">
                Connect with verified buyers, receive competitive bids, and get the best value for your scrap materials while saving the planet.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/register" 
                  className="bg-emerald-500 text-emerald-950 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-400 transition-all flex items-center gap-2 shadow-xl shadow-emerald-500/20"
                >
                  Get Started Now
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link 
                  to="/map" 
                  className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all"
                >
                  Explore Map
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-emerald-500 flex items-center justify-center">
                      <Recycle className="h-6 w-6 text-emerald-950" />
                    </div>
                    <div>
                      <p className="text-sm text-emerald-400 font-bold uppercase tracking-wider">Live Bidding</p>
                      <p className="text-lg font-bold">Scrap Metal Batch #42</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-emerald-400 font-bold uppercase">Highest Bid</p>
                    <p className="text-2xl font-mono font-bold text-white">₹1,240.00</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border ₹{i === 1 ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/10'}`}>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold">
                          U{i}
                        </div>
                        <div>
                          <p className="font-bold text-sm">Buyer {i}</p>
                          <p className="text-xs text-white/50">2 mins ago</p>
                        </div>
                      </div>
                      <p className="font-mono font-bold text-emerald-400">₹+{100 - i * 20}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-500/20 blur-[80px] rounded-full -z-10" />
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-blue-500/20 blur-[80px] rounded-full -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-emerald-950 mb-4">How Waste2Money Works</h2>
          <p className="text-gray-500 text-lg">Our platform makes it easy to monetize your waste materials in three simple steps.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              <div className={`h-16 w-16 rounded-2xl ${step.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                <step.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-emerald-950 mb-3">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.desc}</p>
              {i < 2 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-px bg-emerald-100 -z-10" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Listings Section */}
      <section id="browse" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold text-emerald-950 mb-4">Browse Recent Listings</h2>
            <p className="text-gray-500">Explore materials available for bidding in your area. Use filters to find specific types.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-1 sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input 
                type="text" 
                placeholder="Search materials..." 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-6 mb-8 no-scrollbar">
          {['all', 'plastic', 'metal', 'paper', 'glass', 'other'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 rounded-full font-bold capitalize transition-all whitespace-nowrap border ${
                filter === f 
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-200' 
                : 'bg-white text-emerald-700 border-emerald-100 hover:bg-emerald-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-80 bg-gray-100 animate-pulse rounded-3xl" />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product: any) => (
              // @ts-ignore
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[2.5rem] border border-dashed border-emerald-200">
            <div className="bg-emerald-50 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-emerald-900 mb-2">No listings found</h3>
            <p className="text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-600 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Ready to start making money from waste?</h2>
            <p className="text-emerald-50 text-xl mb-12 opacity-90">
              Join thousands of sellers and buyers on the most trusted waste bidding platform. 
              Sign up today and make your first listing in minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/register" 
                className="w-full sm:w-auto bg-white text-emerald-600 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-emerald-50 transition-all shadow-xl"
              >
                Sign Up Now
              </Link>
              <Link 
                to="/login" 
                className="w-full sm:w-auto bg-emerald-700/50 backdrop-blur-md border border-emerald-400/30 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-emerald-700 transition-all"
              >
                Login to Account
              </Link>
            </div>
          </div>
          {/* Decorative background */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <Recycle size={600} className="absolute -top-40 -left-40 rotate-12" />
            <TrendingUp size={400} className="absolute -bottom-20 -right-20 -rotate-12" />
          </div>
        </div>
      </section>

      {/* Footer-like section */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-emerald-100 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Recycle className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold text-emerald-900 tracking-tight">Waste2Money</span>
          </div>
          <div className="flex gap-8 text-sm font-bold text-emerald-900/60 uppercase tracking-widest">
            <Link to="/map" className="hover:text-emerald-600 transition-colors">Explore</Link>
            <Link to="/login" className="hover:text-emerald-600 transition-colors">Login</Link>
            <Link to="/register" className="hover:text-emerald-600 transition-colors">Sign Up</Link>
          </div>
          <p className="text-gray-400 text-sm">© 2026 Waste2Money. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating Action Button - Only for logged in users or just keep it for everyone with redirect */}
      <Link 
        to="/create" 
        className="fixed bottom-8 right-8 bg-emerald-600 text-white h-16 w-16 rounded-full shadow-2xl flex items-center justify-center hover:bg-emerald-700 transition-all hover:scale-110 z-50 group"
      >
        <PlusCircle className="h-8 w-8" />
        <span className="absolute right-full mr-4 bg-emerald-900 text-white px-3 py-1 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Create Listing
        </span>
      </Link>
    </div>
  );
}
