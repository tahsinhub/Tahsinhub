import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';

const ALL_PRODUCTS = [
  { id: '13', name: 'Meperfluthrin 95% TC - Quick Knock Down Chemical', price: 1200, imageUrl: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=800', category: 'Chemicals', description: "CAS No.: 271241-14-6. High-efficiency insecticide material designed for mosquito coils and liquid vaporizers. Provides rapid knock-down effect. Formulated and tested by Tahsin's HUB for safety and effectiveness." },
  { id: '14', name: 'Solid Meperfluthrin Stone - 95% Pesticide Material', price: 0, imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9d3434195?q=80&w=800', category: 'Chemicals', description: "CAS No.: 271241-14-6. Solid stone form of Meperfluthrin. High purity 95% TC. Ideal for long-lasting mosquito protection. Tahsin's HUB quality guaranteed low toxicity formula." },
  { id: '15', name: 'Premium Silk Embroidered Saree - Elegant Festive Wear', price: 18500, imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800', category: 'Fashion', description: 'Exquisite silk saree imported from heritage weavers. Features intricate gold zari embroidery. Perfect for premium festive occasions. Quality checked by Tahsin\'s HUB.' },
  { id: '16', name: 'Advanced Korean Glass Skin Care Set - 5 Steps', price: 12500, imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800', category: 'Beauty', description: 'Authentic 5-step skincare routine imported directly from Seoul. Formulated for deep hydration and youthful glow. All products are dermatologically tested for Tahsin\'s HUB customers.' },
  { id: '17', name: 'Luxury Italian Leather Designer Handbag', price: 45000, imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800', category: 'Fashion', description: 'Premium top-grain leather handbag imported from Milan. Hand-stitched for durability and unmatched style. A hallmark of fashion and utility from Tahsin\'s HUB.' },
  { id: '18', name: 'Professional 120-Color Ultra Matte Palette', price: 8500, imageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800', category: 'Beauty', description: 'High-pigment professional makeup palette imported for makeup enthusiasts. Long-lasting, cruelty-free, and skin-friendly formulation. Trusted by professionals at Tahsin\'s HUB.' },
  { id: '1', name: 'iPhone 15 Pro Max - 256GB - Titanium Blue', price: 165000, imageUrl: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800', category: 'Smartphones' },
  { id: '2', name: 'Apple MacBook Pro M3 Max - 14-inch - 32GB RAM', price: 345000, imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800', category: 'Laptops' },
  { id: '3', name: 'Sony Alpha a7 IV Mirrorless Camera with 28-70mm Lens', price: 275000, imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800', category: 'Photography' },
  { id: '4', name: 'DJI Mavic 3 Pro Drone with Hasselblad Camera', price: 235000, imageUrl: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=800', category: 'Drones' },
  { id: '5', name: 'Samsung Galaxy S24 Ultra - 512GB - Titanium Gray', price: 145000, imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800', category: 'Smartphones' },
  { id: '6', name: 'ASUS ROG Strix Scar 18 Gaming Laptop - RTX 4090', price: 425000, imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800', category: 'Gaming' },
  { id: '7', name: 'Dyson V15 Detect Absolute Cordless Vacuum', price: 82000, imageUrl: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?q=80&w=800', category: 'Home' },
  { id: '8', name: 'Herman Miller Aeron Chair - Graphite', price: 185000, imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800', category: 'Furniture' },
  { id: '9', name: 'Sennheiser HD 800 S High-Resolution Headphones', price: 195000, imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800', category: 'Audio' },
  { id: '10', name: 'LG 48" C3 Series OLED evo 4K Smart TV', price: 125000, imageUrl: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=800', category: 'TV & Home Video' },
  { id: '11', name: 'Breville Barista Express Espresso Machine', price: 78000, imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800', category: 'Small Appliances' },
  { id: '12', name: 'Apple Watch Ultra 2 - Rugged Titanium', price: 92000, imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800', category: 'Watches' },
];

const CATEGORIES = ['All', 'Chemicals', 'Fashion', 'Beauty', 'Smartphones', 'Laptops', 'Photography', 'Audio', 'Gaming', 'Watches', 'Home'];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('search') || '';

  const filteredProducts = ALL_PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 space-y-8 flex-shrink-0">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSearchParams({ category: cat })}
                    className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                      activeCategory.toLowerCase() === cat.toLowerCase()
                        ? 'bg-orange-500 text-white font-bold'
                        : 'text-gray-600 hover:bg-orange-50 hover:text-orange-500'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-orange-50 p-6 rounded-lg border border-orange-100">
              <h4 className="text-orange-600 font-bold text-sm mb-2">Premium Special Deals</h4>
              <p className="text-xs text-orange-800 leading-relaxed">Shop your favorite premium gadgets and chemicals during our Mega Sale and save up to 40% on luxury products.</p>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-gray-200 pb-4">
              <h1 className="text-2xl font-black tracking-tight text-gray-900">
                {activeCategory === 'All' ? 'Latest Collections' : activeCategory}
                {searchQuery && <span className="text-sm font-medium text-gray-500 ml-4 italic">Showing results for "{searchQuery}"</span>}
              </h1>
              <p className="text-sm text-gray-500">{filteredProducts.length} items found</p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-lg border border-dashed border-gray-300">
                <p className="text-gray-500 font-medium italic">No products found matching your selection.</p>
                <button 
                  onClick={() => setSearchParams({})} 
                  className="mt-4 text-orange-500 font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
