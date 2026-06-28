import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import { Droplets, ArrowRight } from 'lucide-react';

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

export default function LayananPage() {
  const [layanan, setLayanan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    api.get(`/layanan?page=${page}`)
      .then((res) => {
        setLayanan(res.data.data || []);
        setLastPage(res.data.last_page || 1);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-brand-900 to-brand-700 py-14 sm:py-16">
        <div className="page-container text-center">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">Layanan Kami</h1>
          <p className="mt-3 text-lg text-brand-100/90">
            Pilih layanan yang sesuai dengan kebutuhan Anda
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16">
        <div className="page-container">
          {layanan.length === 0 ? (
            <div className="panel py-16 text-center">
              <Droplets className="mx-auto mb-4 h-12 w-12 text-slate-300" />
              <h3 className="text-lg font-semibold text-slate-900">Belum Ada Layanan</h3>
              <p className="mt-1 text-sm text-slate-500">Layanan akan segera tersedia.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {layanan.map((item) => (
                  <div
                    key={item.id}
                    className="panel group flex flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="aspect-video overflow-hidden bg-slate-100">
                      {item.gambar_url ? (
                        <img
                          src={item.gambar_url}
                          alt={item.nama_layanan}
                          className="h-full w-full object-cover transition group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-brand-100">
                          <Droplets className="h-12 w-12 text-brand-300" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="mb-2 text-lg font-semibold text-slate-900">{item.nama_layanan}</h3>
                      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-500 line-clamp-3">
                        {item.deskripsi}
                      </p>
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-xs text-slate-400">Mulai dari</p>
                          <p className="text-xl font-bold text-brand-700">{formatRupiah(item.harga_layanan)}</p>
                        </div>
                        <Link
                          to={`/layanan/${item.id}`}
                          className="btn-primary py-2 text-xs"
                        >
                          Detail
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {lastPage > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button
                    className="btn-secondary text-sm"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                  >
                    Sebelumnya
                  </button>
                  <span className="px-4 text-sm text-slate-600">
                    Halaman {page} dari {lastPage}
                  </span>
                  <button
                    className="btn-secondary text-sm"
                    onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
                    disabled={page === lastPage}
                  >
                    Berikutnya
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
