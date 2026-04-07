import React, { useState, useEffect } from 'react';
import MapComponent from '../components/MapComponent';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';

export default function MapView() {
  const [products, setProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const markers = products.map(p => ({
    id: p.id,
    position: [p.location.lat, p.location.lng] as [number, number],
    popupText: p.title
  }));

  return (
    <div className="h-[calc(100vh-64px)] w-full">
      <MapComponent 
        markers={markers} 
        zoom={5}
      />
      <div className="absolute top-20 left-4 z-[1000] bg-white p-4 rounded-2xl shadow-xl border border-emerald-100 max-w-xs">
        <h3 className="font-bold text-emerald-900 mb-2">Nearby Waste Listings</h3>
        <p className="text-xs text-gray-500 mb-4">Explore waste materials available for bidding in your region.</p>
        <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
          {products.map(p => (
            <button 
              key={p.id}
              onClick={() => navigate(`/product/${p.id}`)}
              className="w-full text-left p-2 rounded-lg hover:bg-emerald-50 transition-colors border border-transparent hover:border-emerald-100"
            >
              <p className="text-sm font-bold text-emerald-900 truncate">{p.title}</p>
              <p className="text-[10px] text-emerald-600 font-bold uppercase">{p.materialType} • {p.quantity}{p.unit} • ₹{p.highestBid || p.minPrice}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
