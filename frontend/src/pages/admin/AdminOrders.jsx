import React, { useState, useEffect } from 'react';
import { Package, Truck, Check, Edit2, Search } from 'lucide-react';
import api from '../../services/api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const url = filterStatus ? `/orders?status=${filterStatus}` : '/orders';
      const res = await api.get(url);
      if (res.data?.success) {
        setOrders(res.data.orders);
      }
    } catch (err) {
      console.error('Error fetching admin orders', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [filterStatus]);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}/status`, { orderStatus: newStatus });
      fetchOrders();
    } catch (err) {
      alert('Error updating status');
    }
  };

  const handleUpdateTracking = async (orderId) => {
    const trackingNumber = prompt('Enter TCS Courier Tracking Number:');
    if (!trackingNumber) return;
    try {
      await api.put(`/orders/${orderId}/status`, { trackingNumber, orderStatus: 'shipped' });
      fetchOrders();
    } catch (err) {
      alert('Error updating tracking code');
    }
  };

  const formatPrice = (num) => 'Rs. ' + Number(num || 0).toLocaleString('en-PK');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-brand-navy">Order Fulfillment & Dispatch</h1>
          <p className="text-xs text-brand-grey">Process customer orders, update delivery milestones, and attach TCS tracking codes</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Filter by:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white border border-slate-200 text-xs font-bold px-3 py-2 rounded-xl outline-none"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer Details</th>
                <th className="p-4">Items Ordered</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Order Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-400">
                    No orders found matching this filter.
                  </td>
                </tr>
              ) : (
                orders.map((ord) => (
                  <tr key={ord._id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold text-brand-blue">{ord.orderNumber}</td>
                    <td className="p-4">
                      <div className="font-semibold text-brand-navy">{ord.shippingAddress?.fullName || ord.user?.name}</div>
                      <div className="text-[11px] text-slate-400">{ord.shippingAddress?.city} • {ord.shippingAddress?.phone}</div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        {ord.orderItems?.map((it, idx) => (
                          <div key={idx} className="font-medium text-slate-700">
                            {it.quantity}x {it.name}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold uppercase text-slate-700">{ord.paymentMethod?.replace('_', ' ')}</span>
                      <div className="text-[10px] text-slate-400 font-semibold uppercase">{ord.paymentStatus}</div>
                    </td>
                    <td className="p-4 font-bold text-brand-navy">{formatPrice(ord.totalAmount)}</td>
                    <td className="p-4">
                      <select
                        value={ord.orderStatus}
                        onChange={(e) => handleUpdateStatus(ord._id, e.target.value)}
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg border outline-none cursor-pointer ${
                          ord.orderStatus === 'delivered'
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : ord.orderStatus === 'shipped'
                            ? 'bg-blue-50 border-blue-300 text-brand-blue'
                            : 'bg-slate-50 border-slate-300 text-slate-700'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      {ord.trackingNumber && (
                        <div className="text-[10px] text-brand-blue font-bold mt-1">
                          TCS: {ord.trackingNumber}
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleUpdateTracking(ord._id)}
                        className="text-xs text-brand-blue hover:text-brand-blue-dark font-bold underline"
                      >
                        Set Tracking
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
