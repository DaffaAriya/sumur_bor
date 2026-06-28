import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, ShoppingCart, ClipboardList, LogOut, Drill, Home } from 'lucide-react';

export default function PelangganLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const sidebarLink = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
      isActive
        ? 'bg-brand-100 text-brand-900'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <div className="flex min-h-screen bg-stone-50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-6">
          <Drill className="h-6 w-6 text-brand-700" />
          <span className="font-bold text-brand-900">Sumur Bor</span>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          <NavLink className={sidebarLink} to="/" end>
            <Home className="h-5 w-5" />
            Beranda
          </NavLink>
          <NavLink className={sidebarLink} to="/pelanggan" end>
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </NavLink>
          <NavLink className={sidebarLink} to="/pelanggan/pesan">
            <ShoppingCart className="h-5 w-5" />
            Pesan Layanan
          </NavLink>
          <NavLink className={sidebarLink} to="/pelanggan/pesanan">
            <ClipboardList className="h-5 w-5" />
            Pesanan Saya
          </NavLink>
        </nav>

        <div className="border-t border-slate-200 p-4">
          <div className="mb-3 rounded-lg bg-slate-50 p-3">
            <p className="text-sm font-medium text-slate-900">{user?.name}</p>
            <p className="text-xs text-slate-500">{user?.email}</p>
          </div>
          <button onClick={handleLogout} className="btn-secondary w-full justify-center">
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="fixed inset-x-0 top-0 z-20 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
        <div className="flex items-center gap-2">
          <Drill className="h-5 w-5 text-brand-700" />
          <span className="font-bold text-brand-900">Sumur Bor</span>
        </div>
        <div className="flex items-center gap-2">
          <NavLink to="/pelanggan" end className="rounded-md p-2 text-slate-500 hover:bg-slate-100">
            <LayoutDashboard className="h-5 w-5" />
          </NavLink>
          <NavLink to="/pelanggan/pesan" className="rounded-md p-2 text-slate-500 hover:bg-slate-100">
            <ShoppingCart className="h-5 w-5" />
          </NavLink>
          <NavLink to="/pelanggan/pesanan" className="rounded-md p-2 text-slate-500 hover:bg-slate-100">
            <ClipboardList className="h-5 w-5" />
          </NavLink>
          <button onClick={handleLogout} className="rounded-md p-2 text-slate-500 hover:bg-slate-100">
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 pt-14 lg:ml-64 lg:pt-0">
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
