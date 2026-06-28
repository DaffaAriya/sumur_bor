import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { ShoppingCart, Calculator, Upload, CheckCircle } from 'lucide-react';

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

export default function BuatPemesanan() {
  const location = useLocation();
  const navigate = useNavigate();
  const preselectedId = location.state?.layananId || '';

  const [layananList, setLayananList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    layanan_id: preselectedId,
    tanggal_pemesanan: '',
    catatan: '',
    bukti_transfer: null,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    api.get('/layanan?page=1')
      .then((res) => {
        setLayananList(res.data.data || []);
        if (preselectedId) {
          setForm((f) => ({ ...f, layanan_id: String(preselectedId) }));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [preselectedId]);

  const selectedLayanan = layananList.find((l) => String(l.id) === String(form.layanan_id));
  const harga = selectedLayanan ? Number(selectedLayanan.harga_layanan) : 0;
  const dp = harga * 0.1;

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSubmitting(true);

    const formData = new FormData();
    formData.append('layanan_id', form.layanan_id);
    formData.append('tanggal_pemesanan', form.tanggal_pemesanan);
    if (form.catatan) formData.append('catatan', form.catatan);
    if (form.bukti_transfer) formData.append('bukti_transfer', form.bukti_transfer);

    try {
      await api.post('/pemesanan', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSuccess(true);
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setErrors({ layanan_id: ['Terjadi kesalahan. Silakan coba lagi.'] });
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (success) {
    return (
      <div className="animate-fade-in flex min-h-[60vh] items-center justify-center">
        <div className="panel max-w-md p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Pemesanan Berhasil!</h2>
          <p className="mt-2 text-sm text-slate-500">
            Pesanan Anda telah dikirim dan sedang menunggu konfirmasi dari admin.
          </p>
          <div className="mt-6 flex gap-3">
            <button onClick={() => navigate('/pelanggan/pesanan')} className="btn-primary flex-1 justify-center">
              Lihat Pesanan
            </button>
            <button onClick={() => { setSuccess(false); setForm({ layanan_id: '', tanggal_pemesanan: '', catatan: '', bukti_transfer: null }); }} className="btn-secondary flex-1 justify-center">
              Pesan Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Pesan Layanan</h1>
        <p className="mt-1 text-sm text-slate-500">Isi formulir berikut untuk memesan layanan</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Form */}
        <div className="lg:col-span-3">
          <div className="panel p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="layanan_id">Pilih Layanan</label>
                <select
                  id="layanan_id"
                  value={form.layanan_id}
                  onChange={(e) => setForm({ ...form, layanan_id: e.target.value })}
                  required
                  className="mt-1"
                >
                  <option value="">-- Pilih Layanan --</option>
                  {layananList.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.nama_layanan} — {formatRupiah(l.harga_layanan)}
                    </option>
                  ))}
                </select>
                {errors.layanan_id && <p className="mt-1 text-sm text-red-600">{errors.layanan_id[0]}</p>}
              </div>

              <div>
                <label htmlFor="tanggal_pemesanan">Tanggal Pemesanan</label>
                <input
                  id="tanggal_pemesanan"
                  type="date"
                  min={today}
                  value={form.tanggal_pemesanan}
                  onChange={(e) => setForm({ ...form, tanggal_pemesanan: e.target.value })}
                  required
                  className="mt-1"
                />
                {errors.tanggal_pemesanan && <p className="mt-1 text-sm text-red-600">{errors.tanggal_pemesanan[0]}</p>}
              </div>

              <div>
                <label htmlFor="catatan">Catatan (Opsional)</label>
                <textarea
                  id="catatan"
                  rows={3}
                  value={form.catatan}
                  onChange={(e) => setForm({ ...form, catatan: e.target.value })}
                  placeholder="Contoh: Lokasi di belakang rumah, akses jalan cukup lebar..."
                  className="mt-1"
                />
                {errors.catatan && <p className="mt-1 text-sm text-red-600">{errors.catatan[0]}</p>}
              </div>

              <div>
                <label htmlFor="bukti_transfer">Bukti Transfer DP (Opsional)</label>
                <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 p-5 text-sm text-slate-500 transition hover:border-brand-400 hover:text-brand-600">
                  <Upload className="h-5 w-5" />
                  {form.bukti_transfer ? form.bukti_transfer.name : 'Klik untuk upload bukti transfer'}
                  <input
                    id="bukti_transfer"
                    type="file"
                    accept="image/jpg,image/jpeg,image/png,image/webp,application/pdf"
                    onChange={(e) => setForm({ ...form, bukti_transfer: e.target.files[0] })}
                    className="hidden"
                  />
                </label>
                {errors.bukti_transfer && <p className="mt-1 text-sm text-red-600">{errors.bukti_transfer[0]}</p>}
              </div>

              <button type="submit" className="btn-primary w-full justify-center py-3" disabled={submitting || !form.layanan_id}>
                <ShoppingCart className="h-5 w-5" />
                {submitting ? 'Memproses...' : 'Kirim Pemesanan'}
              </button>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="panel sticky top-20 p-6">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Ringkasan Pesanan</h2>

            {selectedLayanan ? (
              <div className="space-y-4">
                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="font-medium text-slate-900">{selectedLayanan.nama_layanan}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-500">{selectedLayanan.deskripsi}</p>
                </div>

                <div className="space-y-2 border-t border-slate-200 pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Harga Layanan</span>
                    <span className="font-medium text-slate-900">{formatRupiah(harga)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-1 text-slate-500">
                      <Calculator className="h-3.5 w-3.5" /> DP (10%)
                    </span>
                    <span className="font-bold text-brand-700">{formatRupiah(dp)}</span>
                  </div>
                </div>

                <div className="rounded-lg bg-brand-50 p-3 text-xs text-slate-600">
                  <strong className="text-slate-900">Info:</strong> Bayar DP sebesar {formatRupiah(dp)} terlebih dahulu.
                  Sisa pembayaran {formatRupiah(harga - dp)} dilunasi setelah pekerjaan selesai.
                </div>
              </div>
            ) : (
              <div className="rounded-lg bg-slate-50 p-6 text-center text-sm text-slate-500">
                Pilih layanan untuk melihat ringkasan
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
