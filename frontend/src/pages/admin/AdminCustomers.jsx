import React, { useState, useEffect } from 'react';
import { Users, Mail, Phone, ShoppingCart, Search } from 'lucide-react';
import api from '../../services/api';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const url = search ? `/admin/customers?search=${encodeURIComponent(search)}` : '/admin/customers';
      const res = await api.get(url);
      if (res.data?.success) {
        setCustomers(res.data.customers);
      }
    } catch (err) {
      console.error('Error fetching customers', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [search]);

  const formatPrice = (num) => 'Rs. ' + Number(num || 0).toLocaleString('en-PK');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-brand-navy">Registered Customers</h1>
          <p className="text-xs text-brand-grey">Customer profiles, total spent, and past order volume</p>
        </div>

        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full bg-white border border-slate-200 text-xs px-3 py-2 pl-8 rounded-xl outline-none focus:border-brand-blue"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                <th className="p-4">Customer Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Orders Placed</th>
                <th className="p-4">Total Spent</th>
                <th className="p-4">Registered Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map((c) => (
                <tr key={c._id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold text-brand-navy flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-slate-100 text-brand-blue font-bold flex items-center justify-center text-[11px]">
                      {c.name?.charAt(0).toUpperCase()}
                    </div>
                    {c.name}
                  </td>
                  <td className="p-4 text-slate-600">{c.email}</td>
                  <td className="p-4 text-slate-600">{c.phone || '-'}</td>
                  <td className="p-4 font-bold text-brand-blue">{c.orderCount || 0}</td>
                  <td className="p-4 font-black text-brand-navy">{formatPrice(c.totalSpent)}</td>
                  <td className="p-4 text-slate-400">
                    {new Date(c.createdAt).toLocaleDateString('en-PK')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCustomers;
