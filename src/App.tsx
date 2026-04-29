import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import CustomerLayout from './components/CustomerLayout';
import AdminLayout from './components/AdminLayout';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';

// Mock empty pages for links
const Cart = () => <div className="p-20 text-center text-2xl font-bold">Cart Page Coming Soon</div>;
const Signup = () => <div className="p-20 text-center text-2xl font-bold">Signup Page Coming Soon</div>;
const AdminOrders = () => <div className="p-20 text-center text-2xl font-bold italic">Order Management Coming Soon</div>;
const AdminCustomers = () => <div className="p-20 text-center text-2xl font-bold italic">Customer Management Coming Soon</div>;

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            {/* Customer Routes */}
            <Route path="/" element={<CustomerLayout><Home /></CustomerLayout>} />
            <Route path="/shop" element={<CustomerLayout><Shop /></CustomerLayout>} />
            <Route path="/cart" element={<CustomerLayout><Cart /></CustomerLayout>} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Admin Routes */}
            <Route path="/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
            <Route path="/dashboard/products" element={<AdminLayout><AdminProducts /></AdminLayout>} />
            <Route path="/dashboard/orders" element={<AdminLayout><AdminOrders /></AdminLayout>} />
            <Route path="/dashboard/customers" element={<AdminLayout><AdminCustomers /></AdminLayout>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
