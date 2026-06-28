import React, { useState, useEffect } from 'react';
import api from '../../api';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { ClipboardList, Eye, Image as ImageIcon, X } from 'lucide-react';

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

const formatDate = (date) =>
  new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

const statusOptions = ['pending', 'diproses', 'selesai', 'dibatalkan'];

export default function AdminPemesanan() {
  const [pemesanan, setPemesanan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('semua');
  const [updating, setUpdating] = useState(null);
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    api.get('/admin/pemesanan')
      .then((res) => setPemesanan(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    setUpdating(id);
    try {
      const res = await api.put(`/admin/pemesanan/${id}/status`, { status: newStatus });
      setPemesanan((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...res.data.data } : p))
      );
    } catch {
      alert('Gagal mengubah status.');
    } finally {
      setUpdating(null);
    }
  };

  const filtered = filter === 'semua'
    ? pemesanan
    : pemesanan.filter((p) => p.status === filter);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Kelola Pemesanan</h1>
        <p className="mt-1 text-sm text-slate-500">{pemesanan.length} total pemesanan</p>
      </div>

      {/* Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {['semua', ...statusOptions].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
              filter === s
                ? 'bg-brand-700 text-white'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {s} {s !== 'semua' && `(${pemesanan.filter((p) => p.status === s).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="panel py-16 text-center">
          <ClipboardList className="mx-auto mb-4 h-12 w-12 text-slate-300" />
          <h3 className="text-lg font-semibold text-slate-900">Tidak Ada Pemesanan</h3>
          <p className="mt-1 text-sm text-slate-500">
            {filter === 'semua' ? 'Belum ada pemesanan masuk.' : `Tidak ada pesanan berstatus "${filter}".`}
          </p>
        </div>
      ) : (
        <div className="panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left">
                  <th className="px-4 py-3 font-semibold text-slate-600">ID</th>
                  <th className="px-4 py-3 font-semibold text-slate-600">Pelanggan</th>
                  <th className="px-4 py-3 font-semibold text-slate-600">Layanan</th>
                  <th className="px-4 py-3 font-semibold text-slate-600">Tanggal</th>
                  <th className="px-4 py-3 font-semibold text-slate-600">Harga</th>
                  <th className="px-4 py-3 font-semibold text-slate-600">Status</th>
                  <th className="px-4 py-3 font-semibold text-slate-600">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition">
                    <td className="px-4 py-3 font-medium text-slate-900">#{item.id}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">{item.user?.name}</p>
                      <p className="text-xs text-slate-500">{item.user?.no_hp}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{item.layanan?.nama_layanan}</td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(item.tanggal_pemesanan)}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{formatRupiah(item.total_harga)}</td>
                    <td className="px-4 py-3">
                      <select
                        value={item.status}
                        onChange={(e) => handleStatusChange(item.id, e.target.value)}
                        disabled={updating === item.id}
                        className="!w-auto !py-1.5 !px-2 !text-xs font-medium rounded-full"
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setDetail(item)}
                        className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
                        title="Lihat Detail"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="panel animate-fade-in w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Detail Pemesanan #{detail.id}</h2>
              <button onClick={() => setDetail(null)} className="rounded-md p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Pelanggan</p>
                  <p className="font-medium text-slate-900">{detail.user?.name}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">No. HP</p>
                  <p className="font-medium text-slate-900">{detail.user?.no_hp || '-'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="font-medium text-slate-900">{detail.user?.email}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Status</p>
                  <StatusBadge status={detail.status} />
                </div>
              </div>

              <hr className="border-slate-200" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Layanan</p>
                  <p className="font-medium text-slate-900">{detail.layanan?.nama_layanan}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Tanggal Pemesanan</p>
                  <p className="font-medium text-slate-900">{formatDate(detail.tanggal_pemesanan)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Total Harga</p>
                  <p className="font-bold text-brand-700">{formatRupiah(detail.total_harga)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">DP (10%)</p>
                  <p className="font-bold text-brand-700">{formatRupiah(detail.dp_pembayaran)}</p>
                </div>
              </div>

              {detail.catatan && (
                <div>
                  <p className="text-xs text-slate-500">Catatan</p>
                  <p className="mt-1 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{detail.catatan}</p>
                </div>
              )}

              {detail.bukti_transfer_url && (
                <div>
                  <p className="mb-2 text-xs text-slate-500">Bukti Transfer</p>
                  <a
                    href={detail.bukti_transfer_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline"
                  >
                    <ImageIcon className="h-4 w-4" />
                    Lihat Bukti Transfer
                  </a>
                </div>
              )}

              <div>
                <p className="text-xs text-slate-500">Alamat Pelanggan</p>
                <p className="mt-1 text-sm text-slate-700">{detail.user?.alamat || '-'}</p>
              </div>
            </div>

            <button onClick={() => setDetail(null)} className="btn-secondary mt-6 w-full justify-center">
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
