import React, { useState, useEffect } from 'react';
import { Star, Trash2, CheckCircle2, XCircle } from 'lucide-react';
import api from '../../services/api';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await api.get('/reviews?limit=50');
      if (res.data?.success) {
        setReviews(res.data.reviews);
      }
    } catch (err) {
      console.error('Error fetching admin reviews', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleToggleApprove = async (reviewId, currentApproval) => {
    try {
      await api.put(`/reviews/${reviewId}/approve`, { isApproved: !currentApproval });
      fetchReviews();
    } catch (err) {
      alert('Error updating review status');
    }
  };

  const handleDelete = async (reviewId) => {
    if (!window.confirm('Delete this customer review permanently?')) return;
    try {
      await api.delete(`/reviews/${reviewId}`);
      fetchReviews();
    } catch (err) {
      alert('Error deleting review');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-brand-navy">Customer Reviews Moderation</h1>
        <p className="text-xs text-brand-grey">Review, approve, or remove product ratings submitted by store buyers</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                <th className="p-4">Customer</th>
                <th className="p-4">Product</th>
                <th className="p-4">Rating</th>
                <th className="p-4">Review Content</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reviews.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-400">
                    No customer reviews found.
                  </td>
                </tr>
              ) : (
                reviews.map((r) => (
                  <tr key={r._id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold text-brand-navy">{r.user?.name || 'Customer'}</td>
                    <td className="p-4 font-medium text-slate-700">{r.product?.name || 'Smartphone'}</td>
                    <td className="p-4 font-bold text-amber-500">★ {r.rating}/5</td>
                    <td className="p-4 max-w-xs">
                      <div className="font-semibold text-brand-navy line-clamp-1">{r.title}</div>
                      <div className="text-[11px] text-slate-500 line-clamp-2">{r.comment}</div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        r.isApproved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {r.isApproved ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleToggleApprove(r._id, r.isApproved)}
                        className={`text-xs font-bold underline ${
                          r.isApproved ? 'text-amber-600' : 'text-emerald-600'
                        }`}
                      >
                        {r.isApproved ? 'Unapprove' : 'Approve'}
                      </button>
                      <button
                        onClick={() => handleDelete(r._id)}
                        className="text-xs text-red-500 hover:text-red-700 font-bold ml-2"
                      >
                        Delete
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

export default AdminReviews;
