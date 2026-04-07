export interface User {
  id: string;
  email: string;
  name: string;
  role: 'buyer' | 'seller' | 'hybrid';
  location: { lat: number; lng: number };
  rating: number;
  transactionsCount: number;
  verified: boolean;
}

export interface Product {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  materialType: 'plastic' | 'metal' | 'paper' | 'glass' | 'other';
  quality: 'low' | 'medium' | 'high';
  quantity: number;
  unit: 'kg' | 'ton';
  location: { lat: number; lng: number; address?: string };
  minPrice: number;
  expiryDate: string;
  imageUrl: string;
  status: 'active' | 'sold' | 'expired';
  highestBid?: number;
  bidCount?: number;
  createdAt: string;
}

export interface Bid {
  id: string;
  productId: string;
  buyerId: string;
  amount: number;
  timestamp: string;
}

export interface Transaction {
  id: string;
  productId: string;
  sellerId: string;
  buyerId: string;
  amount: number;
  paymentMethod: 'online' | 'in-person';
  status: 'completed' | 'pending';
  timestamp: string;
}
