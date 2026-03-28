import { useState } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useListGallery, useListHistory } from "@workspace/api-client-react";
import {
  MapPin, Share2, ChevronRight, ChevronLeft, Clock, TicketIcon,
  Ruler, Calendar, Tag, Home, ExternalLink, ArrowLeft, Navigation
} from "lucide-react";
import { motion } from "framer-motion";

const INFO = [
  { label: "Alamat", value: "Jl. Niaga Selatan, Pasar Pagi, Samarinda Kota, Kalimantan Timur 75112", icon: MapPin },
  { label: "Luas Area", value: "±5 Hektar", icon: Ruler },
  { label: "Tahun Dibangun", value: "1987 – 1994", icon: Calendar },
  { label: "Tiket Masuk", value: "Gratis (Akses Umum)", icon: TicketIcon },
  { label: "Jam Operasional", value: "Senin – Minggu, 08.00 – 21.00 WITA", icon: Clock },
  { label: "Kategori", value: "Pusat Perdagangan & Wisata Budaya", icon: Tag },
];

const MAPS_URL =
  "https://www.google.com/maps/search/Citra+Niaga+Samarinda/@-0.5011,117.1527,15z";

const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.3917041!2d117.15!3d-0.501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2df67f2e5af1f5a9%3A0x4f5d3b8a9d5a0b2!2sCitra%20Niaga%20Samarinda!5e0!3m2!1sid!2sid!4v1680000000000!5m2!1sid!2sid";

export default function Detail() {
  const { data: gallery } = useListGallery();
  const { data: history } = useListHistory();
  const [slide, setSlide] = useState(0);

  const images = gallery?.filter((g) => g.imageUrl).slice(0, 6) || [];
  const total = images.length;

  const prevSlide = () => setSlide((s) => (s - 1 + total) % total);
  const nextSlide = () => setSlide((s) => (s + 1) % total);

  const historyItems = history?.sort((a, b) => parseInt(a.year) - parseInt(b.year)) || [];

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: "Citra Niaga Samarinda", url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Tautan disalin ke clipboard!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative h-[70vh] min-h-[460px] flex items-end overflow-hidden pt-16">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-banner.png`}
          alt="Citra Niaga Samarinda"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,23,42,0.92) 0%, rgba(30,58,138,0.55) 50%, rgba(15,23,42,0.15) 100%)" }} />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white/80 text-xs font-medium mb-4">
              <MapPin className="w-3.5 h-3.5" /> Samarinda, Kalimantan Timur
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-3 leading-tight drop-shadow-lg">
              Citra Niaga Samarinda
            </h1>
            <p className="text-lg md:text-xl text-white/75 mb-8 max-w-xl">
              Ikon perdagangan dan budaya <em>Kota Tepian</em>
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
              >
                <Navigation className="w-4 h-4" /> Buka di Google Maps
              </a>
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-white/15 border border-white/30 backdrop-blur-sm hover:bg-white/25 transition-all"
              >
                <Share2 className="w-4 h-4" /> Bagikan
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BREADCRUMB ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="flex items-center gap-1 hover:text-blue-700 transition-colors font-medium">
              <Home className="w-4 h-4" /> Beranda
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-300" />
            <span className="text-gray-900 font-semibold">Citra Niaga Samarinda</span>
          </nav>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ═══ LEFT COLUMN ═══ */}
          <div className="lg:col-span-2 space-y-8">

            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="w-1 h-6 rounded-full bg-blue-700 inline-block" />
                <h2 className="text-xl font-bold text-gray-900">Tentang Citra Niaga Samarinda</h2>
              </div>
              <p className="text-sm text-blue-600 font-medium mb-5 ml-3">Sejarah &amp; Profil Destinasi</p>

              <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4">
                <p>
                  <strong className="text-gray-800">Citra Niaga</strong> adalah pusat perdagangan dan wisata budaya yang
                  terletak di jantung Kota Samarinda, Kalimantan Timur. Dibangun antara tahun 1987 hingga 1994,
                  kawasan ini dirancang oleh arsitek Ir. Adhi Moersid sebagai upaya meremajakan kawasan perdagangan
                  tradisional kota yang kumuh menjadi ruang publik yang humanis dan estetis.
                </p>
                <p>
                  Keunikan arsitekturnya yang memadukan unsur tradisional Dayak dan Kutai dengan modernitas urban
                  menjadikan Citra Niaga meraih penghargaan bergengsi <strong className="text-blue-700">Aga Khan Award for Architecture</strong> pada
                  tahun 1989 — penghargaan internasional tertinggi di bidang arsitektur dunia Islam.
                </p>
                <p>
                  Hingga kini, Citra Niaga menjadi salah satu ikon kota yang menjadi tempat bertemunya ratusan
                  pedagang lokal, pengrajin, dan masyarakat umum dalam satu ekosistem perdagangan yang harmonis.
                  Pengunjung dapat menikmati berbagai produk UMKM khas Kalimantan, kuliner lokal, dan
                  berbagai kegiatan budaya yang rutin diselenggarakan di kawasan ini.
                </p>
              </div>

              {/* History Timeline */}
              {historyItems.length > 0 && (
                <div className="mt-7 border-t border-gray-100 pt-6">
                  <h3 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wider">Linimasa Sejarah</h3>
                  <div className="space-y-3">
                    {historyItems.slice(0, 4).map((h, idx) => (
                      <div key={h.id} className="flex gap-4 items-start">
                        <div
                          className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-sm"
                          style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
                        >
                          {h.year}
                        </div>
                        <div className="flex-1 pt-1">
                          <p className="font-semibold text-gray-800 text-sm">{h.title}</p>
                          <p className="text-gray-500 text-xs mt-0.5 line-clamp-2">{h.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {historyItems.length > 4 && (
                    <Link href="/profile" className="inline-flex items-center gap-1 mt-4 text-blue-700 text-sm font-medium hover:gap-2 transition-all">
                      Lihat seluruh sejarah <ChevronRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}
            </motion.div>

            {/* Gallery Slider */}
            {images.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <div className="p-6 pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-1 h-6 rounded-full bg-red-600 inline-block" />
                    <h2 className="text-xl font-bold text-gray-900">Galeri Foto</h2>
                  </div>
                  <p className="text-sm text-gray-500 ml-3">{total} foto tersedia</p>
                </div>

                {/* Slider */}
                <div className="relative aspect-video bg-gray-100">
                  <img
                    key={slide}
                    src={images[slide]?.imageUrl}
                    alt={images[slide]?.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay label */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-6 py-4">
                    <span className="text-white font-semibold text-sm">{images[slide]?.title}</span>
                    {images[slide]?.category && (
                      <span className="ml-3 text-xs px-2 py-0.5 rounded-full bg-blue-600/80 text-white">{images[slide].category}</span>
                    )}
                  </div>
                  {/* Arrows */}
                  {total > 1 && (
                    <>
                      <button
                        onClick={prevSlide}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center transition-all"
                      >
                        <ChevronLeft className="w-5 h-5 text-gray-700" />
                      </button>
                      <button
                        onClick={nextSlide}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center transition-all"
                      >
                        <ChevronRight className="w-5 h-5 text-gray-700" />
                      </button>
                    </>
                  )}
                </div>

                {/* Dot indicators + thumbnails */}
                <div className="px-6 py-4">
                  <div className="flex gap-1.5 justify-center mb-4">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setSlide(i)}
                        className={`rounded-full transition-all ${i === slide ? "w-6 h-2 bg-blue-700" : "w-2 h-2 bg-gray-300 hover:bg-gray-400"}`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSlide(i)}
                        className={`flex-shrink-0 w-14 h-14 rounded-xl overflow-hidden border-2 transition-all ${i === slide ? "border-blue-700 shadow-md" : "border-transparent opacity-60 hover:opacity-100"}`}
                      >
                        <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Plan Visit */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl overflow-hidden shadow-sm border border-gray-100"
              style={{ background: "linear-gradient(135deg,#1E3A8A 0%,#3B82F6 100%)" }}
            >
              <div className="p-7">
                <h2 className="text-xl font-bold text-white mb-2">Rencanakan Kunjungan Anda</h2>
                <p className="text-blue-100 text-sm mb-6 leading-relaxed">
                  Siapkan perjalanan yang menyenangkan ke Citra Niaga. Temukan kios UMKM terbaik,
                  nikmati kuliner lokal, dan abadikan momen indah di salah satu ikon Kota Samarinda.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {[
                    { icon: "🗺️", title: "Peta Kawasan", desc: "Lihat denah seluruh blok kios" },
                    { icon: "🍽️", title: "Kuliner Lokal", desc: "Temukan warung makan terbaik" },
                    { icon: "🛍️", title: "Produk UMKM", desc: "Belanja kerajinan khas Kaltim" },
                  ].map((tip) => (
                    <div key={tip.title} className="bg-white/10 border border-white/20 rounded-xl p-4 backdrop-blur-sm">
                      <div className="text-2xl mb-2">{tip.icon}</div>
                      <p className="text-white font-semibold text-sm">{tip.title}</p>
                      <p className="text-blue-200 text-xs mt-0.5">{tip.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-blue-900 bg-white hover:bg-blue-50 shadow transition-all"
                  >
                    <Navigation className="w-4 h-4" /> Rute ke Lokasi
                  </a>
                  <Link href="/kiosks" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white border border-white/40 hover:bg-white/10 transition-all">
                    <Tag className="w-4 h-4" /> Lihat Daftar Kios
                  </Link>
                </div>
              </div>
            </motion.div>

            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-700 text-sm font-medium transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
              </Link>
            </div>
          </div>

          {/* ═══ RIGHT COLUMN ═══ */}
          <div className="space-y-6">

            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <div
                className="px-6 py-4 flex items-center gap-2"
                style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
              >
                <MapPin className="w-5 h-5 text-white" />
                <h3 className="text-white font-bold text-base">Informasi Umum</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {INFO.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex gap-3 px-5 py-4">
                    <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: "rgba(30,58,138,0.08)" }}>
                      <Icon className="w-4 h-4 text-blue-800" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{label}</p>
                      <p className="text-gray-800 text-sm font-semibold mt-0.5">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Map Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-900 text-sm">Lokasi di Peta</h3>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 text-xs font-medium flex items-center gap-1 hover:underline"
                >
                  Perbesar <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="relative">
                <iframe
                  title="Peta Citra Niaga Samarinda"
                  src={MAPS_EMBED}
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full"
                />
              </div>
              <div className="px-5 py-4">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-lg hover:-translate-y-0.5"
                  style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
                >
                  <Navigation className="w-4 h-4" /> Buka di Google Maps
                </a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
            >
              <h3 className="font-bold text-gray-900 text-sm mb-4">Jelajahi Lebih Lanjut</h3>
              <div className="space-y-2">
                {[
                  { label: "Galeri Foto", href: "/gallery", emoji: "🖼️" },
                  { label: "Daftar Kios & UMKM", href: "/kiosks", emoji: "🛍️" },
                  { label: "Review Pengunjung", href: "/reviews", emoji: "⭐" },
                  { label: "Profil & Sejarah", href: "/profile", emoji: "📖" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 border border-transparent hover:border-blue-100 transition-all group"
                  >
                    <span className="text-lg">{link.emoji}</span>
                    <span className="text-gray-700 font-medium text-sm group-hover:text-blue-700 transition-colors">{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600 ml-auto transition-colors" />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Red CTA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-red-600 rounded-2xl p-5 text-white"
            >
              <h3 className="font-bold text-lg mb-1">Ingin Mengadakan Acara?</h3>
              <p className="text-red-100 text-sm mb-4">Urus izin event dan pameran di Citra Niaga dengan mudah.</p>
              <Link
                href="/events"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-semibold text-sm bg-white text-red-700 hover:bg-red-50 transition-colors"
              >
                Ajukan Izin Event
              </Link>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
