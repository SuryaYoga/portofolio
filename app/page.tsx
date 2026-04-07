"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const [teksAnimasi, setTeksAnimasi] = useState("");

  useEffect(() => {
    const kata = [
      "Pengembang Web",
      "Pengembang Perangkat Lunak",
      "Desainer Web",
      "Youtuber",
    ];
    let i = 0, j = 0, hapus = false;

    function ketik() {
      const teks = kata[i];
      if (!hapus) {
        j++;
        setTeksAnimasi(teks.slice(0, j));
        if (j === teks.length) {
          hapus = true;
          setTimeout(ketik, 1800);
          return;
        }
      } else {
        j--;
        setTeksAnimasi(teks.slice(0, j));
        if (j === 0) {
          hapus = false;
          i = (i + 1) % kata.length;
        }
      }
      setTimeout(ketik, hapus ? 60 : 110);
    }
    ketik();
  }, []);

  return (
    <main className="bg-white text-black overflow-x-hidden">

      {/* NAVIGASI */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b-2 border-blue-200 shadow-md shadow-blue-100">
        <div className="flex justify-between items-center px-[9%] py-4">
          <div className="text-4xl font-extrabold text-blue-300 tracking-widest cursor-pointer hover:scale-110 transition-transform">
            YOGA
          </div>

          {/* Link Desktop */}
          <div className="hidden md:flex gap-2">
            {[
              { label: "Beranda", href: "#beranda" },
              { label: "Tentang", href: "#tentang" },
              { label: "Keahlian", href: "#keahlian" },
              { label: "Layanan", href: "#layanan" },
              { label: "Kontak", href: "#kontak" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-base font-medium text-gray-600 ml-8 border-b-2 border-transparent hover:text-blue-300 hover:border-blue-300 transition-all pb-1"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Hamburger */}
          <button
            className="flex md:hidden flex-col gap-1.5 cursor-pointer p-1"
            onClick={() => setMenuTerbuka(!menuTerbuka)}
          >
            <span className={`block w-6 h-0.5 bg-blue-300 rounded transition-all duration-300 ${menuTerbuka ? "translate-y-2 rotate-45" : ""}`}></span>
            <span className={`block w-6 h-0.5 bg-blue-300 rounded transition-all duration-300 ${menuTerbuka ? "opacity-0" : ""}`}></span>
            <span className={`block w-6 h-0.5 bg-blue-300 rounded transition-all duration-300 ${menuTerbuka ? "-translate-y-2 -rotate-45" : ""}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuTerbuka && (
          <div className="flex md:hidden flex-col px-[9%] pb-6 pt-2 border-t border-blue-100 bg-white">
            {[
              { label: "Beranda", href: "#beranda" },
              { label: "Tentang", href: "#tentang" },
              { label: "Keahlian", href: "#keahlian" },
              { label: "Layanan", href: "#layanan" },
              { label: "Kontak", href: "#kontak" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="block text-base font-medium text-gray-600 py-3 border-b border-blue-100 hover:text-blue-300 transition-colors"
                onClick={() => setMenuTerbuka(false)}
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* BERANDA */}
      <section id="beranda" className="min-h-screen flex items-center px-[9%] pt-20 bg-gradient-to-br from-white to-blue-50">
        <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-16 w-full">
          <div className="flex-none">
            <img
              src="/say.png"
              alt="Foto Yoga"
              className="w-64 md:w-[32vw] rounded-full shadow-[0_0_30px_rgba(173,216,230,0.7)] hover:shadow-[0_0_50px_rgba(173,216,230,0.9)] hover:scale-105 transition-all duration-300 cursor-pointer"
            />
          </div>
          <div className="flex-none w-full md:w-[480px] text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
              Hei, Saya <span className="text-blue-300">Yoga</span>
            </h1>
            <div className="text-2xl md:text-3xl font-semibold mb-6 min-h-[5rem] md:min-h-[9rem] leading-snug">
              Saya seorang{" "}
              <span className="text-blue-300 border-r-2 border-blue-300 pr-1 animate-pulse">
                {teksAnimasi}
              </span>
            </div>
            <p className="text-base text-gray-500 leading-relaxed mb-4">
              Saya adalah pengembang web yang fokus membuat pengalaman digital jadi lebih menarik, simpel, dan berfungsi dengan baik.
            </p>
            <div className="flex justify-center md:justify-start gap-4 my-8">
              {[
                { href: "https://github.com/SuryaYoga", icon: "fa-github" },
                { href: "https://www.instagram.com/surya.adi.prayoga/", icon: "fa-instagram" },
                { href: "https://www.tiktok.com/@suryaadiprayoga", icon: "fa-tiktok" },
                { href: "https://www.youtube.com/@S.A.Y", icon: "fa-youtube" },
              ].map(({ href, icon }) => (
                <a
                  key={icon}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-gray-300 text-gray-500 text-xl hover:bg-blue-300 hover:border-blue-300 hover:text-white hover:scale-125 hover:-translate-y-1 transition-all duration-300"
                >
                  <i className={`fa-brands ${icon}`}></i>
                </a>
              ))}
            </div>
            <a
              href="https://wa.me/+6285738454808"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 border-2 border-blue-300 text-blue-300 font-semibold rounded-full tracking-widest hover:bg-blue-300 hover:text-white hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Hubungi Saya
            </a>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section id="tentang" className="min-h-screen px-[9%] py-24 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-4xl md:text-5xl font-bold border-b-4 border-blue-300 pb-2">Tentang Saya</span>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-none">
              <img src="/say.png" alt="Foto Yoga" className="w-64 md:w-[30vw] rounded-xl shadow-lg shadow-blue-200" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="text-2xl md:text-3xl font-semibold text-blue-300 mb-4">Desain Adalah Passion Saya</div>
              <p className="text-base text-gray-500 leading-loose mb-8">
                Saya adalah seorang pengembang web dengan pengalaman lebih dari 10 tahun dalam membangun antarmuka yang indah dan responsif. Saya selalu berusaha menghadirkan solusi terbaik untuk setiap proyek.
              </p>
              <a
                href="/say-cv.pdf"
                download
                className="inline-block px-8 py-3 border-2 border-blue-300 text-blue-300 font-semibold rounded-full tracking-widest hover:bg-blue-300 hover:text-white hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Unduh CV
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* KEAHLIAN */}
      <section id="keahlian" className="min-h-screen px-[9%] py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-4xl md:text-5xl font-bold border-b-4 border-blue-300 pb-2">Keahlian Saya</span>
          </div>
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="flex-1">
              <div className="text-2xl md:text-3xl font-semibold text-blue-300 mb-4">Keahlian Mencerminkan Pengetahuan</div>
              <p className="text-base text-gray-500 leading-loose mb-8">
                Saya terus belajar dan mengembangkan diri di bidang teknologi web untuk memberikan hasil terbaik.
              </p>
              <div className="inline-flex items-center gap-4 px-8 py-5 border-2 border-blue-300 rounded-xl bg-blue-50 shadow shadow-blue-100">
                <div className="text-6xl font-extrabold text-blue-300">10</div>
                <div className="text-sm text-gray-500 leading-relaxed">Tahun<br />Pengalaman</div>
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-5">
              {[
                { nama: "C++", persen: 90 },
                { nama: "JavaScript", persen: 80 },
                { nama: "HTML", persen: 70 },
                { nama: "CSS", persen: 60 },
              ].map(({ nama, persen }) => (
                <div key={nama} className="bg-blue-50 border-2 border-blue-200 rounded-xl p-5 hover:border-blue-300 hover:translate-x-1 transition-all duration-300">
                  <div className="font-semibold text-black mb-1">{nama}</div>
                  <div className="text-blue-300 font-bold text-sm mb-2">{persen}%</div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-300 rounded-full" style={{ width: `${persen}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="layanan" className="min-h-screen px-[9%] py-24 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-4xl md:text-5xl font-bold border-b-4 border-blue-300 pb-2">Layanan Saya</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "fa-desktop", judul: "Pengembangan Web", desc: "Membangun website modern yang responsif dan cepat sesuai kebutuhan klien." },
              { icon: "fa-paint-brush", judul: "Desain Grafis", desc: "Membuat desain visual yang menarik dan profesional untuk berbagai kebutuhan." },
              { icon: "fa-mobile-alt", judul: "Desain UI/UX", desc: "Merancang antarmuka pengguna yang intuitif dan menyenangkan untuk digunakan." },
              { icon: "fa-code", judul: "Pemrograman", desc: "Mengembangkan aplikasi dengan kode yang bersih, efisien, dan mudah dipelihara." },
            ].map(({ icon, judul, desc }) => (
              <div key={judul} className="bg-white border-2 border-blue-200 rounded-2xl p-10 text-center hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100 transition-all duration-300">
                <div className="text-5xl text-blue-300 mb-5"><i className={`fas ${icon}`}></i></div>
                <div className="text-lg font-semibold mb-3">{judul}</div>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" className="min-h-[60vh] px-[9%] py-24 bg-gradient-to-br from-white to-blue-50 flex flex-col items-center justify-center text-center">
        <div className="text-center mb-12">
          <span className="text-4xl md:text-5xl font-bold border-b-4 border-blue-300 pb-2">Hubungi Saya</span>
        </div>
        <div className="max-w-lg">
          <div className="text-2xl md:text-3xl font-bold mb-4">Ada Proyek yang Ingin Dibahas?</div>
          <p className="text-base text-gray-500 leading-loose mb-10">
            Jangan ragu untuk menghubungi saya. Saya siap membantu mewujudkan ide-ide kreatif Anda.
          </p>
          <a
            href="https://wa.me/+6285738454808"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-blue-300 text-blue-300 font-semibold rounded-full tracking-widest hover:bg-blue-300 hover:text-white hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <i className="fa-brands fa-whatsapp"></i> Mari Mengobrol
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-blue-50 border-t-2 border-blue-200 py-6 text-center">
        <span className="text-sm text-gray-500">
          Dibuat oleh{" "}
          <a href="#" className="text-blue-300 font-semibold hover:opacity-70 transition-opacity">MeSayz</a>
          {" "}&copy; 2026 Semua Hak Dilindungi
        </span>
      </footer>

    </main>
  );
}