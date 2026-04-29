import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, LogOut, LayoutDashboard, MessageCircle, MessageSquare, Mail, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { cn } from '../lib/utils';
import { auth } from '../lib/firebase';

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  const { profile, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'Featured', href: '#featured' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-black">
      {/* Top Bar - Tahsin's Style */}
      <div className="hidden lg:block bg-gray-100 py-1 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 flex justify-end gap-6 text-[11px] font-medium text-gray-500 uppercase tracking-wider">
          <Link to="#" className="hover:text-orange-500">Save More on App</Link>
          <Link to="#" className="hover:text-orange-500">Sell on Tahsin's HUB</Link>
          <Link to="#" className="hover:text-orange-500">Customer Care</Link>
          <Link to="#" className="hover:text-orange-500">Track My Order</Link>
          <Link to="/login" className="hover:text-orange-500">Signup / Login</Link>
          <Link to="#" className="hover:text-orange-500">Affiliate Program</Link>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex flex-col flex-shrink-0">
              <span className="text-xl font-black tracking-tighter leading-none">TAHSIN'S <span className="text-orange-500 uppercase italic">HUB</span></span>
              <span className="text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase">Premium Quality Products</span>
            </Link>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-2xl hidden md:flex items-center">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search in Humaid's Corner..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 px-4 pr-12 bg-gray-100 border-none rounded focus:ring-2 focus:ring-orange-500 text-sm"
                />
                <button type="submit" className="absolute right-0 top-0 h-10 w-10 flex items-center justify-center bg-orange-500 text-white rounded-r hover:bg-orange-600 transition-colors">
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </form>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <Link to="/cart" className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors">
                <ShoppingCart className="h-6 w-6" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white border-2 border-white">
                    {itemCount}
                  </span>
                )}
              </Link>

              {profile ? (
                <div className="flex items-center gap-2">
                  {isAdmin && (
                    <Link to="/dashboard" className="p-2 text-gray-600 hover:text-orange-500" title="Admin Dashboard">
                      <LayoutDashboard className="h-5 w-5" />
                    </Link>
                  )}
                  <button onClick={handleLogout} className="p-2 text-gray-600 hover:text-red-500" title="Logout">
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="p-2 text-gray-600 hover:text-orange-500">
                  <User className="h-6 w-6" />
                </Link>
              )}

              <button
                className="md:hidden p-2 text-gray-600"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-b border-gray-100 bg-white md:hidden"
            >
              <div className="space-y-1 px-2 pt-2 pb-3 sm:px-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block rounded-md px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase">Shop</h3>
              <ul className="mt-4 space-y-2">
                <li><Link to="/shop" className="text-sm text-gray-600 hover:text-orange-500">All Products</Link></li>
                <li><Link to="/shop?category=tech" className="text-sm text-gray-600 hover:text-orange-500">Technology</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase thin-border-b pb-2">Support</h3>
              <ul className="mt-4 space-y-2">
                <li><Link to="#" className="text-sm text-gray-600 hover:text-orange-500">Contact</Link></li>
                <li><Link to="#" className="text-sm text-gray-600 hover:text-orange-500">Shipping</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase thin-border-b pb-2">Legal</h3>
              <ul className="mt-4 space-y-2">
                <li><Link to="#" className="text-sm text-gray-600 hover:text-orange-500">Privacy</Link></li>
                <li><Link to="#" className="text-sm text-gray-600 hover:text-orange-500">Terms</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase thin-border-b pb-2">Contact Us</h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-center gap-2">
                  <div className="rounded-full bg-green-100 p-1.5 text-green-600 hover:bg-green-200 cursor-pointer">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <a href="https://wa.me/8801919675391" target="_blank" rel="noreferrer" className="text-sm text-gray-600 hover:text-orange-500">WhatsApp</a>
                </li>
                <li className="flex items-center gap-2">
                  <div className="rounded-full bg-blue-500 p-1.5 text-white shadow-sm">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <span className="text-sm text-gray-600">WeChat: trj11121</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="rounded-full bg-orange-100 p-1.5 text-orange-600">
                    <Mail className="h-4 w-4" />
                  </div>
                  <a href="mailto:taufik11121@gmail.com" className="text-sm text-gray-600 hover:text-orange-500">taufik11121@gmail.com</a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase">Company</h3>
              <p className="mt-4 text-sm text-gray-600">Modern minimalist ecommerce experience powered by Humaid's Corner By Tahsin's Hub.</p>
            </div>
          </div>
          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="text-sm text-gray-500">© 2026 Humaid's Corner By Tahsin's Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
