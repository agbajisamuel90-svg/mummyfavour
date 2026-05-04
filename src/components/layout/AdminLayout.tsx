import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import { LayoutDashboard, Package, ShoppingCart, LogOut, Menu, X, Mail, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

export default function AdminLayout() {
  const { user, isAdmin, isLoading, signOut } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Close sidebar on mobile when route changes
    setIsSidebarOpen(false);
  }, [location.pathname]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      toast.error("Supabase is not configured yet.");
      return;
    }
    
    setLoading(true);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: { full_name: email.split('@')[0] }
          }
        });
        if (error) throw error;
        toast.success('Registration successful. Please contact the system administrator to grant you admin rights.');
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl font-bold text-[#1E3A8A]">{isLogin ? 'Admin Login' : 'Register Admin'}</h1>
            <p className="text-gray-500 mt-2">
              {isLogin ? 'Sign in to access your dashboard' : 'Create a new admin account'}
            </p>
          </div>
          <form onSubmit={handleAuth} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] outline-none transition-colors"
                  placeholder="admin@mummyfavour.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] outline-none transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#1E3A8A] text-white py-4 rounded-xl flex items-center justify-center font-medium tracking-wide hover:bg-[#152a66] transition-colors disabled:bg-opacity-70"
            >
              {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Register')}
            </button>
          </form>
          <div className="mt-6 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="text-sm border-none bg-transparent hover:underline text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              {isLogin ? "Don't have an account? Register" : "Already have an account? Sign in"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center">
          <h1 className="font-serif text-3xl font-bold text-red-600 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-6">Your account does not have administrator privileges. Please contact support.</p>
          <button 
            onClick={signOut}
            className="w-full bg-[#1E3A8A] text-white py-3 rounded-xl font-medium tracking-wide hover:bg-[#152a66] transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 pt-20 overflow-hidden">
      
      {/* Mobile Sidebar Toggle */}
      <div className="md:hidden fixed bottom-6 left-6 z-50">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="bg-[#1E3A8A] text-white p-4 rounded-full shadow-lg"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Admin Sidebar */}
      <aside className={`w-64 bg-white border-r border-gray-200 flex flex-col h-full absolute md:relative z-40 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6">
          <h2 className="text-xl font-serif font-bold text-[#1E3A8A]">Admin Panel</h2>
        </div>
        <nav className="mt-2 px-4 space-y-2 flex-1">
          <Link to="/admin" className={`flex items-center space-x-3 p-3 rounded-xl transition-colors ${location.pathname === '/admin' ? 'bg-[#F8F9FA] text-[#D63384] font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-[#D63384]'}`}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/admin/products" className={`flex items-center space-x-3 p-3 rounded-xl transition-colors ${location.pathname === '/admin/products' ? 'bg-[#F8F9FA] text-[#D63384] font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-[#D63384]'}`}>
            <Package size={20} />
            <span>Products</span>
          </Link>
          <Link to="/admin/orders" className={`flex items-center space-x-3 p-3 rounded-xl transition-colors ${location.pathname === '/admin/orders' ? 'bg-[#F8F9FA] text-[#D63384] font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-[#D63384]'}`}>
            <ShoppingCart size={20} />
            <span>Orders</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button onClick={signOut} className="flex items-center space-x-3 p-3 w-full rounded-xl text-red-500 hover:bg-red-50 transition-colors">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-8 pb-32 md:pb-8 w-full">
        <Outlet />
      </main>
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
