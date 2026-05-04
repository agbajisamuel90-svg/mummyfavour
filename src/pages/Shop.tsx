import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router';
import { useShop } from '../context/ShopContext';
import { Filter, ChevronDown, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Shop() {
  const { products, toggleWishlist, wishlist } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState(500000);

  const currentCategory = searchParams.get('category') || 'All';
  const currentGender = searchParams.get('gender') || 'All';
  const [sortBy, setSortBy] = useState('newest');

  const filteredProducts = useMemo(() => {
    let result = products;

    if (currentCategory !== 'All') {
      result = result.filter(p => p.category === currentCategory);
    }
    if (currentGender !== 'All') {
      result = result.filter(p => p.gender === currentGender || p.gender === 'Unisex');
    }
    
    result = result.filter(p => p.price <= priceRange);

    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);

    return result;
  }, [products, currentCategory, currentGender, priceRange, sortBy]);

  const updateFilter = (key: string, value: string) => {
    if (value === 'All') {
      searchParams.delete(key);
    } else {
      searchParams.set(key, value);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h1 className="font-serif text-4xl text-[#1E3A8A] font-bold mb-2">Our Collection</h1>
            <p className="text-gray-500 font-light">Explore premium fashion pieces.</p>
          </div>
          
          <div className="flex items-center space-x-4 mt-6 md:mt-0">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="lg:hidden flex items-center px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium"
            >
              <Filter size={16} className="mr-2" /> Filters
            </button>
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-200 rounded-full px-6 py-2 pr-10 text-sm font-medium focus:outline-none focus:border-[#1E3A8A]"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className={`w-full lg:w-64 flex-shrink-0 space-y-8 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}>
            
            {/* Category */}
            <div>
              <h3 className="font-serif font-semibold text-lg mb-4 text-[#1E3A8A] border-b pb-2">Category</h3>
              <ul className="space-y-3">
                {['All', 'Clothes', 'Bags', 'Shoes', 'Accessories'].map(cat => (
                  <li key={cat}>
                    <button 
                      onClick={() => updateFilter('category', cat)}
                      className={`text-sm ${currentCategory === cat ? 'text-[#D63384] font-medium' : 'text-gray-600 hover:text-[#1E3A8A]'}`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Gender */}
            <div>
              <h3 className="font-serif font-semibold text-lg mb-4 text-[#1E3A8A] border-b pb-2">Gender</h3>
              <ul className="space-y-3">
                {['All', 'Women', 'Men', 'Unisex'].map(gender => (
                  <li key={gender}>
                    <button 
                      onClick={() => updateFilter('gender', gender)}
                      className={`text-sm ${currentGender === gender ? 'text-[#D63384] font-medium' : 'text-gray-600 hover:text-[#1E3A8A]'}`}
                    >
                      {gender}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price */}
            <div>
              <h3 className="font-serif font-semibold text-lg mb-4 text-[#1E3A8A] border-b pb-2">Max Price</h3>
              <input 
                type="range" 
                min="10000" 
                max="500000" 
                step="10000"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-[#D63384]"
              />
              <div className="mt-2 text-sm text-gray-600 font-medium">
                Up to ₦{priceRange.toLocaleString()}
              </div>
            </div>

          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <h3 className="text-xl font-serif text-gray-400">No products found matching your criteria.</h3>
                <button onClick={() => {
                  setSearchParams({});
                  setPriceRange(500000);
                }} className="mt-4 text-[#D63384] underline">Clear all filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => {
                  const isWishlisted = wishlist.includes(product.id);
                  return (
                    <motion.div 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={product.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                        <Link to={`/product/${product.id}`}>
                          <img 
                            src={product.images[0]} 
                            alt={product.name} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                          />
                        </Link>
                        <button 
                          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
                          className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                        >
                          <Heart size={20} className={isWishlisted ? 'text-[#D63384] fill-[#D63384]' : 'text-gray-400'} />
                        </button>
                      </div>
                      <div className="p-5">
                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{product.category}</p>
                        <Link to={`/product/${product.id}`}>
                          <h3 className="font-serif text-sm sm:text-lg text-[#1E3A8A] font-semibold mb-1 sm:mb-2 truncate group-hover:text-[#D63384] transition-colors">{product.name}</h3>
                        </Link>
                        <p className="text-xs sm:text-base text-[#D63384] font-medium">{product.currency}{product.price.toLocaleString()}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
