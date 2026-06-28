import React, { useState, useEffect } from 'react';
import api from '../../api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { BarChart3, Users, Wrench, ClipboardList, Clock, CheckCircle, XCircle, Loader } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then((res) => setStats(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const cards = [
    { label: 'Total Layanan', value: stats?.jumlah_layanan || 0, icon: Wrench, color: 'bg-brand-100 text-brand-700' },
    { label: 'Total Pelanggan', value: stats?.jumlah_pelanggan || 0, icon: Users, color: 'bg-blue-100 text-blue-700' },
    { label: 'Total Pemesanan', value: stats?.jumlah_pemesanan || 0, icon: ClipboardList, color: 'bg-purple-100 text-purple-700' },
  ];

  const statusCards = [
    { label: 'Pending', value: stats?.pending || 0, icon: Clock, color: 'bg-amber-100 text-amber-700', ring: 'ring-amber-200' },
    { label: 'Diproses', value: stats?.diproses || 0, icon: Loader, color: 'bg-blue-100 text-blue-700', ring: 'ring-blue-200' },
    { label: 'Selesai', value: stats?.selesai || 0, icon: CheckCircle, color: 'bg-green-100 text-green-700', ring: 'ring-green-200' },
    { label: 'Dibatalkan', value: stats?.dibatalkan || 0, icon: XCircle, color: 'bg-red-100 text-red-700', ring: 'ring-red-200' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Admin</h1>
        <p className="mt-1 text-sm text-slate-500">Ringkasan data dan statistik layanan</p>
      </div>

      {/* Main Stats */}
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

      {/* Status Breakdown */}
      <div className="mb-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
          <BarChart3 className="h-5 w-5 text-slate-400" />
          Status Pemesanan
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statusCards.map((card, i) => (
            <div key={i} className={`panel p-5 ring-1 ${card.ring}`}>
              <div className="flex items-center justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.color}`}>
                  <card.icon className="h-5 w-5" />
                </div>
                <span className="text-3xl font-bold text-slate-900">{card.value}</span>
              </div>
              <p className="mt-3 text-sm font-medium text-slate-600">{card.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
