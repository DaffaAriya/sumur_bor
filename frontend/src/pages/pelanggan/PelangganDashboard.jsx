import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { ShoppingCart, Clock, CheckCircle, ClipboardList, ArrowRight } from 'lucide-react';

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

const formatDate = (date) =>
  new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

export default function PelangganDashboard() {
  const { user } = useAuth();
  const [pesanan, setPesanan] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/pemesanan-saya')
      .then((res) => setPesanan(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const totalPesanan = pesanan.length;
  const pending = pesanan.filter((p) => p.status === 'pending').length;
  const selesai = pesanan.filter((p) => p.status === 'selesai').length;

  const cards = [
    { label: 'Total Pesanan', value: totalPesanan, icon: ClipboardList, color: 'bg-brand-100 text-brand-700' },
    { label: 'Pending', value: pending, icon: Clock, color: 'bg-amber-100 text-amber-700' },
    { label: 'Selesai', value: selesai, icon: CheckCircle, color: 'bg-green-100 text-green-700' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Halo, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="mt-1 text-sm text-slate-500">Selamat datang di dashboard Anda</p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {cards.map((card, i) => (
          <div key={i} className="panel p-5">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}>
                <card.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500">{card.label}</p>
                <p className="text-2xl font-bold text-slate-900">{card.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <Link to="/pelanggan/pesan" className="btn-primary">
          <ShoppingCart className="h-4 w-4" />
          Pesan Layanan Baru
        </Link>
      </div>

      {/* Recent Orders */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Pesanan Terbaru</h2>
          {pesanan.length > 3 && (
            <Link to="/pelanggan/pesanan" className="text-sm font-medium text-brand-700 hover:underline flex items-center gap-1">
              Lihat Semua <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {pesanan.length === 0 ? (
          <div className="panel py-12 text-center">
            <ClipboardList className="mx-auto mb-4 h-10 w-10 text-slate-300" />
            <h3 className="font-semibold text-slate-900">Belum Ada Pesanan</h3>
            <p className="mt-1 text-sm text-slate-500">Mulai pesan layanan kami sekarang!</p>
            <Link to="/pelanggan/pesan" className="btn-primary mt-4 inline-flex">
              <ShoppingCart className="h-4 w-4" /> Pesan Sekarang
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {pesanan.slice(0, 3).map((item) => (
              <div key={item.id} className="panel flex items-center justify-between p-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium text-slate-900">{item.layanan?.nama_layanan}</h3>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    {formatDate(item.tanggal_pemesanan)} · {formatRupiah(item.total_harga)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
