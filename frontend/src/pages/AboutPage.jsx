import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Users, Award, CheckCircle } from 'lucide-react';

const values = [
  { icon: Award, title: 'Profesional', desc: 'Setiap pekerjaan dikerjakan oleh tenaga ahli tersertifikasi dan berpengalaman.' },
  { icon: Target, title: 'Tepat Sasaran', desc: 'Kami menganalisis kebutuhan dan kondisi tanah untuk hasil pengeboran yang optimal.' },
  { icon: Users, title: 'Pelayanan Prima', desc: 'Mengutamakan kepuasan pelanggan dengan komunikasi yang transparan dan responsif.' },
  { icon: CheckCircle, title: 'Bergaransi', desc: 'Garansi pekerjaan dan peralatan untuk ketenangan pikiran Anda.' },
];

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="bg-gradient-to-br from-brand-900 to-brand-700 py-14 sm:py-16">
        <div className="page-container text-center">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">Tentang Kami</h1>
          <p className="mt-3 text-lg text-brand-100/90">
            Mengenal lebih dekat layanan dan komitmen kami
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-12 sm:py-16">
        <div className="page-container">
          <div className="mx-auto max-w-3xl">
            <div className="panel p-8 sm:p-10">
              <h2 className="mb-4 text-2xl font-bold text-slate-900">Sumur Bor</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-slate-900">Sumur Bor</strong> adalah penyedia jasa profesional yang
                  bergerak di bidang pembuatan sumur bor submersible dan renovasi rumah. Kami
                  telah melayani berbagai kebutuhan pelanggan di wilayah Subang dan sekitarnya
                  dengan dedikasi tinggi dan hasil pekerjaan yang berkualitas.
                </p>
                <p>
                  Didirikan dengan visi untuk menyediakan akses air bersih yang terjangkau bagi
                  masyarakat, kami terus berkembang dan memperluas layanan ke bidang renovasi
                  rumah. Dengan tim yang terdiri dari tenaga ahli berpengalaman dan dukungan
                  peralatan modern, kami berkomitmen memberikan hasil terbaik untuk setiap proyek.
                </p>
                <p>
                  Kami percaya bahwa setiap rumah layak mendapatkan sumber air bersih yang
                  handal dan tampilan yang indah. Itulah mengapa kami hadir untuk membantu
                  mewujudkan kebutuhan tersebut dengan layanan yang mudah, cepat, dan terpercaya.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="bg-white py-12 sm:py-16">
        <div className="page-container">
          <div className="mx-auto max-w-3xl">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="panel p-6 sm:p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100">
                  <Eye className="h-6 w-6 text-brand-700" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">Visi</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Menjadi perusahaan penyedia jasa pembuatan sumur bor dan renovasi rumah
                  terpercaya dan terdepan di Jawa Barat, dengan mengutamakan kualitas,
                  inovasi, dan kepuasan pelanggan.
                </p>
              </div>
              <div className="panel p-6 sm:p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100">
                  <Target className="h-6 w-6 text-brand-700" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">Misi</h3>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    Menyediakan layanan sumur bor berkualitas tinggi
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    Menggunakan teknologi dan peralatan terbaru
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    Memberikan harga yang transparan dan kompetitif
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    Membangun hubungan jangka panjang dengan pelanggan
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-16">
        <div className="page-container">
          <div className="mb-10 text-center">
            <h2 className="section-title">Nilai-Nilai Kami</h2>
            <p className="section-subtitle">Prinsip yang menjadi landasan dalam setiap pekerjaan</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val, i) => (
              <div key={i} className="panel group p-6 text-center transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-100 transition group-hover:bg-brand-700 group-hover:text-white text-brand-700">
                  <val.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 font-semibold text-slate-900">{val.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-brand-800 to-brand-700 py-14">
        <div className="page-container text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">Tertarik Menggunakan Layanan Kami?</h2>
          <p className="mx-auto mb-6 max-w-lg text-brand-100/90">
            Jangan ragu untuk menghubungi kami. Konsultasi awal gratis!
          </p>
          <Link to="/contact" className="btn-primary bg-white !text-brand-900 hover:bg-brand-50 px-8 py-3 text-base">
            Hubungi Kami
          </Link>
        </div>
      </section>
    </div>
  );
}
