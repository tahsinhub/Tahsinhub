import React from 'react';
import { cn } from '../lib/utils';
import { ShoppingCart, Heart, Eye, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatCurrency } from '../lib/utils';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    category: string;
    description?: string;
  };
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [showQuickView, setShowQuickView] = React.useState(false);

  return (
    <>
      <div 
        onClick={() => setShowQuickView(true)}
        className="group relative overflow-hidden rounded bg-white transition-all hover:shadow-lg border border-gray-100 flex flex-col h-full cursor-pointer"
      >
        <div className="aspect-square overflow-hidden bg-gray-50 relative">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Discount Badge */}
          <div className="absolute top-0 left-0 bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-br">
            -25%
          </div>
        </div>
        <div className="p-3 flex flex-col flex-1">
          <h3 className="mb-2 text-xs font-medium text-gray-800 line-clamp-2 h-8 leading-relaxed group-hover:text-orange-500 transition-colors">
            {product.name}
          </h3>
          
          <div className="mt-auto space-y-1">
            {product.category !== 'Chemicals' ? (
              <>
                <div className="flex items-baseline gap-2">
                  <span className="text-base font-bold text-orange-500">{formatCurrency(product.price)}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="text-gray-400 line-through">{formatCurrency(product.price * 1.25)}</span>
                  <span className="text-gray-600">-25%</span>
                </div>
              </>
            ) : (
              <div className="h-9 flex items-center">
                <span className="text-[10px] font-bold text-orange-500 uppercase">Contact for Price</span>
              </div>
            )}
          </div>

          <button 
            onClick={(e) => {
              e.stopPropagation();
              const msg = `Assalamu Alaikum, I am interested in ${product.name}. Please provide details.`;
              window.open(`https://wa.me/8801919675391?text=${encodeURIComponent(msg)}`, '_blank');
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded bg-orange-500 py-2 text-xs font-bold text-white transition-all hover:bg-orange-600 active:scale-95"
          >
            <ShoppingCart className="h-3 w-3" />
            Add to Cart
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showQuickView && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative"
            >
              <button 
                onClick={() => setShowQuickView(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition-colors"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="md:w-1/2 aspect-square bg-gray-50 flex items-center justify-center">
                <img src={product.imageUrl} alt={product.name} className="max-h-full object-contain" />
              </div>

              <div className="md:w-1/2 p-8 flex flex-col gap-6">
                <div>
                  <span className="text-sm font-bold text-orange-500 uppercase tracking-widest">{product.category}</span>
                  <h2 className="text-2xl font-black text-gray-900 mt-2">{product.name}</h2>
                </div>

                <div className="space-y-2">
                  {product.category !== 'Chemicals' ? (
                    <>
                      <div className="flex items-baseline gap-3">
                        <span className="text-3xl font-black text-orange-500">{formatCurrency(product.price)}</span>
                        <span className="text-lg text-gray-400 line-through italic">{formatCurrency(product.price * 1.25)}</span>
                      </div>
                    </>
                  ) : (
                    <span className="text-2xl font-black text-orange-500">Contact for Price</span>
                  )}
                  <p className="text-sm text-green-600 font-bold">In Stock | Free Shipping across Bangladesh</p>
                </div>

                <div className="text-gray-600 leading-relaxed text-sm">
                  <h4 className="font-bold text-gray-900 mb-2">Product Description</h4>
                  <p>{product.description || "The ultimate premium lifestyle gadget meticulously designed for pure performance. This professional-grade equipment offers unmatched capabilities for demanding users."}</p>
                </div>

                <div className="mt-auto flex gap-4">
                  <button 
                    onClick={() => {
                      const msg = `Assalamu Alaikum, I am interested in ${product.name}. Please provide details.`;
                      window.open(`https://wa.me/8801919675391?text=${encodeURIComponent(msg)}`, '_blank');
                    }}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded transition-all shadow-lg shadow-orange-500/20 active:scale-95"
                  >
                    ADD TO CART
                  </button>
                  <button 
                    onClick={() => {
                      const msg = `Assalamu Alaikum, I want to buy ${product.name}. How can I pay?`;
                      window.open(`https://wa.me/8801919675391?text=${encodeURIComponent(msg)}`, '_blank');
                    }}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-4 rounded transition-all active:scale-95"
                  >
                    BUY NOW
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
