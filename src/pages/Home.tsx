import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { ArrowRight, Star } from 'lucide-react';

function TypewriterText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const handleType = () => {
      const fullText = text;
      
      setDisplayText(
        isDeleting 
          ? fullText.substring(0, displayText.length - 1)
          : fullText.substring(0, displayText.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 100);

      if (!isDeleting && displayText === fullText) {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        timer = setTimeout(handleType, 500);
      } else {
        timer = setTimeout(handleType, typingSpeed);
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, text, typingSpeed]);

  return (
    <span className="inline-block min-h-[3em] sm:min-h-0 border-r-4 border-white pr-2 animate-[pulse_1s_infinite]">
      {displayText}
    </span>
  );
}

export default function Home() {
  const { products } = useShop();
  
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);
  const newArrivals = products.filter(p => p.isNewArrival).slice(0, 4);

  const categories = [
    { name: 'Clothes', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&q=80&w=800' },
    { name: 'Bags', image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800' },
    { name: 'Shoes', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800' }
  ];

  const testimonials = [
    { id: 1, name: "Amina J.", text: "The quality of the velvet dress is outstanding. I felt like a queen at the gala.", rating: 5 },
    { id: 2, name: "Chinedu O.", text: "Bought a signature briefcase for my new director role. Worth every naira. True luxury.", rating: 5 },
    { id: 3, name: "Grace T.", text: "Their kids collection is perfect. My son looked amazing in his Agbada set.", rating: 5 }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Fashion Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 tracking-tight min-h-[3em] sm:min-h-0"
          >
            <TypewriterText text="Luxury Fashion For Every Generation" />
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 mb-10 font-light max-w-2xl mx-auto"
          >
            Discover premium clothing, bags, shoes, and accessories designed for those who appreciate true elegance.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link to="/shop" className="bg-[#D63384] text-white px-8 py-4 rounded-full font-medium hover:bg-[#b52a6f] transition-all hover:scale-105 shadow-lg shadow-pink-500/30">
              Shop Now
            </Link>
            <Link to="/about" className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-medium hover:bg-white hover:text-[#1E3A8A] transition-all">
              View Collections
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl text-[#1E3A8A] font-bold mb-4">Shop by Category</h2>
            <div className="h-1 w-20 bg-[#D4AF37] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat, idx) => (
              <motion.div 
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer relative overflow-hidden rounded-2xl aspect-[3/4]"
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-center">
                  <h3 className="font-serif text-2xl text-white font-bold mb-2">{cat.name}</h3>
                  <Link to={`/shop?category=${cat.name}`} className="text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center text-sm font-medium uppercase tracking-wider">
                    Explore <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-4xl text-[#1E3A8A] font-bold mb-4">Featured Excellence</h2>
              <div className="h-1 w-20 bg-[#D4AF37]"></div>
            </div>
            <Link to="/shop" className="text-[#D63384] font-medium hover:underline underline-offset-4 flex items-center">
              View All <ArrowRight size={18} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#1E3A8A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold mb-4 text-white">Client Voices</h2>
            <div className="h-1 w-20 bg-[#D4AF37] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div key={test.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>
                <p className="font-serif text-lg italic text-gray-200 mb-6 leading-relaxed">"{test.text}"</p>
                <div className="w-12 h-12 bg-[#D63384] rounded-full mx-auto flex items-center justify-center text-xl font-serif font-bold">
                  {test.name[0]}
                </div>
                <h4 className="mt-4 font-medium tracking-wide uppercase text-sm">{test.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
}

// Reuseable product card (can move to components later if needed)
function ProductCard({ product }: { product: any; key?: string | number }) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4 bg-gray-100">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105" 
        />
        {product.isNewArrival && (
          <div className="absolute top-4 left-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A] rounded-full shadow-sm">
            New
          </div>
        )}
      </div>
      <h3 className="font-serif text-lg text-[#1E3A8A] font-semibold mb-1 truncate">{product.name}</h3>
      <p className="text-[#D63384] font-medium">{product.currency}{product.price.toLocaleString()}</p>
    </Link>
  );
}
