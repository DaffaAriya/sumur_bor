import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Drill, LogOut, UserRound, Menu, X } from 'lucide-react';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-brand-100 text-brand-900'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-md px-3 py-2.5 text-base font-medium transition ${
      isActive
        ? 'bg-brand-100 text-brand-900'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold text-brand-900">
          <Drill className="h-6 w-6" />
          Sumur Bor
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink className={linkClass} to="/" end>Home</NavLink>
          <NavLink className={linkClass} to="/layanan">Layanan</NavLink>
          <NavLink className={linkClass} to="/about">Tentang</NavLink>
          <NavLink className={linkClass} to="/contact">Kontak</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link
                className="btn-secondary hidden sm:inline-flex"
                to={user.role === 'admin' ? '/admin' : '/pelanggan'}
              >
                <UserRound className="h-4 w-4" />
                Dashboard
              </Link>
              <button
                className="btn-secondary"
                type="button"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link className="btn-secondary" to="/login">Login</Link>
              <Link className="btn-primary hidden sm:inline-flex" to="/register">Daftar</Link>
            </>
          )}
          <button
            type="button"
            className="ml-1 rounded-md p-2 text-slate-500 transition hover:bg-slate-100 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="animate-fade-in border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden">
          <div className="space-y-1">
            <NavLink className={mobileLinkClass} to="/" end onClick={closeMobile}>Home</NavLink>
            <NavLink className={mobileLinkClass} to="/layanan" onClick={closeMobile}>Layanan</NavLink>
            <NavLink className={mobileLinkClass} to="/about" onClick={closeMobile}>Tentang</NavLink>
            <NavLink className={mobileLinkClass} to="/contact" onClick={closeMobile}>Kontak</NavLink>
            {user && (
              <NavLink
                className={mobileLinkClass}
                to={user.role === 'admin' ? '/admin' : '/pelanggan'}
                onClick={closeMobile}
              >
                Dashboard
              </NavLink>
            )}
            {!user && (
              <NavLink className={mobileLinkClass} to="/register" onClick={closeMobile}>Daftar</NavLink>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
