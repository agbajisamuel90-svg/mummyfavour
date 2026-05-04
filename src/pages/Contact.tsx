import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct the WhatsApp message
    let text = `Hello MummyFavour, I would like to make an inquiry:\n\n`;
    if (formData.name) text += `*Name:* ${formData.name}\n`;
    if (formData.email) text += `*Email:* ${formData.email}\n`;
    if (formData.phone) text += `*Phone:* ${formData.phone}\n\n`;
    text += `*Message:*\n${formData.message}`;

    const encodedMessage = encodeURIComponent(text);
    const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "2347061097275";
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-[#1E3A8A] font-bold mb-6">Get In Touch</h1>
          <p className="text-gray-600 font-light">We are here to assist you with any inquiries regarding our products, bespoke services, or styling advice.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-3/5 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
          >
            <h2 className="font-serif text-2xl text-[#1E3A8A] font-bold mb-8">Send us a message</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] outline-none transition-colors" 
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] outline-none transition-colors" 
                    placeholder="john@example.com" 
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] outline-none transition-colors" 
                  placeholder="+234 ..." 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  rows={5} 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] outline-none transition-colors resize-none" 
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <button type="submit" className="bg-[#1E3A8A] text-white px-8 py-4 rounded-full font-medium tracking-wide hover:bg-[#152a66] transition-colors w-full sm:w-auto">
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
             initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
             className="w-full lg:w-2/5 flex flex-col space-y-8"
          >
            <div>
              <h3 className="font-serif text-xl font-bold text-[#1E3A8A] mb-4">Contact Information</h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0 mr-4 border border-gray-100">
                    <MapPin size={20} className="text-[#D63384]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Head Office</h4>
                    <p className="text-gray-500 text-sm mt-1">123 Fashion Avenue<br/>Victoria Island<br/>Lagos, Nigeria</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0 mr-4 border border-gray-100">
                    <Phone size={20} className="text-[#D63384]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Phone</h4>
                    <p className="text-gray-500 text-sm mt-1">+234 706 109 7275</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0 mr-4 border border-gray-100">
                    <Mail size={20} className="text-[#D63384]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Email</h4>
                    <p className="text-gray-500 text-sm mt-1 font-sans">aladiogbuortse1986@gmail.com</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0 mr-4 border border-gray-100">
                    <Clock size={20} className="text-[#D63384]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Business Hours</h4>
                    <p className="text-gray-500 text-sm mt-1">Mon - Sat: 9:00 AM - 6:00 PM<br/>Sunday: Closed</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-2xl w-full h-64 overflow-hidden relative border border-gray-200 flex items-center justify-center">
               <span className="text-gray-400 font-medium z-10 bg-white/80 px-4 py-2 rounded-lg">Interactive Map Embed Area</span>
               <div className="absolute inset-0 bg-[#e5e7eb] opacity-50" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.2\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")' }}></div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
