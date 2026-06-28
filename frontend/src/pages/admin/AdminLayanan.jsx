import React, { useState, useEffect } from 'react';
import api from '../../api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { Plus, Pencil, Trash2, X, Droplets, ImageIcon } from 'lucide-react';

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

const emptyForm = { nama_layanan: '', harga_layanan: '', deskripsi: '', gambar: null };

export default function AdminLayanan() {
  const [layanan, setLayanan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [preview, setPreview] = useState(null);

  const fetchLayanan = () => {
    setLoading(true);
    api.get('/layanan?page=1')
      .then((res) => setLayanan(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchLayanan(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setErrors({});
    setPreview(null);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      nama_layanan: item.nama_layanan,
      harga_layanan: item.harga_layanan,
      deskripsi: item.deskripsi,
      gambar: null,
    });
    setErrors({});
    setPreview(item.gambar_url);
    setShowModal(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, gambar: file });
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSaving(true);

    const formData = new FormData();
    formData.append('nama_layanan', form.nama_layanan);
    formData.append('harga_layanan', form.harga_layanan);
    formData.append('deskripsi', form.deskripsi);
    if (form.gambar) {
      formData.append('gambar', form.gambar);
    }

    try {
      if (editing) {
        // Use POST with _method=PUT for file upload
        formData.append('_method', 'PUT');
        await api.post(`/layanan/${editing.id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        await api.post('/layanan', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }
      setShowModal(false);
      fetchLayanan();
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus layanan ini?')) return;
    setDeleting(id);
    try {
      await api.delete(`/layanan/${id}`);
      fetchLayanan();
    } catch {
      alert('Gagal menghapus layanan.');
    } finally {
      setDeleting(null);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kelola Layanan</h1>
          <p className="mt-1 text-sm text-slate-500">{layanan.length} layanan terdaftar</p>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" /> Tambah Layanan
        </button>
      </div>

      {layanan.length === 0 ? (
        <div className="panel py-16 text-center">
          <Droplets className="mx-auto mb-4 h-12 w-12 text-slate-300" />
          <h3 className="text-lg font-semibold text-slate-900">Belum Ada Layanan</h3>
          <p className="mt-1 text-sm text-slate-500">Klik tombol "Tambah Layanan" untuk membuat layanan baru.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {layanan.map((item) => (
            <div key={item.id} className="panel overflow-hidden">
              <div className="aspect-video bg-slate-100">
                {item.gambar_url ? (
                  <img src={item.gambar_url} alt={item.nama_layanan} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-brand-100">
                    <Droplets className="h-10 w-10 text-brand-300" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900">{item.nama_layanan}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500">{item.deskripsi}</p>
                <p className="mt-2 text-lg font-bold text-brand-700">{formatRupiah(item.harga_layanan)}</p>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => openEdit(item)} className="btn-secondary flex-1 justify-center text-xs">
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="btn-danger flex-1 justify-center text-xs"
                    disabled={deleting === item.id}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {deleting === item.id ? 'Menghapus...' : 'Hapus'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="panel animate-fade-in w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editing ? 'Edit Layanan' : 'Tambah Layanan'}
              </h2>
              <button onClick={() => setShowModal(false)} className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="nama_layanan">Nama Layanan</label>
                <input
                  id="nama_layanan"
                  type="text"
                  value={form.nama_layanan}
                  onChange={(e) => setForm({ ...form, nama_layanan: e.target.value })}
                  placeholder="Contoh: Sumur Bor Submersible"
                  required
                  className="mt-1"
                />
                {errors.nama_layanan && <p className="mt-1 text-sm text-red-600">{errors.nama_layanan[0]}</p>}
              </div>

              <div>
                <label htmlFor="harga_layanan">Harga (Rp)</label>
                <input
                  id="harga_layanan"
                  type="number"
                  min="0"
                  value={form.harga_layanan}
                  onChange={(e) => setForm({ ...form, harga_layanan: e.target.value })}
                  placeholder="Contoh: 8500000"
                  required
                  className="mt-1"
                />
                {errors.harga_layanan && <p className="mt-1 text-sm text-red-600">{errors.harga_layanan[0]}</p>}
              </div>

              <div>
                <label htmlFor="deskripsi">Deskripsi</label>
                <textarea
                  id="deskripsi"
                  rows={3}
                  value={form.deskripsi}
                  onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
                  placeholder="Deskripsi layanan..."
                  required
                  className="mt-1"
                />
                {errors.deskripsi && <p className="mt-1 text-sm text-red-600">{errors.deskripsi[0]}</p>}
              </div>

              <div>
                <label htmlFor="gambar">Gambar Layanan</label>
                <div className="mt-1">
                  {preview && (
                    <div className="mb-2 overflow-hidden rounded-lg">
                      <img src={preview} alt="Preview" className="h-32 w-full object-cover" />
                    </div>
                  )}
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 p-4 text-sm text-slate-500 transition hover:border-brand-400 hover:text-brand-600">
                    <ImageIcon className="h-5 w-5" />
                    {form.gambar ? form.gambar.name : 'Pilih gambar (opsional)'}
                    <input
                      id="gambar"
                      type="file"
                      accept="image/jpg,image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
                {errors.gambar && <p className="mt-1 text-sm text-red-600">{errors.gambar[0]}</p>}
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1 justify-center">
                  Batal
                </button>
                <button type="submit" className="btn-primary flex-1 justify-center" disabled={saving}>
                  {saving ? 'Menyimpan...' : editing ? 'Simpan Perubahan' : 'Tambah Layanan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
