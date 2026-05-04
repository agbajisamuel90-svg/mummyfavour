import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Heart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, wishlist } = useShop();
  
  const product = products.find(p => p.id === id);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      if (product.sizes.length > 0) setSelectedSize(product.sizes[0]);
      if (product.colors.length > 0) setSelectedColor(product.colors[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center flex-col">
        <h2 className="text-2xl font-serif text-[#1E3A8A] mb-4">Product not found.</h2>
        <button onClick={() => navigate('/shop')} className="text-[#D63384] underline">Return to Shop</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    // Optional: show toast
  };

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="text-sm font-light text-gray-500 mb-8 uppercase tracking-wider">
          <span className="cursor-pointer hover:text-[#D63384]" onClick={() => navigate('/shop')}>Shop</span>
          <span className="mx-2">/</span>
          <span className="cursor-pointer hover:text-[#D63384]" onClick={() => navigate(`/shop?category=${product.category}`)}>{product.category}</span>
          <span className="mx-2">/</span>
          <span className="text-[#1E3A8A] font-medium">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Images Section */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100"
            >
              <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-[#1E3A8A]' : 'border-transparent hover:border-gray-300'}`}
                >
                  <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="w-full lg:w-1/2 flex flex-col py-4">
            <h1 className="font-serif text-4xl lg:text-5xl text-[#1E3A8A] font-bold mb-4">{product.name}</h1>
            <p className="text-3xl font-medium text-[#D63384] mb-6">
              {product.currency}{product.price.toLocaleString()}
            </p>
            
            <p className="text-gray-600 font-light leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Selectors */}
            <div className="mb-8 space-y-6">
              {/* Colors */}
              {product.colors.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-3">Color</h3>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-5 py-2 rounded-full text-sm font-medium border-2 transition-all ${
                          selectedColor === color 
                            ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white' 
                            : 'border-gray-200 text-gray-700 hover:border-[#1E3A8A]'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes.length > 0 && (
                <div>
                  <div className="flex justify-between mb-3">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">Size</h3>
                    <button className="text-xs text-gray-500 underline hover:text-[#D63384]">Size Guide</button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[3rem] px-3 py-2 rounded-lg text-sm font-medium border-2 transition-all flex items-center justify-center ${
                          selectedSize === size 
                            ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white' 
                            : 'border-gray-200 text-gray-700 hover:border-[#1E3A8A]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center border-2 border-gray-200 rounded-lg w-max">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-gray-600 hover:text-[#D63384] transition-colors"
                  >-</button>
                  <span className="px-4 py-2 font-medium w-12 text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-gray-600 hover:text-[#D63384] transition-colors"
                  >+</button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-12">
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-[#1E3A8A] text-white py-4 rounded-full font-medium tracking-wide flex items-center justify-center hover:bg-[#152a66] transition-colors shadow-lg shadow-blue-900/20"
              >
                <ShoppingBag size={20} className="mr-2" /> Add to Cart
              </button>
              <button 
                onClick={() => toggleWishlist(product.id)}
                className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ${
                  isWishlisted ? 'border-[#D63384] bg-pink-50' : 'border-gray-200 hover:border-[#D63384] bg-white'
                }`}
              >
                <Heart size={24} className={isWishlisted ? 'text-[#D63384] fill-[#D63384]' : 'text-gray-400'} />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gray-200 pt-8 mt-auto">
               <div className="flex items-center text-sm text-gray-600">
                 <ShieldCheck size={20} className="text-[#D4AF37] mr-3" />
                 <span>100% Authentic Quality</span>
               </div>
               <div className="flex items-center text-sm text-gray-600">
                 <Truck size={20} className="text-[#D4AF37] mr-3" />
                 <span>Fast Nationwide Delivery</span>
               </div>
               <div className="flex items-center text-sm text-gray-600">
                 <RotateCcw size={20} className="text-[#D4AF37] mr-3" />
                 <span>7-Day Return Policy</span>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
