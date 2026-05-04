import { Link } from 'react-router';
import { useShop } from '../context/ShopContext';
import { Heart, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Wishlist() {
  const { wishlist, products, toggleWishlist } = useShop();
  
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  if (wishlistedProducts.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F8F9FA]">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-gray-300 mb-6 shadow-sm">
          <Heart size={48} strokeWidth={1} />
        </div>
        <h2 className="text-2xl font-serif text-[#1E3A8A] font-bold mb-4">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">Save items you love to your wishlist to easily find them later.</p>
        <Link to="/shop" className="bg-[#1E3A8A] text-white px-8 py-3 rounded-full font-medium hover:bg-[#152a66] transition-all">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl text-[#1E3A8A] font-bold mb-8 flex items-center">
          <Heart className="mr-3 text-[#D63384]" size={28} /> My Wishlist
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {wishlistedProducts.map((product) => (
            <motion.div 
               layout
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               key={product.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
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
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-red-500 transition-colors shadow-sm text-gray-500"
                  >
                    <Trash2 size={18} />
                  </button>
               </div>
               <div className="p-5">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-serif text-sm sm:text-lg text-[#1E3A8A] font-semibold mb-1 sm:mb-2 truncate group-hover:text-[#D63384] transition-colors">{product.name}</h3>
                  </Link>
                  <p className="text-xs sm:text-base text-[#D63384] font-medium">{product.currency}{product.price.toLocaleString()}</p>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
