import { useState } from 'react';
import { Link } from 'react-router';
import { useShop } from '../context/ShopContext';
import { Trash2, ShoppingBag, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

export default function Cart() {
  const { cart, removeFromCart, updateCartQuantity, cartTotal, clearCart } = useShop();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      if (supabase) {
        // Prepare order insertion
        const { data: orderData, error: orderError } = await supabase
          .from('orders')
          .insert([{
            customer_name: 'Guest Customer', // In real app, prompt for details first
            customer_email: 'guest@mummyfavour.com',
            total_amount: cartTotal,
            status: 'Pending'
          }])
          .select()
          .single();

        if (orderError) throw orderError;

        if (orderData) {
          const orderItems = cart.map(item => ({
            order_id: orderData.id,
            product_id: item.id.startsWith('p') ? null : item.id, // Ensure real UUIDs are passed
            quantity: item.quantity,
            unit_price: item.price
          }));
          
          await supabase.from('order_items').insert(orderItems);
        }
      }
      
      let orderText = "Hello MummyFavour, I would like to place an order:\n\n";
      cart.forEach(item => {
          orderText += `${item.quantity}x ${item.name} `;
          if (item.selectedSize || item.selectedColor) {
              orderText += `(`;
              if (item.selectedSize) orderText += `Size: ${item.selectedSize}`;
              if (item.selectedSize && item.selectedColor) orderText += `, `;
              if (item.selectedColor) orderText += `Color: ${item.selectedColor}`;
              orderText += `) `;
          }
          orderText += `- ₦${(item.price * item.quantity).toLocaleString()}\n`;
      });
      orderText += `\n*Total: ₦${cartTotal.toLocaleString()}*`;

      const encodedMessage = encodeURIComponent(orderText);
      clearCart();
      window.open(`https://wa.me/2347061097275?text=${encodedMessage}`, '_blank');
    } catch (e: any) {
      console.error(e);
      toast.error('Failed to prepare checkout. Proceeding anyway.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F8F9FA]">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-gray-300 mb-6 shadow-sm">
          <ShoppingBag size={48} strokeWidth={1} />
        </div>
        <h2 className="text-2xl font-serif text-[#1E3A8A] font-bold mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">It looks like you haven't added any premium items to your collection yet.</p>
        <Link to="/shop" className="bg-[#D63384] text-white px-8 py-3 rounded-full font-medium hover:bg-[#b52a6f] transition-all flex items-center">
          Continue Shopping <ArrowRight size={18} className="ml-2" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl text-[#1E3A8A] font-bold mb-8">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Cart Items */}
          <div className="lg:w-2/3 space-y-6">
            {cart.map((item) => (
              <motion.div 
                layout
                key={item.cartId} 
                className="bg-white p-4 rounded-2xl flex flex-col sm:flex-row gap-6 border border-gray-100 shadow-sm relative"
              >
                <Link to={`/product/${item.id}`} className="w-full sm:w-32 aspect-square rounded-xl overflow-hidden flex-shrink-0 bg-gray-50">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-serif text-lg font-bold text-[#1E3A8A] hover:text-[#D63384] transition-colors">{item.name}</h3>
                      </Link>
                      <p className="text-sm text-gray-500 mt-1">
                        {item.selectedSize && <span className="mr-3">Size: {item.selectedSize}</span>}
                        {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                      </p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.cartId)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-2 sm:absolute sm:top-4 sm:right-4"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  
                  <div className="flex justify-between items-end mt-auto pt-4">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button 
                        onClick={() => updateCartQuantity(item.cartId, item.quantity - 1)}
                        className="px-3 py-1 text-gray-600 hover:text-[#D63384]"
                      >-</button>
                      <span className="px-3 py-1 text-sm font-medium w-10 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item.cartId, item.quantity + 1)}
                        className="px-3 py-1 text-gray-600 hover:text-[#D63384]"
                      >+</button>
                    </div>
                    <p className="font-medium text-[#D63384]">
                      {item.currency}{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            
            <div className="flex justify-between pt-4">
              <Link to="/shop" className="text-[#1E3A8A] font-medium hover:underline flex items-center text-sm">
                ← Continue Shopping
              </Link>
              <button onClick={clearCart} className="text-gray-500 hover:text-red-500 text-sm font-medium underline">
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm sticky top-28">
              <h3 className="font-serif text-xl font-bold text-[#1E3A8A] mb-6 border-b pb-4">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₦{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>
              
              <div className="border-t pt-4 mb-8">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-[#1E3A8A] text-lg">Total</span>
                  <span className="font-bold text-2xl text-[#D63384]">₦{cartTotal.toLocaleString()}</span>
                </div>
              </div>
              
              <button 
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full bg-[#1E3A8A] text-white py-4 rounded-full font-medium tracking-wide flex items-center justify-center hover:bg-[#152a66] transition-colors shadow-lg shadow-blue-900/20 disabled:opacity-75"
              >
                {isProcessing ? <Loader2 className="animate-spin mr-2" size={20} /> : null}
                {isProcessing ? 'Processing...' : 'Proceed to Checkout'}
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" className="h-4 opacity-50 grayscale" />
                 <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-50 grayscale" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
