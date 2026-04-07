import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Product } from '../types';
import { formatDistanceToNow } from 'date-fns';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const isExpired = new Date(product.expiryDate) < new Date();

  return (
    <div className="bg-white rounded-xl border border-emerald-100 overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="relative h-48 overflow-hidden">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full bg-emerald-50" />
        )}
        <div className="absolute top-2 right-2 flex gap-2">
          <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase ${
            product.quality === 'high' ? 'bg-emerald-500 text-white' : 
            product.quality === 'medium' ? 'bg-amber-500 text-white' : 'bg-gray-500 text-white'
          }`}>
            {product.quality} Quality
          </span>
        </div>
        {isExpired && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-bold text-lg uppercase tracking-widest">Expired</span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-emerald-900 text-lg truncate">{product.title}</h3>
          <span className="text-emerald-600 font-mono font-bold">₹{product.highestBid || product.minPrice}</span>
        </div>
        
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
            {product.materialType}
          </span>
          <span className="text-emerald-900 font-bold text-xs">
            {product.quantity} {product.unit}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{formatDistanceToNow(new Date(product.expiryDate), { addSuffix: true })}</span>
          </div>
          <div className="flex items-center gap-1">
            <ShieldCheck className="h-3 w-3 text-emerald-500" />
            <span>{product.bidCount || 0} bids</span>
          </div>
        </div>

        <Link 
          to={`/product/${product.id}`}
          className="w-full flex items-center justify-center gap-2 bg-emerald-50 text-emerald-700 py-2 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-colors"
        >
          View Details
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
