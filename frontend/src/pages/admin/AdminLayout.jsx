import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Smartphone,
  ShoppingCart,
  Users,
  Star,
  ArrowLeft,
  Shield,
  Layers
} from 'lucide-react';
import Logo from '../../components/Logo';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const location = useLocation();
  const { user } = useAuth();

  const navItems = [
    { path: '/admin', label: 'Dashboard Overview', icon: LayoutDashboard },
    { path: '/admin/products', label: 'Products & Stock', icon: Smartphone },
    { path: '/admin/orders', label: 'Orders & Fulfillment', icon: ShoppingCart },
    { path: '/admin/customers', label: 'Customers', icon: Users },
    { path: '/admin/reviews', label: 'Reviews Moderation', icon: Star },
  ];

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col md:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-brand-navy text-white shrink-0 p-6 flex flex-col justify-between border-r border-slate-800">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Logo light={true} />
          </div>

          <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2.5">
            <Shield className="w-4 h-4 text-brand-gold" />
            <div className="text-xs">
              <div className="font-bold text-white">Admin Control</div>
              <div className="text-[10px] text-slate-400 truncate">{user?.name}</div>
            </div>
          </div>

          <nav className="space-y-1 text-xs font-semibold">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all ${
                    isActive
                      ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/20 font-bold'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-800">
          <Link
            to="/"
            className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Public Storefront
          </Link>
        </div>
      </aside>

      {/* Admin Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
