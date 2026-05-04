import { Link } from 'react-router';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="bg-[#F8F9FA] min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1577484439174-8b6540c746e5?auto=format&fit=crop&q=80&w=2000" 
            alt="MummyFavour Brand Legacy" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1E3A8A]/40 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-6xl text-white font-bold mb-6 tracking-tight"
          >
            Our Legacy of Elegance
          </motion.h1>
          <motion.div 
             initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}
             className="w-16 h-1 bg-[#D4AF37] mx-auto"
          ></motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl text-[#1E3A8A] font-bold mb-10">
          Redefining Nigerian Fashion
        </h2>
        
        <div className="space-y-8 text-lg font-light text-gray-700 leading-relaxed">
          <p>
            Founded with a vision to bring world-class premium fashion to Nigeria, MummyFavour is more than just a brand—it is a statement of intent. We believe that what you wear communicates who you are before you even speak.
          </p>
          <p>
            Our carefully curated collections span across generations. From the boardroom-ready executive requiring impeccable tailoring, to the vibrant teenager seeking contemporary elegance, and the child needing comfort without compromising on style; we cater to the modern Nigerian family.
          </p>
          <p>
            Every piece, whether it's a hand-stitched leather bag, a pair of artisan-crafted shoes, or our signature clothing line, is selected with one goal: <span className="font-medium text-[#D63384]">To make you feel extraordinary.</span>
          </p>
        </div>
        
        <div className="mt-16">
          <Link to="/shop" className="inline-block border-2 border-[#1E3A8A] text-[#1E3A8A] px-10 py-4 rounded-full font-medium tracking-widest uppercase text-sm hover:bg-[#1E3A8A] hover:text-white transition-all">
            Discover Our Collection
          </Link>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1 relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative shadow-2xl">
              <img 
                src="https://i.ibb.co/hFvwC8Y1/Whats-App-Image-2026-03-27-at-12-54-17-PM.jpg" 
                alt="MummyFavour Brand Owner" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1531123897727-8f129e1bfaf8?auto=format&fit=crop&q=80&w=800';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A]/40 via-transparent to-transparent"></div>
            </div>
            
            {/* Decorative accent */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white rounded-full flex items-center justify-center p-2 shadow-lg z-10 hidden md:flex">
              <div className="w-full h-full rounded-full border border-[#D4AF37] flex items-center justify-center">
                <span className="text-[#1E3A8A] font-serif font-bold text-center text-xs tracking-widest uppercase px-2 leading-tight">MummyFavour<br/>Est.</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 flex flex-col justify-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-[#1E3A8A] font-bold mb-8">
              The Vision Behind the Brand
            </h2>
            <div className="space-y-6 text-lg font-light text-gray-700 leading-relaxed">
              <p>
                Driven by an uncompromising passion for excellence and a profound appreciation for timeless style, our founder has always envisioned a fashion label that transcends mere clothing. For her, fashion is a powerful form of self-expression and empowerment.
              </p>
              <p>
                From hand-picking the finest fabrics to overseeing the delicate intricacies of design, her personal touch is woven into the very fabric of MummyFavour. She believes that true elegance lies in the details—those subtle nuances that elevate an outfit from ordinary to extraordinary.
              </p>
              <p>
                Her mission remains steadfast: to empower every individual who wears MummyFavour to step out with unparalleled confidence, graced by the assurance of premium quality and distinct design.
              </p>
            </div>
            
            <div className="mt-10 border-l-4 border-[#D4AF37] pl-6">
              <p className="font-serif text-xl font-medium text-[#1E3A8A] italic mb-3">"True style is an expression of your innermost confidence."</p>
              <h4 className="font-medium text-gray-900 tracking-wide">— Mummy Favour</h4>
              <p className="text-[#D63384] text-sm tracking-widest uppercase mt-1">Founder & CEO</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <div className="w-16 h-16 bg-[#F8F9FA] rounded-full mx-auto flex items-center justify-center mb-6">
              <span className="text-2xl text-[#1E3A8A]">✧</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1E3A8A] mb-3">Premium Quality</h3>
            <p className="text-gray-500 font-light">Uncompromising standards in materials and craftsmanship.</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-[#F8F9FA] rounded-full mx-auto flex items-center justify-center mb-6">
              <span className="text-2xl text-[#1E3A8A]">✩</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1E3A8A] mb-3">Timeless Elegance</h3>
            <p className="text-gray-500 font-light">Designs that outlast trends and remain stylish for years.</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-[#F8F9FA] rounded-full mx-auto flex items-center justify-center mb-6">
              <span className="text-2xl text-[#1E3A8A]">✦</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1E3A8A] mb-3">Trust & Integrity</h3>
            <p className="text-gray-500 font-light">A commitment to delivering exactly what we promise.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
