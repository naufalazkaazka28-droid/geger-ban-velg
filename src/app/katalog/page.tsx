import Link from "next/link";
import Reveal from "../ui/reveal";

const whatsappUrl =
  "https://wa.me/6288225472707?text=Halo%20Geger%20Ban%20%26%20Velg%2C%20saya%20ingin%20tanya%20stok%20ban%20baru.";

const catalogGroups = [
  {
    ring: "12",
    items: [
      { size: "155.80.12", type: "GT", price: "Rp600.000" },
      { size: "175.70.12", type: "GT", price: "Rp600.000" },
      { size: "175.70.12", type: "DLP", price: "Rp650.000" },
    ],
  },
  {
    ring: "13",
    items: [
      { size: "165.80.13", type: "GT", price: "Rp620.000" },
      { size: "165.13", type: "GT", price: "Rp700.000" },
      { size: "175.13", type: "GT", price: "Rp730.000" },
      { size: "640.13", type: "GT", price: "Rp700.000" },
      { size: "550.13", type: "GT", price: "Rp630.000" },
    ],
  },
  {
    ring: "14",
    items: [
      { size: "7,00.14", type: "GT", price: "Rp725.000" },
      { size: "185.14", type: "GT", price: "Rp825.000" },
      { size: "185.14", type: "BS", price: "Rp975.000" },
      { size: "175.65.14", type: "GT", price: "Rp630.000" },
      { size: "175.65.14", type: "DLP", price: "Rp730.000" },
      { size: "175.65.14", type: "BS", price: "Rp800.000" },
      { size: "185.70.14", type: "GT", price: "Rp710.000" },
      { size: "185.70.14", type: "DLP", price: "Rp760.000" },
      { size: "185.70.14", type: "BS", price: "Rp925.000" },
      { size: "195.70.14", type: "GT", price: "Rp725.000" },
    ],
  },
  {
    ring: "15",
    items: [
      { size: "185.60.15", type: "GT", price: "Rp815.000" },
      { size: "185.65.15", type: "GT", price: "Rp775.000" },
      { size: "185.65.15", type: "DLP", price: "Rp850.000" },
      { size: "195.65.15", type: "GT", price: "Rp800.000" },
      { size: "205.65.15", type: "GT", price: "Rp875.000" },
      { size: "205.65.15", type: "DLP", price: "Rp975.000" },
      { size: "205.65.15", type: "BS", price: "Rp1.100.000" },
      { size: "205.70.15", type: "GT", price: "Rp1.000.000" },
      { size: "235.70.15", type: "GT", price: "Rp1.175.000" },
    ],
  },
  {
    ring: "16",
    items: [
      { size: "205.55.16", type: "BS", price: "Rp1.225.000" },
      { size: "205.65.16", type: "BS", price: "Rp1.275.000" },
      { size: "215.65.16", type: "GT", price: "Rp950.000" },
      { size: "225.75.16", type: "Duravis", price: "Rp1.485.000" },
      { size: "185.55.16", type: "BS", price: "Rp1.100.000" },
    ],
  },
  {
    ring: "17",
    items: [{ size: "265.65.17", type: "GT", price: "Rp1.370.000" }],
  },
];

const innerTubePrices = [
  { ring: "12", price: "Rp110.000" },
  { ring: "13", price: "Rp140.000" },
  { ring: "14", price: "Rp150.000" },
];

const itemCount = catalogGroups.reduce((total, group) => total + group.items.length, 0);

function TireMark() {
  return (
    <span className="tire-mark" aria-hidden="true">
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

export default function CatalogPage() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Geger Ban dan Velg">
          <TireMark />
          <span className="brand-copy">
            <strong>GEGER</strong>
            <span>BAN <i>&</i> VELG</span>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Navigasi utama">
          <Link href="/katalog" aria-current="page">Ban baru</Link>
          <Link href="/katalog#ban-dalam">Ban dalam</Link>
          <Link href="/#layanan">Layanan</Link>
          <Link href="/#ban-bekas">Ban bekas</Link>
          <Link href="/#tentang">Tentang kami</Link>
        </nav>
        <a className="header-contact" href={whatsappUrl} target="_blank" rel="noreferrer">
          <span className="status-dot" />
          Hubungi kami <ArrowIcon />
        </a>
      </header>

      <main className="catalog-page">
        <Reveal as="section" className="catalog-hero section-wrap">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            GEGER BAN & VELG · BANJARANYAR
          </p>
          <h1>
            Pilih ban,
            <br />
            <span>lanjut jalan.</span>
          </h1>
          <div className="catalog-hero-bottom">
            <p>
              Katalog ban baru berdasarkan daftar harga toko. Pilih ukuran dan
              tipe yang sesuai, lalu hubungi kami untuk memastikan stok.
            </p>
            <div className="catalog-count">
              <strong>{itemCount}</strong>
              <span>pilihan ukuran<br />dan tipe ban</span>
            </div>
          </div>
          <TireMark />
        </Reveal>

        <section className="catalog-list-section">
          <div className="section-wrap">
            <div className="catalog-section-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" />KATALOG HARGA</p>
                <h2>Ban baru</h2>
              </div>
              <p>Harga dalam Rupiah · tanyakan ketersediaan sebelum berkunjung.</p>
            </div>

            <div className="catalog-grid">
              {catalogGroups.map((group) => (
                <Reveal
                  as="section"
                  className="catalog-card"
                  key={group.ring}
                  aria-labelledby={`ring-${group.ring}`}
                  delay={Number(group.ring) * 0.025}
                >
                  <div className="catalog-card-heading">
                    <h3 id={`ring-${group.ring}`}>Ring {group.ring}</h3>
                    <span>{String(group.items.length).padStart(2, "0")} pilihan</span>
                  </div>
                  <div className="catalog-column-head" aria-hidden="true">
                    <span>UKURAN</span>
                    <span>TIPE</span>
                    <span>HARGA</span>
                  </div>
                  <ul className="catalog-items">
                    {group.items.map((item, index) => (
                      <li className="catalog-item" key={`${item.size}-${item.type}-${index}`}>
                        <span className="catalog-size">{item.size}</span>
                        <span className="catalog-type">{item.type}</span>
                        <strong>{item.price}</strong>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>

            <section className="inner-tube-card" id="ban-dalam" aria-labelledby="inner-tube-title">
              <div className="inner-tube-heading">
                <div>
                  <p className="eyebrow"><span className="eyebrow-line" />KATEGORI TAMBAHAN</p>
                  <h3 id="inner-tube-title">Ban dalam</h3>
                </div>
                <span className="inner-tube-stamp" aria-hidden="true">BAN<br />DALAM</span>
              </div>
              <div className="inner-tube-grid">
                {innerTubePrices.map((item) => (
                  <div className="inner-tube-row" key={item.ring}>
                    <span>Ring {item.ring}</span>
                    <strong>{item.price}</strong>
                  </div>
                ))}
              </div>
              <p>Harga ban dalam berdasarkan ukuran ring.</p>
            </section>

            <p className="catalog-note">
              Harga mengikuti daftar yang diberikan dan dapat berubah sesuai
              ketersediaan stok. Hubungi toko untuk konfirmasi ukuran dan harga.
            </p>
          </div>
        </section>

        <section className="catalog-contact section-wrap">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />BUTUH BANTUAN PILIH UKURAN?</p>
            <h2>Tanya stok langsung ke toko.</h2>
          </div>
          <a className="button button-dark" href={whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp · +62 882-2547-2707 <ArrowIcon />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <Link className="brand footer-brand" href="/">
          <TireMark />
          <span className="brand-copy">
            <strong>GEGER</strong>
            <span>BAN <i>&</i> VELG</span>
          </span>
        </Link>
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
