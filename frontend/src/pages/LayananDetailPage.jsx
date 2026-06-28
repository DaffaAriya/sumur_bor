import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { Droplets, ArrowLeft, ShoppingCart, Info, Calculator } from 'lucide-react';

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

export default function LayananDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [layanan, setLayanan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get(`/layanan/${id}`)
      .then((res) => setLayanan(res.data.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;

  if (error || !layanan) {
    return (
      <div className="page-container py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Layanan Tidak Ditemukan</h2>
        <p className="mt-2 text-slate-500">Layanan yang Anda cari tidak tersedia.</p>
        <Link to="/layanan" className="btn-primary mt-6 inline-flex">
          <ArrowLeft className="h-4 w-4" /> Kembali ke Layanan
        </Link>
      </div>
    );
  }

  const dp = layanan.harga_layanan * 0.1;

  const handlePesan = () => {
    if (!user) {
      navigate('/login');
    } else if (user.role === 'pelanggan') {
      navigate('/pelanggan/pesan', { state: { layananId: layanan.id } });
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Breadcrumb */}
      <section className="bg-gradient-to-br from-brand-900 to-brand-700 py-10 sm:py-14">
        <div className="page-container">
          <Link to="/layanan" className="mb-3 inline-flex items-center gap-1 text-sm text-brand-200 hover:text-white transition">
            <ArrowLeft className="h-4 w-4" /> Kembali ke Layanan
          </Link>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">{layanan.nama_layanan}</h1>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="page-container">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Image */}
            <div className="lg:col-span-3">
              <div className="panel overflow-hidden">
                <div className="aspect-video bg-slate-100">
                  {layanan.gambar_url ? (
                    <img
                      src={layanan.gambar_url}
                      alt={layanan.nama_layanan}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-brand-100">
                      <Droplets className="h-20 w-20 text-brand-300" />
                    </div>
                  )}
                </div>
              </div>

              {/* Deskripsi */}
              <div className="panel mt-6 p-6">
                <h2 className="mb-4 text-lg font-semibold text-slate-900">Deskripsi Layanan</h2>
                <p className="leading-relaxed text-slate-600 whitespace-pre-line">{layanan.deskripsi}</p>
              </div>
            </div>

            {/* Sidebar: Harga & CTA */}
            <div className="lg:col-span-2">
              <div className="panel sticky top-20 p-6">
                <h2 className="mb-1 text-sm font-medium text-slate-500">Harga Layanan</h2>
                <p className="mb-6 text-3xl font-bold text-brand-700">{formatRupiah(layanan.harga_layanan)}</p>

                <div className="mb-6 space-y-3 rounded-lg bg-brand-50 p-4">
                  <div className="flex items-start gap-2">
                    <Calculator className="mt-0.5 h-4 w-4 text-brand-600" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">DP Pembayaran (10%)</p>
                      <p className="text-lg font-bold text-brand-700">{formatRupiah(dp)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Info className="mt-0.5 h-4 w-4 text-brand-600" />
                    <p className="text-xs text-slate-600">
                      Sisa pembayaran dilunasi setelah pekerjaan selesai.
                    </p>
                  </div>
                </div>

                <button onClick={handlePesan} className="btn-primary w-full justify-center py-3 text-base">
                  <ShoppingCart className="h-5 w-5" />
                  {user ? 'Pesan Sekarang' : 'Login untuk Memesan'}
                </button>

                {!user && (
                  <p className="mt-3 text-center text-xs text-slate-500">
                    Belum punya akun?{' '}
                    <Link to="/register" className="font-medium text-brand-700 hover:underline">
                      Daftar gratis
                    </Link>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
