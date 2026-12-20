import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CARS } from "../data/cars.js";
import heroCarImage from "../assets/hero-car.png";
import { BUSINESS_NAME, CONTACT_TEXT, EMAIL_ADDRESS } from "../config.js";
import { CarGrid } from "../components/CarGrid.jsx";
import { CarImage } from "../components/CarImage.jsx";
import { CarModal } from "../components/CarModal.jsx";
import { Footer } from "../components/Footer.jsx";
import { PageMeta } from "../components/PageMeta.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { ScrollReveal } from "../components/ScrollReveal.jsx";
import { WhatsAppIcon } from "../components/WhatsAppIcon.jsx";
import { EmailIcon } from "../components/EmailIcon.jsx";
import { buildContactWaLink } from "../utils/whatsapp.js";
import {
  heroContainerVariants,
  heroItemVariants,
  heroVisualVariants,
  MOTION_DURATION,
  reducedHeroContainerVariants,
  reducedHeroItemVariants,
  reducedHeroVisualVariants,
} from "../lib/motion.js";

// CATATAN: foto ini dari Unsplash. Ganti dengan foto asli klien (simpan di src/assets,
// lalu import seperti hero-car.png). Jika tetap memakai link luar, domainnya harus
// diizinkan di img-src pada Content-Security-Policy (public/_headers atau vercel.json).
const ABOUT_PLACEHOLDER =
  "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=85";
const MAP_ADDRESS =
  "Jl. H. Embang Jaya No. 13, RT.004/RW.003, Sukaasih, Kec. Tangerang, Kota Tangerang, Banten 15111";
const MAP_LINK = "https://maps.app.goo.gl/QXVq3vc7EeUEQwaX8";
const MAP_EMBED_URL =
  "https://www.google.com/maps?q=-6.1729839,106.6372149&z=17&output=embed";

export function HomePage() {
  const reduceMotion = useReducedMotion();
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
        <motion.section
          className="hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduceMotion
              ? MOTION_DURATION.reducedFade
              : MOTION_DURATION.hero,
          }}
        >
          <motion.div
            className="hero__visual"
            aria-label="Mobil Falcha Trans"
            variants={
              reduceMotion ? reducedHeroVisualVariants : heroVisualVariants
            }
            initial="hidden"
            animate="visible"
          >
            <div className="hero__visual-inner">
              <div className="hero__circle" aria-hidden="true" />
              <CarImage
                className="hero__car"
                src={heroCarImage}
                alt="Mobil Falcha Trans sedang berjalan"
                lazy={false}
                fallbackLabel="Mobil Falcha Trans"
              />
            </div>
          </motion.div>
          <div className="hero__overlay" aria-hidden="true" />
          <motion.div
            className="hero__copy"
            variants={
              reduceMotion
                ? reducedHeroContainerVariants
                : heroContainerVariants
            }
            initial="hidden"
            animate="visible"
          >
            <motion.p
              className="hero__kicker"
              variants={
                reduceMotion ? reducedHeroItemVariants : heroItemVariants
              }
            >
              Rental mobil untuk perjalanan Anda
            </motion.p>
            <motion.h1
              variants={
                reduceMotion ? reducedHeroItemVariants : heroItemVariants
              }
            >
              Mobil siap jalan,
              <br />
              rencana tetap ringan.
            </motion.h1>
            <motion.p
              variants={
                reduceMotion ? reducedHeroItemVariants : heroItemVariants
              }
            >
              Pilih mobil yang pas untuk kota, keluarga, atau perjalanan jauh.
              Tanyakan ketersediaan langsung melalui WhatsApp.
            </motion.p>
            <motion.div
              className="hero__actions"
              variants={
                reduceMotion ? reducedHeroItemVariants : heroItemVariants
              }
            >
              <Link className="button button--primary" to="/katalog">
                Lihat mobil
              </Link>
              <a className="button button--outline-light" href="#tentang">
                Tentang kami
              </a>
            </motion.div>
            <motion.ul
              className="hero__points"
              aria-label="Keunggulan layanan"
              variants={
                reduceMotion ? reducedHeroItemVariants : heroItemVariants
              }
            >
              <li>Unit terawat</li>
              <li>Harga transparan</li>
              <li>Pesan lewat WhatsApp</li>
            </motion.ul>
            <motion.nav
              className="hero__categories"
              aria-label="Pintasan kategori"
              variants={
                reduceMotion ? reducedHeroItemVariants : heroItemVariants
              }
            >
              <span>Pilih kategori</span>
              {["City Car", "MPV", "SUV"].map((category) => (
                <Link
                  key={category}
                  to={`/katalog?kategori=${encodeURIComponent(category)}`}
                >
                  {category}
                </Link>
              ))}
            </motion.nav>
          </motion.div>
        </motion.section>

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
              <span className="about-grid__badge">
                <strong>Siap jalan</strong>
                <small>Unit dicek sebelum diserahkan</small>
              </span>
            </div>
            <div className="about-grid__content">
              <SectionHeading
                eyebrow="Tentang"
                title="Sederhana dari awal sampai jalan"
              />
              <p>
                Falcha Trans Indonesia membantu Anda memilih mobil sesuai
                kebutuhan perjalanan. Informasi harga dan ketersediaan
                dikonfirmasi langsung agar pilihan tetap jelas.
              </p>
              <ul className="about-grid__points">
                <li>
                  <span>✓</span> Pilihan mobil untuk kebutuhan yang berbeda
                </li>
                <li>
                  <span>✓</span> Harga dan ketersediaan dikonfirmasi langsung
                </li>
                <li>
                  <span>✓</span> Pemesanan mudah melalui WhatsApp
                </li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          className="section section--booking section--teal-soft"
          id="cara-pesan"
          delay={0.08}
        >
          <SectionHeading
            eyebrow="Cara pesan"
            title="Tiga langkah sampai mobil siap"
            text="Pemesanan dibuat sederhana: pilih mobil, chat kami, lalu konfirmasi perjalanan Anda."
          />
          <div className="booking-steps">
            <article>
              <span className="booking-steps__number">1</span>
              <h3>Pilih mobil</h3>
              <p>
                Lihat daftar mobil, harga dalam kota, dan detail unit yang Anda
                butuhkan.
              </p>
            </article>
            <article>
              <span className="booking-steps__number">2</span>
              <h3>Klik Pesan</h3>
              <p>
                Anda langsung diarahkan ke WhatsApp dengan pesan yang sudah
                berisi nama mobil pilihan Anda.
              </p>
            </article>
            <article>
              <span className="booking-steps__number">3</span>
              <h3>Konfirmasi lewat chat</h3>
              <p>
                Sampaikan tanggal, tujuan, dan jumlah penumpang. Kami konfirmasi
                ketersediaan dan harganya.
              </p>
            </article>
          </div>
        </ScrollReveal>

        <ScrollReveal className="dark-section" id="kontak" delay={0.08}>
          <div className="contact">
            <div className="contact-card">
              <div className="contact-card__copy">
                <SectionHeading
                  eyebrow="Kontak"
                  title="Butuh mobil untuk perjalanan berikutnya?"
                  text={CONTACT_TEXT}
                />
                <address>
                  <a href={MAP_LINK} target="_blank" rel="noopener noreferrer">
                    {MAP_ADDRESS}
                  </a>
                </address>
                <div className="contact-card__actions">
                  <a
                    className="button button--whatsapp"
                    href={buildContactWaLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon />
                    Hubungi WhatsApp
                  </a>
                  <a
                    className="button button--email"
                    href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
                      "Informasi Sewa Mobil Falcha Trans",
                    )}`}
                  >
                    <EmailIcon />
                    Kirim Email
                  </a>
                </div>
              </div>
              <div className="contact-card__map">
                <iframe
                  src={MAP_EMBED_URL}
                  title={`Peta lokasi ${BUSINESS_NAME}`}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms"
                  referrerPolicy="no-referrer"
                  allowFullScreen
                />
                <a
                  className="contact-card__map-link"
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buka lokasi ${BUSINESS_NAME} di Google Maps`}
                >
                  <span>Buka di Google Maps</span>
                </a>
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
