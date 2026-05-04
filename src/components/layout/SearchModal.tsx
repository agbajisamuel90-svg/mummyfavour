import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Search, X, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { Link } from 'react-router';
import { Product } from '../../data/mockData';
import { motion, AnimatePresence } from 'motion/react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Focus after a short delay to allow animation
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      // Don't clear immediately to allow exit animation to look good
      setTimeout(() => {
        setQuery('');
        setResults([]);
      }, 300);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim() || !supabase) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    const searchTimeout = setTimeout(async () => {
      setIsSearching(true);
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .or(`name.ilike.%${query}%,description.ilike.%${query}%,category.ilike.%${query}%`)
          .limit(10);

        if (error) throw error;
        
        if (data) {
          const mappedResults: Product[] = data.map(item => ({
            id: item.id,
            name: item.name,
            description: item.description,
            price: item.price,
            currency: item.currency as '₦',
            images: item.images || [],
            category: item.category as any,
            gender: item.gender as any,
            ageGroup: item.age_group || [],
            sizes: item.sizes || [],
            colors: item.colors || [],
            isFeatured: item.is_featured,
            isNewArrival: item.is_new_arrival,
            stock: item.stock
          }));
          setResults(mappedResults);
        }
      } catch (error) {
        console.error('Search error:', error);
      } finally {
        setIsSearching(false);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(searchTimeout);
  }, [query]);

  // Don't render anything if not mounted (avoid SSR issues if applicable)
  if (!mounted) return null;

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col pt-20 px-4 sm:px-6 md:pt-32 pb-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" 
            onClick={onClose}
            aria-hidden="true"
          />
          
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
          >
            <div className="flex items-center px-6 py-4 border-b border-gray-100 bg-white">
              <Search size={22} className="text-gray-400 mr-4 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, bags, shoes..."
                className="flex-1 text-lg outline-none text-gray-900 placeholder:text-gray-400 bg-transparent w-full"
                aria-label="Search items"
              />
              {query && (
                <button
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              )}
              <button
                onClick={onClose}
                className="ml-2 p-2 text-gray-400 hover:text-[#D63384] transition-colors rounded-full hover:bg-gray-50"
                aria-label="Close search window"
              >
                <X size={22} />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 p-4 sm:p-6 bg-[#F8F9FA]">
              {isSearching ? (
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                  <Loader2 className="animate-spin mb-4 text-[#1E3A8A]" size={32} />
                  <p>Searching...</p>
                </div>
              ) : query.trim() === '' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center text-gray-400">
                  <Search className="mb-4 opacity-20" size={48} />
                  <p>Type to search for bags, shoes, categories and more.</p>
                </div>
              ) : results.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center text-gray-500">
                  <p className="text-lg font-medium text-gray-900 mb-2">No products found</p>
                  <p>We couldn't find anything matching "{query}"</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-500 px-2 uppercase tracking-wider">Products</h3>
                  <div className="grid gap-4">
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        onClick={onClose}
                        className="flex items-center gap-4 bg-white p-3 rounded-xl border border-gray-100 hover:border-[#1E3A8A]/30 hover:shadow-md transition-all group focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                      >
                        <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden shrink-0 flex items-center justify-center">
                          {product.images?.[0] ? (
                            <img 
                              src={product.images[0]} 
                              alt={product.name} 
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          ) : (
                            <span className="text-gray-400 text-xs">No image</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-base font-medium text-gray-900 truncate group-hover:text-[#1E3A8A] transition-colors">{product.name}</h4>
                          <p className="text-sm text-gray-500 capitalize mt-0.5">{product.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-[#1E3A8A] whitespace-nowrap">{product.currency}{product.price.toLocaleString()}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
