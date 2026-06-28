import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { Droplets, Shield, Wrench, Clock, ArrowRight, Star } from 'lucide-react';

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

const features = [
  {
    icon: Wrench,
    title: 'Tenaga Ahli',
    desc: 'Tim profesional berpengalaman lebih dari 10 tahun di bidang pengeboran sumur dan renovasi.',
  },
  {
    icon: Shield,
    title: 'Garansi Pekerjaan',
    desc: 'Setiap proyek dilengkapi garansi untuk menjamin kualitas dan kepuasan pelanggan.',
  },
  {
    icon: Droplets,
    title: 'Peralatan Modern',
    desc: 'Menggunakan mesin bor dan peralatan terbaru untuk hasil yang optimal dan efisien.',
  },
  {
    icon: Clock,
    title: 'Tepat Waktu',
    desc: 'Komitmen penyelesaian proyek sesuai jadwal yang telah disepakati bersama.',
  },
];

export default function HomePage() {
  const [layanan, setLayanan] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/layanan')
      .then((res) => setLayanan(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 py-20 sm:py-28 lg:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-brand-400/30 blur-3xl" />
        </div>
        <div className="page-container relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-brand-200 backdrop-blur">
              <Star className="h-4 w-4" /> Jasa Terpercaya Sejak 2015
            </span>
            <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Jasa Pembuatan{' '}
              <span className="text-brand-300">Sumur Bor</span> &amp; Renovasi Rumah
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-brand-100/90 sm:text-xl">
              Melayani pembuatan sumur bor submersible dan renovasi rumah dengan
              tenaga ahli berpengalaman, peralatan modern, dan harga yang terjangkau.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/layanan" className="btn-primary bg-white !text-brand-900 hover:bg-brand-50 px-8 py-3 text-base">
                Lihat Layanan Kami
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/contact" className="btn-secondary border-white/30 !text-white hover:bg-white/10 px-8 py-3 text-base">
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20">
        <div className="page-container">
          <div className="mb-12 text-center">
            <h2 className="section-title">Mengapa Memilih Kami?</h2>
            <p className="section-subtitle">Keunggulan layanan kami yang menjadikan pilihan terbaik</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feat, i) => (
              <div
                key={i}
                className="panel group p-6 text-center transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                  <feat.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 font-semibold text-slate-900">{feat.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      {layanan.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="page-container">
            <div className="mb-12 text-center">
              <h2 className="section-title">Layanan Kami</h2>
              <p className="section-subtitle">Solusi lengkap untuk kebutuhan sumur bor dan renovasi rumah Anda</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {layanan.slice(0, 6).map((item) => (
                <Link
                  key={item.id}
                  to={`/layanan/${item.id}`}
                  className="panel group overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg"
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
                  <div className="p-5">
                    <h3 className="mb-1 font-semibold text-slate-900 group-hover:text-brand-700">
                      {item.nama_layanan}
                    </h3>
                    <p className="mb-3 line-clamp-2 text-sm text-slate-500">{item.deskripsi}</p>
                    <p className="text-lg font-bold text-brand-700">{formatRupiah(item.harga_layanan)}</p>
                  </div>
                </Link>
              ))}
            </div>
            {layanan.length > 6 && (
              <div className="mt-8 text-center">
                <Link to="/layanan" className="btn-secondary">
                  Lihat Semua Layanan
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-brand-800 to-brand-700 py-16 sm:py-20">
        <div className="page-container text-center">
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
            Siap Memulai Proyek Anda?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-brand-100/90">
            Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran terbaik
            untuk kebutuhan sumur bor dan renovasi rumah Anda.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/register" className="btn-primary bg-white !text-brand-900 hover:bg-brand-50 px-8 py-3 text-base">
              Daftar Sekarang
            </Link>
            <Link to="/contact" className="btn-secondary border-white/30 !text-white hover:bg-white/10 px-8 py-3 text-base">
              Konsultasi Gratis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
