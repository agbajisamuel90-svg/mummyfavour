import { Link } from 'react-router';
import { Facebook, Instagram, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-16 pb-8 border-t-4 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <span className="font-serif text-3xl tracking-tight text-white font-bold">
                Mummy<span className="text-[#D4AF37] italic font-medium">Favour</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-light">
              Luxury fashion for every generation. Discover our premium collection of clothes, bags, shoes, and accessories designed to communicate trust, elegance, and professionalism.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D63384] hover:scale-110 transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1E3A8A] hover:scale-110 transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-black hover:scale-110 transition-all">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]"><path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z"></path></svg>
              </a>
              <a href="https://wa.me/2347061097275" target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] hover:scale-110 transition-all">
                 <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 tracking-wide uppercase text-[#D4AF37]">Quick Links</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><Link to="/shop" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform">New Arrivals</Link></li>
              <li><Link to="/shop?category=Clothes" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform">Clothing</Link></li>
              <li><Link to="/shop?category=Bags" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform">Premium Bags</Link></li>
              <li><Link to="/shop?category=Shoes" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform">Footwear</Link></li>
              <li><Link to="/shop?category=Accessories" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform">Accessories</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 tracking-wide uppercase text-[#D4AF37]">Customer Care</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><Link to="/contact" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform">Contact Us</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform">Our Story</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform">Shipping Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform">Returns & Exchanges</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform">Size Guide</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
             <h4 className="font-serif text-lg font-semibold mb-6 tracking-wide uppercase text-[#D4AF37]">Contact Us</h4>
             <ul className="space-y-4 text-sm font-light">
               <li className="flex items-start">
                 <MapPin size={18} className="mr-3 text-[#D63384] flex-shrink-0 mt-0.5" />
                 <span className="text-gray-400">No 28 Oladipo Deiya Street, Abacha Road, Mararaba, Nasarawa State, Nigeria</span>
               </li>
               <li className="flex items-center">
                 <Phone size={18} className="mr-3 text-[#D63384] flex-shrink-0" />
                 <span className="text-gray-400">+234 706 109 7275</span>
               </li>
               <li className="flex items-center">
                 <Mail size={18} className="mr-3 text-[#D63384] flex-shrink-0" />
                 <span className="text-gray-400 font-sans text-xs sm:text-sm">aladiogbuortse1986@gmail.com</span>
               </li>
             </ul>
          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-light">
          <p>&copy; {new Date().getFullYear()} MummyFavour. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
