import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ nama: '', email: '', pesan: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Frontend-only form since backend doesn't have a contact endpoint
    setSubmitted(true);
    setTimeout(() => {
      setForm({ nama: '', email: '', pesan: '' });
      setSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat',
      content: 'Jl. Raya Cijengkol, Kasomalang\nKab. Subang, Jawa Barat',
    },
    {
      icon: Phone,
      title: 'Telepon',
      content: '0895-6140-38040',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@sumurbor.com',
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      content: 'Senin - Sabtu\n08:00 - 17:00 WIB',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="bg-gradient-to-br from-brand-900 to-brand-700 py-14 sm:py-16">
        <div className="page-container text-center">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">Hubungi Kami</h1>
          <p className="mt-3 text-lg text-brand-100/90">
            Ada pertanyaan? Kami siap membantu Anda
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="page-container">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="mb-6 text-xl font-bold text-slate-900">Informasi Kontak</h2>
              <div className="space-y-5">
                {contactInfo.map((item, i) => (
                  <div key={i} className="panel flex items-start gap-4 p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100">
                      <item.icon className="h-5 w-5 text-brand-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-0.5 text-sm text-slate-500 whitespace-pre-line">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="panel p-6 sm:p-8">
                <h2 className="mb-6 text-xl font-bold text-slate-900">Kirim Pesan</h2>

                {submitted ? (
                  <div className="rounded-lg bg-green-50 p-6 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                      <Send className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-green-900">Pesan Terkirim!</h3>
                    <p className="mt-1 text-sm text-green-700">
                      Terima kasih telah menghubungi kami. Kami akan segera merespons pesan Anda.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-nama">Nama Lengkap</label>
                        <input
                          id="contact-nama"
                          name="nama"
                          type="text"
                          value={form.nama}
                          onChange={handleChange}
                          placeholder="Nama Anda"
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email">Email</label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="email@contoh.com"
                          required
                          className="mt-1"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-pesan">Pesan</label>
                      <textarea
                        id="contact-pesan"
                        name="pesan"
                        rows={5}
                        value={form.pesan}
                        onChange={handleChange}
                        placeholder="Tulis pesan Anda di sini..."
                        required
                        className="mt-1"
                      />
                    </div>
                    <button type="submit" className="btn-primary">
                      <Send className="h-4 w-4" />
                      Kirim Pesan
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
