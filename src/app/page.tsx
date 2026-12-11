import Image from "next/image";
import Link from "next/link";
import Reveal from "./ui/reveal";

const whatsappUrl =
  "https://wa.me/6288225472707?text=Halo%20Geger%20Ban%20%26%20Velg%2C%20saya%20ingin%20tanya%20layanan%20dan%20stok%20ban.";

const tirePrices = [
  { size: "R12 — R13", price: "Rp250.000" },
  { size: "R14", price: "Rp275.000" },
  { size: "R15 — R16", price: "± Rp300.000" },
];

const services = [
  { name: "Tambal ban tip top", price: "Rp75.000", mark: "01" },
  { name: "Tambal ban dalam", price: "Rp35.000", mark: "02" },
  { name: "Ganti cop", price: "Rp30.000", mark: "03" },
  { name: "Ganti baut ban · set 16 pcs", price: "Rp400.000", mark: "04" },
  { name: "Isi angin nitrogen", price: "Rp2.000 / ban", mark: "05" },
  { name: "Bongkar pasang ban", price: "Rp30.000 / ban", mark: "06" },
  { name: "Tambal ban tubeless", price: "Rp30.000 / lubang", mark: "07" },
  { name: "Jasa bersihkan velg", price: "Rp30.000", mark: "08" },
];

function TireMark({ className = "" }: { className?: string }) {
  return (
    <span className={`tire-mark ${className}`} aria-hidden="true">
      <span />
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#beranda" aria-label="Geger Ban dan Velg">
          <TireMark />
          <span className="brand-copy">
            <strong>GEGER</strong>
            <span>BAN <i>&</i> VELG</span>
          </span>
        </a>
        <nav className="main-nav" aria-label="Navigasi utama">
          <Link href="/katalog">Katalog ban baru</Link>
          <a href="#layanan">Layanan</a>
          <a href="#ban-bekas">Ban bekas</a>
          <a href="#tentang">Tentang kami</a>
        </nav>
        <a className="header-contact" href={whatsappUrl} target="_blank" rel="noreferrer">
          <span className="status-dot" />
          Hubungi kami <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="beranda">
          <Reveal className="hero-copy" delay={0.04}>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              BAN & VELG · BANJARANYAR
            </p>
            <h1>
              Biar jalan
              <br />
              <span>tetap</span> <em>nyaman.</em>
            </h1>
            <p className="hero-description">
              Urusan ban dan velg, serahkan pada ahlinya. Pilihan ban bekas dan
              layanan bengkel yang siap bantu perjalananmu.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href={whatsappUrl} target="_blank" rel="noreferrer">
                Tanya via WhatsApp <ArrowIcon />
              </a>
              <a className="text-link" href="#layanan">
                Lihat layanan <span>↓</span>
              </a>
            </div>
            <div className="hero-note">
              <div className="note-avatars" aria-hidden="true">
                <span>G</span>
                <span>✦</span>
                <span>+</span>
              </div>
              <p>
                Melayani warga sekitar
                <br />
                <strong>Banjaranyar, baureno dan bojonegoro</strong>
              </p>
            </div>
            <TireMark className="hero-tire-doodle" />
          </Reveal>

          <Reveal className="hero-visual" delay={0.18}>
            <div className="photo-frame">
              <Image
                src="/shop-front.jpeg"
                alt="Tampak depan bengkel Geger Ban & Velg di Banjaranyar"
                fill
                priority
                sizes="(max-width: 760px) 100vw, 52vw"
                className="shop-photo"
              />
              <div className="photo-caption">
                <span className="caption-pin">↗</span>
                <span>
                  <strong>Geger Ban & Velg</strong>
                  <small>Banjaranyar, Baureno</small>
                </span>
              </div>
            </div>
            <div className="since-sticker">
              <span className="sticker-top">MELAYANI SEJAK</span>
              <strong>2018</strong>
              <span className="sticker-bottom">GEGER BAN & VELG</span>
              <span className="sticker-star">✳</span>
            </div>
            <div className="tire-sticker">
              <TireMark />
              <span>SIAP<br />GAS!</span>
            </div>
            <span className="hero-scribble" aria-hidden="true">✳</span>
          </Reveal>
        </section>

        <div className="ticker" aria-label="Ban, velg, dan layanan bengkel">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <span className="ticker-content" key={index}>
                <span>BAN BEKAS TERSEDIA</span><i>✳</i>
                <span>LAYANAN BAN & VELG</span><i>✳</i>
                <span>GEGER BAN & VELG</span><i>✳</i>
                <span>SIAP TEMANI PERJALANANMU</span><i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <section className="services-section section-wrap" id="layanan">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />BENGKEL KAMI</p>
              <h2>
                Biar kami yang
                <br />
                <span>urus</span> urusan ban.
              </h2>
            </div>
            <p className="section-intro">
              Dari tambal sampai bongkar pasang, layanan yang kamu butuhkan ada
              di sini. Tinggal mampir ke bengkel.
            </p>
          </Reveal>

          <div className="service-layout">
            <Reveal className="service-photo">
              <Image
                src="/tire-stock.png"
                alt="Pilihan stok ban bekas di Geger Ban & Velg"
                fill
                sizes="(max-width: 760px) 100vw, 38vw"
                className="stock-photo"
              />
              <div className="service-photo-overlay">
                <span>STOK BAN BEKAS</span>
                <strong>Cek ukuran<br />yang kamu cari.</strong>
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  Tanya stok <ArrowIcon />
                </a>
              </div>
              <div className="round-stamp">PILIHAN<br />BAN & VELG</div>
            </Reveal>
            <div className="service-list">
              {services.map((service, index) => (
                <Reveal className="service-row" delay={index * 0.045} key={service.mark}>
                  <span className="service-mark">{service.mark}</span>
                  <span className="service-name">{service.name}</span>
                  <strong>{service.price}</strong>
                </Reveal>
              ))}
              <p className="price-footnote">
                Harga dapat menyesuaikan kondisi dan kebutuhan pengerjaan. Tanyakan
                detailnya sebelum datang.
              </p>
            </div>
          </div>
        </section>

        <section className="used-tires-section" id="ban-bekas">
          <Reveal className="used-tires-inner section-wrap">
            <div className="used-copy">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-line" />PILIHAN BAN BEKAS
              </p>
              <h2>
                Cari ukuran?
                <br />
                <span>Kami bantu.</span>
              </h2>
              <p>
                Ada pilihan ban bekas untuk beberapa ukuran ring. Hubungi kami
                untuk cek kondisi dan ketersediaan stok terbaru.
              </p>
              <div className="used-actions">
                <a className="button button-yellow" href={whatsappUrl} target="_blank" rel="noreferrer">
                  Cek stok via WhatsApp <ArrowIcon />
                </a>
                <Link className="catalog-secondary-link" href="/katalog">
                  Lihat katalog ban baru <ArrowIcon />
                </Link>
              </div>
            </div>
            <div className="tire-price-card">
              <div className="price-card-heading">
                <span>HARGA BAN BEKAS</span>
                <TireMark />
              </div>
              {tirePrices.map((tire) => (
                <div className="tire-price-row" key={tire.size}>
                  <span>{tire.size}</span>
                  <strong>{tire.price}</strong>
                </div>
              ))}
              <p>* Harga dan ketersediaan bisa berubah sesuai stok serta kondisi ban.</p>
            </div>
            <TireMark className="used-tire-doodle" />
            <span className="used-spark" aria-hidden="true">✳</span>
          </Reveal>
        </section>

        <Reveal as="section" className="about-section section-wrap" id="tentang">
          <div className="about-number">01<span>/01</span></div>
          <div className="about-copy">
            <p className="eyebrow"><span className="eyebrow-line" />KENALAN DULU</p>
            <h2>
              Berawal dari
              <br />
              <span>tahun 2018.</span>
            </h2>
          </div>
          <div className="about-detail">
            <p>
              Geger Ban & Velg didirikan oleh Mas Hada untuk membantu kebutuhan
              ban dan velg warga Banjaranyar dan sekitarnya. Mampir langsung
              atau hubungi kami untuk tanya layanan dan stok.
            </p>
            <a
              className="location-link"
              href="https://www.google.com/maps/search/?api=1&query=Geger+Ban+%26+Velg%2C+Banjaranyar%2C+Baureno%2C+Bojonegoro"
              target="_blank"
              rel="noreferrer"
            >
              <span className="location-icon">⌖</span>
              <span>
                <strong>Banjaranyar, Baureno</strong>
                <small>Bojonegoro, Jawa Timur</small>
              </span>
              <ArrowIcon />
            </a>
          </div>
          <TireMark className="about-tire-doodle" />
        </Reveal>

        <Reveal as="section" className="contact-banner section-wrap">
          <div className="contact-decoration">✳</div>
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />ADA YANG BISA KAMI BANTU?</p>
            <h2>
              Ban beres,
              <br className="mobile-break" /> hati <em>tenang.</em>
            </h2>
          </div>
          <a className="button button-dark" href={whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp · +62 882-2547-2707 <ArrowIcon />
          </a>
        </Reveal>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#beranda">
          <TireMark />
          <span className="brand-copy">
            <strong>GEGER</strong>
            <span>BAN <i>&</i> VELG</span>
          </span>
        </a>
        <p>Ban nyaman, perjalanan tenang.</p>
        <span>© 2026 Geger Ban & Velg · Banjaranyar, Baureno</span>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Hubungi Geger Ban & Velg lewat WhatsApp">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2a9.87 9.87 0 0 0-8.47 14.94L2 22l5.2-1.53A9.93 9.93 0 1 0 12.04 2Zm0 18.06a8.15 8.15 0 0 1-4.16-1.14l-.3-.18-3.09.91.93-3.01-.2-.31a8.12 8.12 0 1 1 6.82 3.73Zm4.46-6.08c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.58.25 1.03.4 1.38.51.58.18 1.1.15 1.51.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
        </svg>
      </a>
    </>
  );
}
