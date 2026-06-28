import React, { useState, useEffect } from 'react';
import api from '../../api';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { ClipboardList, Image as ImageIcon, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

const formatDate = (date) =>
  new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

export default function PemesananSaya() {
  const [pesanan, setPesanan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    api.get('/pemesanan-saya')
      .then((res) => setPesanan(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pesanan Saya</h1>
          <p className="mt-1 text-sm text-slate-500">{pesanan.length} pesanan</p>
        </div>
        <Link to="/pelanggan/pesan" className="btn-primary">
          Pesan Baru
        </Link>
      </div>

      {pesanan.length === 0 ? (
        <div className="panel py-16 text-center">
          <ClipboardList className="mx-auto mb-4 h-12 w-12 text-slate-300" />
          <h3 className="text-lg font-semibold text-slate-900">Belum Ada Pesanan</h3>
          <p className="mt-1 text-sm text-slate-500">Anda belum memiliki pesanan.</p>
          <Link to="/pelanggan/pesan" className="btn-primary mt-4 inline-flex">
            Pesan Sekarang
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {pesanan.map((item) => (
            <div key={item.id} className="panel overflow-hidden">
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-slate-400">#{item.id}</span>
                    <h3 className="font-semibold text-slate-900">{item.layanan?.nama_layanan}</h3>
                    <StatusBadge status={item.status} />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                    <span>📅 {formatDate(item.tanggal_pemesanan)}</span>
                    <span>💰 {formatRupiah(item.total_harga)}</span>
                    <span>🏦 DP: {formatRupiah(item.dp_pembayaran)}</span>
                  </div>
                  {item.catatan && (
                    <p className="mt-2 text-sm text-slate-500 line-clamp-1">
                      📝 {item.catatan}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setDetail(item)}
                  className="btn-secondary shrink-0 text-sm"
                >
                  Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="panel animate-fade-in w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Detail Pesanan #{detail.id}</h2>
              <button onClick={() => setDetail(null)} className="rounded-md p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Layanan</p>
                  <p className="font-medium text-slate-900">{detail.layanan?.nama_layanan}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Status</p>
                  <StatusBadge status={detail.status} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Tanggal Pemesanan</p>
                  <p className="font-medium text-slate-900">{formatDate(detail.tanggal_pemesanan)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Dibuat</p>
                  <p className="font-medium text-slate-900">{formatDate(detail.created_at)}</p>
                </div>
              </div>

              <hr className="border-slate-200" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Total Harga</p>
                  <p className="text-lg font-bold text-brand-700">{formatRupiah(detail.total_harga)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">DP (10%)</p>
                  <p className="text-lg font-bold text-brand-700">{formatRupiah(detail.dp_pembayaran)}</p>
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
