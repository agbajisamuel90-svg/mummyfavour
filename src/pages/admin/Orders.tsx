import { useState, useEffect } from 'react';
import { Search, Filter, MoreHorizontal, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (
            quantity
          )
        `)
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      if (data) setOrders(data);
    } catch (e: any) {
      toast.error('Failed to load orders: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();

    if (supabase) {
      const channel = supabase.channel('orders_page_changes')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, fetchOrders)
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, []);

  const updateOrderStatus = async (orderId: string, status: string) => {
    if (!supabase) return;
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId);

      if (error) throw error;
      toast.success('Order status updated');
    } catch (e: any) {
      toast.error('Failed to update status: ' + e.message);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin text-[#1E3A8A]" size={32} /></div>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-2xl font-bold font-serif text-[#1E3A8A]">Order Management</h1>
        <div className="flex space-x-4 w-full sm:w-auto">
           <div className="relative flex-1 sm:flex-none">
             <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
             <input type="text" placeholder="Search orders..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#1E3A8A]" />
           </div>
           <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium flex items-center hover:bg-gray-50">
             <Filter size={18} className="mr-2" /> Filter
           </button>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead className="bg-[#F8F9FA]">
              <tr className="text-gray-500 text-sm">
                <th className="px-6 py-4 font-medium">Order ID</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Items</th>
                <th className="px-6 py-4 font-medium">Total Amount</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-100">
              {orders.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">No orders found.</td></tr>
              ) : orders.map(order => {
                const itemCount = order.order_items ? order.order_items.reduce((acc: number, item: any) => acc + item.quantity, 0) : 0;
                const formattedDate = new Date(order.created_at).toLocaleDateString();
                
                return (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900 truncate max-w-[120px]" title={order.id}>{order.id}</td>
                    <td className="px-6 py-4 text-gray-500">{formattedDate}</td>
                    <td className="px-6 py-4 text-gray-900">
                      <div>{order.customer_name}</div>
                      <div className="text-xs text-gray-500">{order.customer_email}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{itemCount} items</td>
                    <td className="px-6 py-4 font-medium text-[#1E3A8A]">₦{Number(order.total_amount).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <select 
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium outline-none cursor-pointer border-r-[8px] border-r-transparent ${
                          order.status === 'Delivered' ? 'text-green-600 bg-green-50 focus:ring-green-400' : 
                          order.status === 'Processing' ? 'text-orange-600 bg-orange-50 focus:ring-orange-400' : 
                          order.status === 'Shipped' ? 'text-blue-600 bg-blue-50 focus:ring-blue-400' : 
                          'text-gray-600 bg-gray-100 focus:ring-gray-300'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
