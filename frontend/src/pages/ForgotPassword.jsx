import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '../services/api';
import Logo from '../components/Logo';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await api.post('/auth/forgot-password', { email });
      if (res.data?.success) {
        setStatus({
          type: 'success',
          text: 'Password reset link has been dispatched to your email address.',
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Email not found in our customer database.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-card space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-block mb-1">
            <Logo />
          </div>
          <h2 className="text-2xl font-black text-brand-navy tracking-tight">
            Reset Password
          </h2>
          <p className="text-xs text-brand-grey">
            Enter your registered email address and we will provide password recovery instructions
          </p>
        </div>

        {status && (
          <div className={`p-4 rounded-2xl flex items-center gap-3 text-xs font-semibold ${
            status.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {status.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
            {status.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 pl-9 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white font-bold py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-brand-blue/20"
          >
            {loading ? 'Sending...' : 'Request Reset Link'}
          </button>
        </form>

        <div className="text-center text-xs pt-2">
          <Link to="/login" className="inline-flex items-center gap-1.5 text-brand-grey hover:text-brand-navy font-semibold">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
