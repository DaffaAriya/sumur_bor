import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import AdminLayout from './components/AdminLayout';
import PelangganLayout from './components/PelangganLayout';

// Public pages
import HomePage from './pages/HomePage';
import LayananPage from './pages/LayananPage';
import LayananDetailPage from './pages/LayananDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLayanan from './pages/admin/AdminLayanan';
import AdminPemesanan from './pages/admin/AdminPemesanan';

// Pelanggan pages
import PelangganDashboard from './pages/pelanggan/PelangganDashboard';
import BuatPemesanan from './pages/pelanggan/BuatPemesanan';
import PemesananSaya from './pages/pelanggan/PemesananSaya';

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes with Header & Footer */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/layanan" element={<LayananPage />} />
            <Route path="/layanan/:id" element={<LayananDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Admin routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="layanan" element={<AdminLayanan />} />
            <Route path="pemesanan" element={<AdminPemesanan />} />
          </Route>

          {/* Pelanggan routes */}
          <Route
            path="/pelanggan"
            element={
              <ProtectedRoute role="pelanggan">
                <PelangganLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<PelangganDashboard />} />
            <Route path="pesan" element={<BuatPemesanan />} />
            <Route path="pesanan" element={<PemesananSaya />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
