import { Link, NavLink } from 'react-router';
import { ShoppingBag, Heart, Search, User, Menu, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { useState } from 'react';
import SearchModal from './SearchModal';

export default function Navbar() {
  const { cartCount, wishlist } = useShop();
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-40 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-[#1E3A8A] transition-colors p-2"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Center / Left Brand */}
          <div className="flex-1 flex justify-center lg:justify-start">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="font-serif text-2xl tracking-tight text-[#1E3A8A] font-bold">
                Mummy<span className="text-[#D63384] italic font-medium">Favour</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-center">
            <div className="flex space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-medium tracking-wide uppercase transition-colors hover:text-[#D63384] ${
                      isActive ? 'text-[#D63384] underline underline-offset-8 decoration-2' : 'text-[#1E3A8A]'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4 lg:space-x-6 flex-1 justify-end">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-gray-600 hover:text-[#D63384] transition-colors hidden sm:block"
              aria-label="Open search"
            >
              <Search size={22} strokeWidth={1.5} />
            </button>
            <Link to="/wishlist" className="text-gray-600 hover:text-[#D63384] transition-colors relative">
              <span className="sr-only">Wishlist</span>
              <Heart size={22} strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="text-gray-600 hover:text-[#D63384] transition-colors relative">
              <span className="sr-only">Cart</span>
              <ShoppingBag size={22} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#D63384] text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/admin" className="text-gray-600 hover:text-[#1E3A8A] transition-colors hidden sm:block">
              <span className="sr-only">Account/Admin</span>
              <User size={22} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4">
          <div className="px-4 space-y-2">
            <button
               onClick={() => {
                 setIsOpen(false);
                 setIsSearchOpen(true);
               }}
               className="w-full text-left px-3 py-3 rounded-md text-base font-medium uppercase tracking-wide text-[#1E3A8A] hover:bg-gray-50 flex items-center"
            >
              <Search size={18} className="mr-3" />
              Search Products
            </button>
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-3 rounded-md text-base font-medium uppercase tracking-wide ${
                    isActive ? 'bg-[#F8F9FA] text-[#D63384]' : 'text-[#1E3A8A] hover:bg-gray-50 hover:text-[#D63384]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="border-t border-gray-100 pt-4 mt-4 flex items-center space-x-4 px-3">
               <Link to="/admin" className="text-sm font-medium text-gray-600 hover:text-[#D63384] flex items-center">
                 <User size={18} className="mr-2" /> Admin Dashboard
               </Link>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </nav>
  );
}
