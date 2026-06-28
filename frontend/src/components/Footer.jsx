import React from 'react';
import { Link } from 'react-router-dom';
import { Drill, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="page-container py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="mb-4 flex items-center gap-2 font-bold text-white">
              <Drill className="h-6 w-6 text-brand-400" />
              <span className="text-lg">Sumur Bor</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Jasa profesional pembuatan sumur bor submersible dan renovasi rumah
              dengan tenaga ahli berpengalaman.
            </p>
          </div>

          {/* Navigasi */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Navigasi</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="transition hover:text-brand-400">Home</Link></li>
              <li><Link to="/layanan" className="transition hover:text-brand-400">Layanan</Link></li>
              <li><Link to="/about" className="transition hover:text-brand-400">Tentang Kami</Link></li>
              <li><Link to="/contact" className="transition hover:text-brand-400">Kontak</Link></li>
            </ul>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Layanan</h4>
            <ul className="space-y-2 text-sm">
              <li className="transition hover:text-brand-400">Sumur Bor Submersible</li>
              <li className="transition hover:text-brand-400">Renovasi Rumah</li>
              <li className="transition hover:text-brand-400">Instalasi Pompa</li>
              <li className="transition hover:text-brand-400">Konsultasi Gratis</li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Hubungi Kami</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>Jl. Raya Cijengkol, Kasomalang, Subang, Jawa Barat</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                <span>0895-6140-38040</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <span>info@sumurbor.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Sumur Bor. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
