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
    <main
      className="overflow-x-hidden"
      style={{ fontFamily: "'Poppins', sans-serif", backgroundColor: "white", color: "black" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700&display=swap');
        html { font-size: 62.5%; }

        .typewriter-cursor {
          color: lightblue;
          border-right: 3px solid lightblue;
          padding-right: 4px;
          animation: kursor 0.6s infinite;
        }
        @keyframes kursor {
          0%, 100% { border-color: lightblue; }
          50% { border-color: transparent; }
        }

        .bar-fill {
          height: 100%;
          background: linear-gradient(90deg, lightblue, #87ceeb);
          border-radius: 4px;
          animation: isiBar 1.2s ease both;
        }
        @keyframes isiBar {
          from { width: 0 !important; }
        }

        .logo-text {
          font-size: 3rem;
          color: lightblue;
          font-weight: 800;
          cursor: pointer;
          transition: transform 0.3s;
          display: inline-block;
          letter-spacing: 0.1em;
        }
        .logo-text:hover { transform: scale(1.1); }

        .nav-link {
          font-size: 1.6rem;
          color: #333;
          margin-left: 3.5rem;
          font-weight: 500;
          transition: 0.3s ease;
          border-bottom: 3px solid transparent;
          padding-bottom: 4px;
          text-decoration: none;
        }
        .nav-link:hover {
          color: lightblue;
          border-bottom: 3px solid lightblue;
        }

        .hamburger-line {
          display: block;
          width: 25px;
          height: 3px;
          background-color: lightblue;
          border-radius: 3px;
          transition: 0.3s ease;
        }

        .gambar-profil {
          border-radius: 50%;
          box-shadow: 0 0 30px rgba(173,216,230,0.7), 0 0 60px rgba(173,216,230,0.3);
          cursor: pointer;
          transition: 0.3s ease;
          width: 32vw;
        }
        .gambar-profil:hover {
          box-shadow: 0 0 50px rgba(173,216,230,0.9), 0 0 80px rgba(173,216,230,0.5);
          transform: scale(1.02);
        }

        .h1-hero {
          font-size: 6rem;
          font-weight: 700;
          line-height: 1.3;
          margin-bottom: 0;
        }
        .h1-hero span { color: lightblue; }

        .teks-animasi-wrap {
          font-size: 3.2rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          min-height: 9rem;
          line-height: 1.4;
        }

        .konten-p {
          font-size: 1.6rem;
          color: #555;
          max-width: 480px;
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .sosial-link {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          width: 4rem;
          height: 4rem;
          background-color: transparent;
          border: 0.2rem solid #bbb;
          font-size: 1.8rem;
          border-radius: 50%;
          margin: 2.5rem 1.5rem 2.5rem 0;
          color: #555;
          transition: 0.3s ease;
          text-decoration: none;
        }
        .sosial-link:hover {
          color: white;
          background-color: lightblue;
          border-color: lightblue;
          transform: scale(1.3) translateY(-5px);
          box-shadow: 0 0 20px rgba(173,216,230,0.8);
        }

        .tombol {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 2.8rem;
          background-color: white;
          border-radius: 4rem;
          font-size: 1.6rem;
          color: lightblue;
          letter-spacing: 0.2rem;
          font-weight: 600;
          border: 2px solid lightblue;
          transition: 0.3s ease;
          cursor: pointer;
          text-decoration: none;
        }
        .tombol:hover {
          background-color: lightblue;
          color: white;
          box-shadow: 0 0 25px rgba(173,216,230,0.7);
          transform: scale(1.03);
        }

        .judul-section {
          text-align: center;
          margin-bottom: 5rem;
        }
        .judul-section span {
          font-size: 4rem;
          font-weight: 700;
          color: black;
          border-bottom: 3px solid lightblue;
          padding-bottom: 8px;
        }

        .topik {
          font-size: 2.4rem;
          font-weight: 600;
          color: lightblue;
          margin-bottom: 1.5rem;
        }

        .tentang-p {
          font-size: 1.6rem;
          color: #444;
          line-height: 1.9;
          margin-bottom: 3rem;
        }

        .kotak-keahlian-item {
          background: linear-gradient(135deg, #f0f9ff, #ffffff);
          border: 2px solid rgba(173,216,230,0.6);
          border-radius: 0.8rem;
          padding: 2rem 2.5rem;
          transition: 0.3s ease;
          margin-bottom: 2rem;
        }
        .kotak-keahlian-item:last-child { margin-bottom: 0; }
        .kotak-keahlian-item:hover {
          border-color: lightblue;
          box-shadow: 0 4px 20px rgba(173,216,230,0.4);
          transform: translateX(4px);
        }
        .skill-nama {
          font-size: 1.5rem;
          font-weight: 600;
          color: black;
          margin-bottom: 0.5rem;
        }
        .skill-persen {
          font-size: 1.4rem;
          color: lightblue;
          font-weight: 700;
          margin-bottom: 0.8rem;
        }

        .pengalaman-box {
          display: inline-flex;
          align-items: center;
          gap: 1.5rem;
          padding: 2rem 3rem;
          border: 2px solid lightblue;
          border-radius: 0.8rem;
          background: linear-gradient(135deg, #f0f9ff, #e0f4ff);
          box-shadow: 0 4px 16px rgba(173,216,230,0.3);
        }
        .angka { font-size: 5rem; font-weight: 800; color: lightblue; line-height: 1; }
        .keterangan { font-size: 1.4rem; color: #555; line-height: 1.6; }

        .layanan-card {
          padding: 4rem 3rem;
          background: white;
          border: 2px solid rgba(173,216,230,0.5);
          border-radius: 1rem;
          transition: 0.4s ease;
          text-align: center;
          box-shadow: 0 2px 12px rgba(173,216,230,0.15);
        }
        .layanan-card:hover {
          transform: translateY(-8px);
          border-color: lightblue;
          box-shadow: 0 12px 32px rgba(173,216,230,0.4);
        }
        .layanan-ikon { font-size: 3.5rem; color: lightblue; margin-bottom: 1.5rem; }
        .layanan-topik {
          font-size: 1.8rem;
          font-weight: 600;
          color: black;
          margin-bottom: 1rem;
        }
        .layanan-p { font-size: 1.4rem; color: #555; line-height: 1.8; }

        .kontak-topik { font-size: 2.6rem; font-weight: 700; color: black; margin-bottom: 1.5rem; }
        .kontak-p { font-size: 1.6rem; color: #444; line-height: 1.8; margin-bottom: 3rem; }

        footer .teks-footer span { font-size: 1.4rem; color: #555; }
        footer .teks-footer a {
          color: lightblue; font-weight: 600; transition: 0.3s; text-decoration: none;
        }
        footer .teks-footer a:hover { opacity: 0.7; }

        .mobile-nav-link {
          display: block;
          font-size: 1.8rem;
          font-weight: 500;
          color: #333;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(173,216,230,0.3);
          text-decoration: none;
          transition: 0.3s;
        }
        .mobile-nav-link:last-child { border-bottom: none; }
        .mobile-nav-link:hover { color: lightblue; padding-left: 1rem; }

        .gambar-tentang {
          width: 30vw;
          border-radius: 1rem;
          box-shadow: 0 0 25px rgba(173,216,230,0.5);
        }

        /* Container utama beranda - foto kiri, teks kanan di desktop */
        .beranda-container {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          gap: 8rem;
          width: 100%;
        }

        /* Mobile: foto di atas, teks di bawah */
        @media (max-width: 995px) {
          .beranda-container {
            flex-direction: column;
            padding-top: 4rem;
            text-align: center;
          }
          .beranda-container .beranda-teks {
            text-align: center;
          }
          .beranda-container .beranda-teks .konten-p {
            margin: 0 auto 1rem;
          }
          .beranda-container .beranda-teks .sosial-wrap {
            justify-content: center;
          }
          .gambar-profil { width: 60vw; }
          .gambar-tentang { width: 60vw; margin: 0 auto; display: block; }
          .h1-hero { font-size: 4.5rem; }
          .teks-animasi-wrap { font-size: 2.4rem; min-height: 10rem; }
          .detail-tentang { flex-direction: column !important; gap: 4rem !important; text-align: center; }
          .detail-keahlian { flex-direction: column !important; gap: 4rem !important; }
          #beranda { padding-top: 12rem !important; }
        }

        @media (max-width: 540px) {
          .h1-hero { font-size: 3.5rem; }
          .teks-animasi-wrap { font-size: 2rem; min-height: 11rem; }
          #beranda { padding-left: 5% !important; padding-right: 5% !important; padding-top: 14rem !important; }
          #tentang, #keahlian, #layanan, #kontak { padding-left: 5% !important; padding-right: 5% !important; }
        }
      `}</style>

      {/* NAVIGASI */}
      <nav style={{
        position: "fixed", top: 0, left: 0, width: "100%", zIndex: 1000,
        background: "rgba(255,255,255,0.92)", backdropFilter: "blur(10px)",
        boxShadow: "0 2px 20px rgba(173,216,230,0.4)", borderBottom: "2px solid lightblue"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.8rem 9%" }}>
          <div className="logo-text">YOGA</div>

          {/* Desktop Links */}
          <div className="hidden md:flex">
            {[
              { label: "Beranda", href: "#beranda" },
              { label: "Tentang", href: "#tentang" },
              { label: "Keahlian", href: "#keahlian" },
              { label: "Layanan", href: "#layanan" },
              { label: "Kontak", href: "#kontak" },
            ].map(({ label, href }) => (
              <a key={label} href={href} className="nav-link">{label}</a>
            ))}
          </div>

          {/* Hamburger */}
          <button
            className="flex md:hidden flex-col cursor-pointer p-1"
            style={{ gap: 5, background: "none", border: "none" }}
            onClick={() => setMenuTerbuka(!menuTerbuka)}
          >
            <span className="hamburger-line" style={menuTerbuka ? { transform: "translateY(8px) rotate(45deg)" } : {}}></span>
            <span className="hamburger-line" style={menuTerbuka ? { opacity: 0 } : {}}></span>
            <span className="hamburger-line" style={menuTerbuka ? { transform: "translateY(-8px) rotate(-45deg)" } : {}}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuTerbuka && (
          <div style={{
            display: "flex", flexDirection: "column",
            padding: "2rem 9% 2rem",
            borderLeft: "3px solid lightblue",
            borderBottom: "3px solid lightblue",
            borderBottomLeftRadius: "2rem",
            background: "white",
            boxShadow: "-4px 4px 20px rgba(173,216,230,0.4)",
            position: "absolute", right: 0, width: "55%"
          }}>
            {[
              { label: "Beranda", href: "#beranda" },
              { label: "Tentang", href: "#tentang" },
              { label: "Keahlian", href: "#keahlian" },
              { label: "Layanan", href: "#layanan" },
              { label: "Kontak", href: "#kontak" },
            ].map(({ label, href }) => (
              <a
                key={label} href={href} className="mobile-nav-link"
                onClick={() => setMenuTerbuka(false)}
              >{label}</a>
            ))}
          </div>
        )}
      </nav>

      {/* BERANDA */}
      <section id="beranda" style={{
        minHeight: "100vh",
        padding: "10rem 9% 5rem",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #ffffff 60%, #e8f8ff 100%)"
      }}>
        <div className="beranda-container">
          {/* FOTO — tampil pertama (atas) di mobile, kiri di desktop */}
          <div className="beranda-foto">
            <img src="/say.png" alt="Foto Yoga" className="gambar-profil" />
          </div>
          {/* TEKS — tampil kedua (bawah) di mobile, kanan di desktop */}
          <div className="beranda-teks" style={{ flex: "0 0 480px", maxWidth: "100%" }}>
            <h1 className="h1-hero">Hei, Saya <span>Yoga</span></h1>
            <div className="teks-animasi-wrap">
              Saya seorang{" "}
              <span className="typewriter-cursor">{teksAnimasi}</span>
            </div>
            <p className="konten-p">
              Saya adalah pengembang web yang fokus membuat pengalaman digital jadi lebih menarik, simpel, dan berfungsi dengan baik.
            </p>
            <div className="sosial-wrap" style={{ display: "flex", flexWrap: "wrap" }}>
              {[
                { href: "https://github.com/SuryaYoga", icon: "fa-github" },
                { href: "https://www.instagram.com/surya.adi.prayoga/", icon: "fa-instagram" },
                { href: "https://www.tiktok.com/@suryaadiprayoga", icon: "fa-tiktok" },
                { href: "https://www.youtube.com/@S.A.Y", icon: "fa-youtube" },
              ].map(({ href, icon }) => (
                <a key={icon} href={href} target="_blank" rel="noopener noreferrer" className="sosial-link">
                  <i className={`fa-brands ${icon}`}></i>
                </a>
              ))}
            </div>
            <a href="https://wa.me/+6285738454808" target="_blank" rel="noopener noreferrer" className="tombol">
              Hubungi Saya
            </a>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section id="tentang" style={{ minHeight: "100vh", padding: "8rem 9%", backgroundColor: "#f0f9ff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="judul-section"><span>Tentang Saya</span></div>
          <div className="detail-tentang" style={{ display: "flex", alignItems: "center", gap: "8rem" }}>
            <div>
              <img src="/say.png" alt="Foto Yoga" className="gambar-tentang" />
            </div>
            <div style={{ flex: 1 }}>
              <div className="topik">Desain Adalah Passion Saya</div>
              <p className="tentang-p">
                Saya adalah seorang pengembang web dengan pengalaman lebih dari 10 tahun dalam membangun antarmuka yang indah dan responsif. Saya selalu berusaha menghadirkan solusi terbaik untuk setiap proyek.
              </p>
              <a href="/say-cv.pdf" download className="tombol">Unduh CV</a>
            </div>
          </div>
        </div>
      </section>

      {/* KEAHLIAN */}
      <section id="keahlian" style={{ minHeight: "100vh", padding: "8rem 9%", backgroundColor: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="judul-section"><span>Keahlian Saya</span></div>
          <div className="detail-keahlian" style={{ display: "flex", gap: "8rem", alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
              <div className="topik">Keahlian Mencerminkan Pengetahuan</div>
              <p className="tentang-p">
                Saya terus belajar dan mengembangkan diri di bidang teknologi web untuk memberikan hasil terbaik.
              </p>
              <div className="pengalaman-box">
                <div className="angka">10</div>
                <div className="keterangan">Tahun<br />Pengalaman</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              {[
                { nama: "C++", persen: 90 },
                { nama: "JavaScript", persen: 80 },
                { nama: "HTML", persen: 70 },
                { nama: "CSS", persen: 60 },
              ].map(({ nama, persen }) => (
                <div key={nama} className="kotak-keahlian-item">
                  <div className="skill-nama">{nama}</div>
                  <div className="skill-persen">{persen}%</div>
                  <div style={{ width: "100%", height: 8, backgroundColor: "#ddd", borderRadius: 4, overflow: "hidden" }}>
                    <div className="bar-fill" style={{ width: `${persen}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="layanan" style={{ minHeight: "100vh", padding: "8rem 9%", backgroundColor: "#f0f9ff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="judul-section"><span>Layanan Saya</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2.5rem" }}>
            {[
              { icon: "fa-desktop", judul: "Pengembangan Web", desc: "Membangun website modern yang responsif dan cepat sesuai kebutuhan klien." },
              { icon: "fa-paint-brush", judul: "Desain Grafis", desc: "Membuat desain visual yang menarik dan profesional untuk berbagai kebutuhan." },
              { icon: "fa-mobile-alt", judul: "Desain UI/UX", desc: "Merancang antarmuka pengguna yang intuitif dan menyenangkan untuk digunakan." },
              { icon: "fa-code", judul: "Pemrograman", desc: "Mengembangkan aplikasi dengan kode yang bersih, efisien, dan mudah dipelihara." },
            ].map(({ icon, judul, desc }) => (
              <div key={judul} className="layanan-card">
                <div className="layanan-ikon"><i className={`fas ${icon}`}></i></div>
                <div className="layanan-topik">{judul}</div>
                <p className="layanan-p">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" style={{
        minHeight: "60vh", padding: "8rem 9%",
        background: "linear-gradient(135deg, #ffffff 40%, #e8f8ff 100%)",
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center"
      }}>
        <div className="judul-section"><span>Hubungi Saya</span></div>
        <div style={{ maxWidth: 560 }}>
          <div className="kontak-topik">Ada Proyek yang Ingin Dibahas?</div>
          <p className="kontak-p">
            Jangan ragu untuk menghubungi saya. Saya siap membantu mewujudkan ide-ide kreatif Anda.
          </p>
          <a href="https://wa.me/+6285738454808" target="_blank" rel="noopener noreferrer" className="tombol">
            <i className="fa-brands fa-whatsapp"></i> Mari Mengobrol
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "#e8f8ff", borderTop: "2px solid lightblue", padding: "2.5rem 9%", textAlign: "center" }}>
        <div className="teks-footer">
          <span>
            Dibuat oleh{" "}
            <a href="#">MeSayz</a>
            {" "}&copy; 2026 Semua Hak Dilindungi
          </span>
        </div>
      </footer>

    </main>
  );
}
