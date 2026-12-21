import './App.css'

function App() {
  return (
    <main className="campuscare">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">C</span>
          <span>CampusCare</span>
        </div>

        <a href="#login" className="nav-link">
          Masuk
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">LAYANAN PENGADUAN MAHASISWA</span>

          <h1>
            Suara Mahasiswa,
            <br />
            <span>Perubahan Kampus.</span>
          </h1>

          <p>
            Sampaikan pengaduan terkait layanan akademik, administrasi,
            fasilitas, dan infrastruktur kampus dengan mudah.
            Pantau proses penanganannya secara transparan.
          </p>

          <a href="#login" className="primary-button">
            Mulai Buat Pengaduan
          </a>
        </div>

        <div className="hero-card">
          <div className="card-icon">CC</div>
          <h2>Ada masalah di kampus?</h2>
          <p>
            Kami siap membantu menyampaikan dan memantau pengaduan
            sampai mendapatkan tindak lanjut.
          </p>

          <div className="status">
            <span className="status-dot"></span>
            Layanan pengaduan tersedia
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 CampusCare — Sistem Pengaduan Mahasiswa</p>
      </footer>
    </main>
  )
}

export default App
