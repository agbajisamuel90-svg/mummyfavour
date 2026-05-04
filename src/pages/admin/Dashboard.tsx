import { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { Package, ShoppingCart, LayoutGrid, Star, Hash } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function Dashboard() {
  const { products } = useShop();
  const [orders, setOrders] = useState<any[]>([]);
  const [revenue, setRevenue] = useState(0);

  useEffect(() => {
    if (!supabase) return;
    const fetchOrders = async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
      if (data) {
        setOrders(data);
        setRevenue(data.reduce((acc, order) => acc + Number(order.total_amount), 0));
      }
    };
    
    fetchOrders();

    const channel = supabase.channel('orders_dashboard_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, fetchOrders)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const totalProducts = products.length;
  // Calculate distinct categories
  const categories = new Set(products.map(p => p.category));
  const totalCategories = categories.size;
  const featuredProductsCount = products.filter(p => p.isFeatured).length;
  const inventoryCount = products.reduce((acc, curr) => acc + curr.stock, 0);

  const stats = [
    { name: 'Total Products', value: totalProducts.toString(), icon: Package, color: 'text-purple-600', bg: 'bg-purple-100' },
    { name: 'Total Revenue', value: `₦${revenue.toLocaleString()}`, icon: Hash, color: 'text-green-600', bg: 'bg-green-100' },
    { name: 'Total Orders', value: orders.length.toString(), icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Inventory Count', value: inventoryCount.toString(), icon: LayoutGrid, color: 'text-[#D63384]', bg: 'bg-pink-100' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold font-serif text-[#1E3A8A] mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bg} ${stat.color} mr-4`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-lg font-bold font-serif text-[#1E3A8A] mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 text-sm border-b border-gray-100">
                  <th className="pb-3 font-medium">Order ID</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {orders.length === 0 ? (
                  <tr><td colSpan={4} className="py-4 text-center text-gray-500">No recent orders.</td></tr>
                ) : orders.slice(0, 5).map(order => (
                  <tr key={order.id} className="border-b border-gray-50">
                    <td className="py-4 font-medium text-gray-900 truncate max-w-[100px]">{order.id}</td>
                    <td className="py-4 text-gray-600">{order.customer_name}</td>
                    <td className="py-4 font-medium text-[#1E3A8A]">₦{order.total_amount.toLocaleString()}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === 'Delivered' ? 'text-green-600 bg-green-50' : 
                        order.status === 'Processing' ? 'text-orange-600 bg-orange-50' : 
                        order.status === 'Shipped' ? 'text-blue-600 bg-blue-50' : 
                        'text-gray-600 bg-gray-100'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
           <h2 className="text-lg font-bold font-serif text-[#1E3A8A] mb-4">Top Selling</h2>
           <div className="space-y-4">
             {products.length === 0 ? (
                <p className="text-gray-500 text-sm">No products available.</p>
             ) : products.slice(0, 4).map(product => (
               <div key={product.id} className="flex items-center gap-4">
                 <img src={product.images[0]} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                 <div>
                   <h3 className="text-sm font-medium text-gray-900 line-clamp-1">{product.name}</h3>
                   <p className="text-xs text-gray-500">Available: {product.stock}</p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
