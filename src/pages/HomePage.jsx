import { AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CARS } from '../data/cars.js';
import heroImage from '../assets/hero.webp';
import { BUSINESS_NAME, CONTACT_TEXT } from '../config.js';
import { CarGrid } from '../components/CarGrid.jsx';
import { CarImage } from '../components/CarImage.jsx';
import { CarModal } from '../components/CarModal.jsx';
import { Footer } from '../components/Footer.jsx';
import { PageMeta } from '../components/PageMeta.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { ScrollReveal } from '../components/ScrollReveal.jsx';
import { TermIcon } from '../components/TermIcon.jsx';
import { WhatsAppIcon } from '../components/WhatsAppIcon.jsx';
import { buildContactWaLink } from '../utils/whatsapp.js';

const ABOUT_PLACEHOLDER =
  'https://placehold.co/1200x900/eaf5f5/16282c?text=Falcha+Trans+Indonesia';
const MAP_ADDRESS =
  'JL. H. Embang Jaya No. 13 RT 004/RW 003, Sukaasih, Kecamatan Tangerang, Kota Tangerang Selatan, Banten 15111';
const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAP_ADDRESS)}&output=embed`;

export function HomePage() {
  const [selectedCar, setSelectedCar] = useState(null);
  const returnFocusRef = useRef(null);
  const featured = CARS.filter((car) => car.featured).slice(0, 4);

  const openDetail = (car, event) => {
    returnFocusRef.current = event.currentTarget;
    setSelectedCar(car);
  };

  return (
    <>
      <PageMeta
        title="Falcha Trans Indonesia | Rental Mobil"
        description="Lihat pilihan mobil rental Falcha Trans Indonesia dan tanyakan ketersediaannya melalui WhatsApp."
      />
      <main id="main-content">
        <section className="hero">
          <CarImage
            className="hero__photo"
            src={heroImage}
            alt="Mobil siap digunakan untuk perjalanan"
            lazy={false}
            fallbackLabel="Falcha Trans Indonesia"
          />
          <div className="hero__overlay" aria-hidden="true" />
          <div className="hero__copy">
            <p className="hero__kicker">Rental mobil untuk perjalanan Anda</p>
            <h1>Mobil siap jalan,<br />rencana tetap ringan.</h1>
            <p>
              Pilih mobil yang pas untuk kota, keluarga, atau perjalanan jauh.
              Tanyakan ketersediaan langsung melalui WhatsApp.
            </p>
            <div className="hero__actions">
              <Link className="button button--primary" to="/katalog">
                Lihat mobil
              </Link>
              <a className="button button--outline-light" href="#tentang">
                Tentang kami
              </a>
            </div>
            <ul className="hero__points" aria-label="Keunggulan layanan">
              <li>Unit terawat</li>
              <li>Harga transparan</li>
              <li>Pesan lewat WhatsApp</li>
            </ul>
            <nav className="hero__categories" aria-label="Pintasan kategori">
              <span>Pilih kategori</span>
              {['City Car', 'MPV', 'SUV'].map((category) => (
                <Link
                  key={category}
                  to={`/katalog?kategori=${encodeURIComponent(category)}`}
                >
                  {category}
                </Link>
              ))}
            </nav>
          </div>
          <svg className="hero__motif" viewBox="0 0 520 70" aria-hidden="true">
            <defs>
              <linearGradient id="hero-motif-gradient">
                <stop stopColor="var(--teal)" />
                <stop offset="1" stopColor="var(--orange)" />
              </linearGradient>
            </defs>
            <path
              d="M2 60 C112 5 234 72 354 22 C420 -5 465 16 518 10"
              stroke="url(#hero-motif-gradient)"
            />
          </svg>
        </section>

        <ScrollReveal className="section section--featured section--paper">
          <SectionHeading
            eyebrow="Pilihan unggulan"
            title="Mobil yang siap untuk berbagai rute"
            text="Lihat detail singkat, lalu konfirmasi kebutuhan dan ketersediaan melalui WhatsApp."
          />
          <CarGrid cars={featured} onDetail={openDetail} />
          <div className="section__action">
            <Link className="button button--secondary" to="/katalog">
              Lihat semua mobil
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal
          className="section section--about section--white"
          id="tentang"
          delay={0.08}
        >
          <div className="about-grid">
            <div className="about-grid__media">
              <CarImage
                className="about-grid__photo"
                src={ABOUT_PLACEHOLDER}
                alt="Perjalanan bersama Falcha Trans Indonesia"
                fallbackLabel="Falcha Trans Indonesia"
              />
              <span className="about-grid__badge">Falcha<br />Trans</span>
            </div>
            <div className="about-grid__content">
              <SectionHeading
                eyebrow="Tentang"
                title="Sederhana dari awal sampai jalan"
              />
              <p>
                Falcha Trans Indonesia membantu Anda memilih mobil sesuai kebutuhan
                perjalanan. Informasi harga dan ketersediaan dikonfirmasi langsung
                agar pilihan tetap jelas.
              </p>
              <ul className="about-grid__points">
                <li><span>✓</span> Pilihan mobil untuk kebutuhan yang berbeda</li>
                <li><span>✓</span> Harga dan ketersediaan dikonfirmasi langsung</li>
                <li><span>✓</span> Pemesanan mudah melalui WhatsApp</li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          className="section section--terms section--teal-soft"
          id="syarat"
          delay={0.08}
        >
          <SectionHeading
            eyebrow="Syarat sewa"
            title="Hal penting sebelum pemesanan"
          />
          <div className="terms-grid">
            <article>
              <TermIcon type="document" />
              <h3>Dokumen</h3>
              <p>Siapkan identitas dan dokumen yang diperlukan saat konfirmasi.</p>
            </article>
            <article>
              <TermIcon type="calendar" />
              <h3>Jadwal</h3>
              <p>Tentukan tanggal, waktu, dan lokasi penggunaan dengan jelas.</p>
            </article>
            <article>
              <TermIcon type="check" />
              <h3>Konfirmasi</h3>
              <p>Ketersediaan, harga, dan ketentuan akhir dikonfirmasi sebelum digunakan.</p>
            </article>
          </div>
        </ScrollReveal>

        <ScrollReveal
          className="dark-section"
          id="kontak"
          delay={0.08}
        >
          <div className="contact">
            <div className="contact-card">
              <div className="contact-card__copy">
                <SectionHeading
                  eyebrow="Kontak"
                  title="Butuh mobil untuk perjalanan berikutnya?"
                  text={CONTACT_TEXT}
                />
                <address>{MAP_ADDRESS}</address>
                <a
                  className="button button--whatsapp"
                  href={buildContactWaLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  Hubungi WhatsApp
                </a>
              </div>
              <div className="contact-card__map">
                <iframe
                  src={MAP_EMBED_URL}
                  title={`Peta lokasi ${BUSINESS_NAME}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
          <Footer />
        </ScrollReveal>
      </main>
      <AnimatePresence>
        {selectedCar && (
          <CarModal
            key={selectedCar.id}
            car={selectedCar}
            onClose={() => setSelectedCar(null)}
            returnFocusRef={returnFocusRef}
          />
        )}
      </AnimatePresence>
    </>
  );
}
