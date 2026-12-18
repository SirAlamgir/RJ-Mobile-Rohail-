import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Package,
  Users,
  AlertTriangle,
  ExternalLink,
  Smartphone,
  CheckCircle2
} from 'lucide-react';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/admin/dashboard');
        if (res.data?.success) {
          setStats(res.data.stats);
        }
      } catch (err) {
        console.error('Failed to load admin stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const formatPrice = (num) => 'Rs. ' + Number(num || 0).toLocaleString('en-PK');

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-2">
        <div className="w-8 h-8 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
        <span className="text-xs text-brand-grey font-semibold">Loading Admin Analytics...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
          Store Operations & Analytics
        </h1>
        <p className="text-xs text-brand-grey mt-1">
          Live overview of sales revenue, orders fulfillment, and inventory stock levels
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-brand-grey">
            <span>Total Sales Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-brand-navy">
            {formatPrice(stats?.totalRevenue)}
          </div>
          <div className="text-[11px] text-emerald-600 font-bold">
            Live Atlas Database Volume
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-brand-grey">
            <span>Customer Orders</span>
            <Package className="w-4 h-4 text-brand-blue" />
          </div>
          <div className="text-2xl font-black text-brand-navy">
            {stats?.totalOrders || 0}
          </div>
          <div className="text-[11px] text-brand-blue font-bold">
            Active Store Orders
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-brand-grey">
            <span>Catalog Smartphones</span>
            <Smartphone className="w-4 h-4 text-brand-gold" />
          </div>
          <div className="text-2xl font-black text-brand-navy">
            {stats?.totalProducts || 0}
          </div>
          <div className="text-[11px] text-brand-gold-dark font-bold">
            Active Devices in Inventory
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-brand-grey">
            <span>Registered Buyers</span>
            <Users className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-brand-navy">
            {stats?.totalUsers || 0}
          </div>
          <div className="text-[11px] text-purple-600 font-bold">
            Verified Customer Accounts
          </div>
        </div>
      </div>

      {/* Low Stock Alert Box */}
      {stats?.lowStock?.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-800">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            Low Stock Inventory Alert ({stats.lowStock.length} models with &le; 5 units remaining)
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {stats.lowStock.map((prod) => (
              <span key={prod._id} className="bg-white px-3 py-1 rounded-lg border border-amber-200 font-semibold text-brand-navy shadow-2xs">
                {prod.name}: <strong className="text-amber-600">{prod.stock} left</strong>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Recent Orders Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-brand-navy">Recent Customer Orders</h3>
          <Link to="/admin/orders" className="text-xs font-bold text-brand-blue hover:underline">
            View All Orders
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                <th className="pb-3">Order Number</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Date</th>
                <th className="pb-3">Total Amount</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats?.recentOrders?.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-6 text-center text-slate-400">
                    No orders placed yet.
                  </td>
                </tr>
              ) : (
                stats?.recentOrders?.map((ord) => (
                  <tr key={ord._id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 font-bold text-brand-blue">{ord.orderNumber}</td>
                    <td className="py-3 font-medium text-brand-navy">{ord.user?.name || 'Guest Buyer'}</td>
                    <td className="py-3 text-slate-500">
                      {new Date(ord.createdAt).toLocaleDateString('en-PK')}
                    </td>
                    <td className="py-3 font-bold text-brand-navy">{formatPrice(ord.totalAmount)}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        ord.orderStatus === 'delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-brand-blue'
                      }`}>
                        {ord.orderStatus}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <Link to={`/admin/orders`} className="text-brand-blue hover:underline font-semibold">
                        Manage
                      </Link>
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

export default AdminDashboard;
