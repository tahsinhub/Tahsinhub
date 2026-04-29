import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Truck, Zap, LayoutDashboard, ShoppingCart } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const FEATURED_PRODUCTS = [
  { id: '13', name: 'Meperfluthrin 95% TC - Quick Knock Down Chemical', price: 1200, imageUrl: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=800', category: 'Chemicals', description: "CAS No.: 271241-14-6. High-efficiency insecticide material designed for mosquito coils and liquid vaporizers. Provides rapid knock-down effect. Formulated and tested by Tahsin's HUB for safety and effectiveness." },
  { id: '14', name: 'Solid Meperfluthrin Stone - 95% Pesticide Material', price: 0, imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9d3434195?q=80&w=800', category: 'Chemicals', description: "CAS No.: 271241-14-6. Solid stone form of Meperfluthrin. High purity 95% TC. Ideal for long-lasting mosquito protection. Tahsin's HUB quality guaranteed low toxicity formula." },
  { id: '15', name: 'Premium Silk Embroidered Saree - Elegant Festive Wear', price: 18500, imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800', category: 'Fashion', description: 'Exquisite silk saree imported from heritage weavers. Features intricate gold zari embroidery. Perfect for premium festive occasions. Quality checked by Tahsin\'s HUB.' },
  { id: '16', name: 'Advanced Korean Glass Skin Care Set - 5 Steps', price: 12500, imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800', category: 'Beauty', description: 'Authentic 5-step skincare routine imported directly from Seoul. Formulated for deep hydration and youthful glow. All products are dermatologically tested for Tahsin\'s HUB customers.' },
  { id: '1', name: 'iPhone 15 Pro Max - 256GB - Titanium Blue', price: 165000, imageUrl: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800', category: 'Smartphones' },
  { id: '2', name: 'Apple MacBook Pro M3 Max - 14-inch - 32GB RAM', price: 345000, imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800', category: 'Laptops' },
  { id: '3', name: 'Sony Alpha a7 IV Mirrorless Camera with 28-70mm Lens', price: 275000, imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800', category: 'Photography' },
  { id: '4', name: 'DJI Mavic 3 Pro Drone with Hasselblad Camera', price: 235000, imageUrl: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=800', category: 'Drones' },
];

const JUST_FOR_YOU_PRODUCTS = [
  { id: '17', name: 'Luxury Italian Leather Designer Handbag', price: 45000, imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800', category: 'Fashion', description: 'Premium top-grain leather handbag imported from Milan. Hand-stitched for durability and unmatched style. A hallmark of fashion and utility from Tahsin\'s HUB.' },
  { id: '18', name: 'Professional 120-Color Ultra Matte Palette', price: 8500, imageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800', category: 'Beauty', description: 'High-pigment professional makeup palette imported for makeup enthusiasts. Long-lasting, cruelty-free, and skin-friendly formulation. Trusted by professionals at Tahsin\'s HUB.' },
  { id: '5', name: 'Samsung Galaxy S24 Ultra - 512GB - Titanium Gray', price: 145000, imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800', category: 'Smartphones' },
  { id: '6', name: 'ASUS ROG Strix Scar 18 Gaming Laptop - RTX 4090', price: 425000, imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800', category: 'Gaming' },
  { id: '7', name: 'Dyson V15 Detect Absolute Cordless Vacuum', price: 82000, imageUrl: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?q=80&w=800', category: 'Home' },
  { id: '8', name: 'Herman Miller Aeron Chair - Graphite', price: 185000, imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800', category: 'Furniture' },
  { id: '9', name: 'Sennheiser HD 800 S High-Resolution Headphones', price: 195000, imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800', category: 'Audio' },
  { id: '10', name: 'LG 48" C3 Series OLED evo 4K Smart TV', price: 125000, imageUrl: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=800', category: 'TV & Home Video' },
  { id: '11', name: 'Breville Barista Express Espresso Machine', price: 78000, imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800', category: 'Small Appliances' },
  { id: '12', name: 'Apple Watch Ultra 2 - Rugged Titanium', price: 92000, imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800', category: 'Watches' },
];

const CATEGORIES = [
  { name: 'Chemicals', image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=800' },
  { name: 'Fashion', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800' },
  { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=800' },
  { name: 'Smartphones', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800' },
  { name: 'Laptops', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800' },
  { name: 'Photography', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800' },
  { name: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800' },
  { name: 'Gaming', image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800' },
  { name: 'Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800' },
];

export default function Home() {
  return (
    <div className="bg-[#f4f4f4] pb-12">
      {/* Hero Section with Sidebar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex flex-col lg:flex-row gap-4 h-full md:h-[400px]">
          {/* Categories Sidebar */}
          <aside className="hidden lg:block w-52 bg-white rounded shadow-sm border border-gray-100 flex-shrink-0">
            <div className="py-2">
              {[
                'Chemicals', 'Fashion', 'Beauty', 'Electronics', 'Health', 'Home & Lifestyle', 
                'Sports & Outdoor', 'Automotive', 'Groceries', 'Toys & Games',
                'Watches & Jewelry'
              ].map((cat) => (
                <Link 
                  key={cat} 
                  to={`/shop?category=${cat.toLowerCase()}`}
                  className="flex items-center justify-between px-4 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 transition-colors"
                >
                  {cat}
                  <ArrowRight className="h-2 w-2 opacity-30" />
                </Link>
              ))}
            </div>
          </aside>

          {/* Hero Slider */}
          <div className="flex-1 relative overflow-hidden rounded shadow-sm bg-gray-900 group">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000"
              alt="Hero Banner"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent flex items-center px-8 lg:px-16">
              <div className="max-w-md">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-4"
                >
                  <span className="inline-block bg-orange-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">
                    Premium Tech Hub
                  </span>
                  <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
                    Latest Flagships <br /> 
                    <span className="text-orange-500">Luxury Gadgets</span>
                  </h1>
                  <p className="text-sm text-gray-200">
                    Get the world's most premium tech delivered to your doorstep. Exclusive deals on iPhone 15, MacBook Pro, and high-end Cameras.
                  </p>
                  <div className="pt-4 flex gap-3">
                    <Link to="/shop" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded text-sm font-bold shadow-lg shadow-orange-500/20 transition-all">
                      Shop Now
                    </Link>
                    <button className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md px-8 py-3 rounded text-sm font-bold transition-all">
                      Learn More
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {[
          { icon: Zap, label: 'Flash Sale', color: 'text-orange-500', bg: 'bg-orange-50' },
          { icon: Truck, label: 'Free Shipping', color: 'text-blue-500', bg: 'bg-blue-50' },
          { icon: Star, label: 'Premium', color: 'text-yellow-500', bg: 'bg-yellow-50' },
          { icon: Shield, label: 'Global', color: 'text-purple-500', bg: 'bg-purple-50' },
          { icon: LayoutDashboard, label: 'Categories', color: 'text-green-500', bg: 'bg-green-50' },
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col lg:flex-row items-center gap-3 bg-white p-3 rounded shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
            <div className={cn("p-2 rounded-full", item.bg, item.color)}>
              <item.icon className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-gray-700 group-hover:text-orange-500">{item.label}</span>
          </div>
        ))}
      </section>

      {/* Flash Sale Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        <div className="bg-white rounded p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <h2 className="text-lg font-bold text-orange-500 uppercase tracking-tight">Flash Sale</h2>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 font-medium italic">Ending in</span>
                <div className="flex gap-1 text-white text-xs font-bold">
                  <span className="bg-orange-500 px-1.5 py-0.5 rounded">02</span>
                  <span className="text-orange-500">:</span>
                  <span className="bg-orange-500 px-1.5 py-0.5 rounded">45</span>
                  <span className="text-orange-500">:</span>
                  <span className="bg-orange-500 px-1.5 py-0.5 rounded">12</span>
                </div>
              </div>
            </div>
            <Link to="/shop" className="text-sm font-bold text-orange-500 hover:underline">SHOP MORE</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Banners */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        <h2 className="text-lg font-bold text-gray-800 mb-4 uppercase">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {CATEGORIES.map((cat, idx) => (
            <Link key={idx} to="/shop" className="group bg-white rounded overflow-hidden shadow-sm hover:shadow-md transition-all">
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="p-3 text-center border-t border-gray-50">
                <h3 className="text-xs font-bold text-gray-700 group-hover:text-orange-500 truncate">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Just For You Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex items-center justify-between mb-4 pb-1 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800 uppercase tracking-tight">Just For You</h2>
          <Link to="/shop" className="text-xs font-bold text-gray-500 hover:text-orange-500">VIEW MORE</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {JUST_FOR_YOU_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <button className="border border-orange-500 text-orange-500 px-12 py-2.5 text-sm font-bold rounded hover:bg-orange-500 hover:text-white transition-colors uppercase tracking-widest">
            Load More
          </button>
        </div>
      </section>

      {/* Newsletter / App Download */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 mb-8">
        <div className="bg-orange-500 rounded p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative z-10 space-y-4 text-white max-w-lg">
            <h2 className="text-3xl font-black tracking-tight leading-tight uppercase">Subscribe to Tahsin's <br /> HUB Rewards</h2>
            <p className="text-orange-50 font-medium opacity-90">Get exclusive deals, new arrivals alerts, and a ৳50 voucher on your first order via app!</p>
            <form className="flex flex-col sm:flex-row gap-2 pt-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/10 border border-white/30 rounded px-6 py-3 text-sm font-medium text-white placeholder:text-white/60 focus:outline-none focus:bg-white/20"
              />
              <button className="bg-gray-900 text-white px-8 py-3 rounded text-sm font-bold uppercase tracking-wider hover:bg-black transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
          <div className="hidden lg:block absolute right-0 bottom-0 top-0 w-1/3 opacity-10">
            <ShoppingCart className="w-full h-full transform -rotate-12 translate-x-12 translate-y-12" />
          </div>
        </div>
      </section>
    </div>
  );
}
