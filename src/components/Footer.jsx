import { Link } from 'react-router-dom';
import logo from '../assets/logo-falcha.webp';
import {
  BUSINESS_NAME,
  EMAIL_ADDRESS,
  WA_NUMBER,
} from '../config.js';
import { buildContactWaLink } from '../utils/whatsapp.js';
import { EmailIcon } from './EmailIcon.jsx';

export function Footer() {
  const scrollToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <Link
              className="footer-brand__logo"
              to="/"
              aria-label={BUSINESS_NAME}
            >
              <img src={logo} alt={BUSINESS_NAME} />
            </Link>
            <p>
              Sewa mobil yang mudah dan jelas untuk setiap perjalanan.
            </p>
          </div>

          <div className="footer-links">
            <h3>Navigasi</h3>
            <Link to="/">Beranda</Link>
            <Link to="/katalog">Katalog Mobil</Link>
            <Link to="/" state={{ scrollTo: 'tentang' }}>Tentang Kami</Link>
            <Link to="/" state={{ scrollTo: 'cara-pesan' }}>Cara Pesan</Link>
          </div>

          <div className="footer-contact">
            <h3>Hubungi Kami</h3>
            <p>Pesan dan konfirmasi lewat WhatsApp</p>
            <a
              href={buildContactWaLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              +62 {WA_NUMBER.slice(2, 5)}-{WA_NUMBER.slice(5, 9)}-{WA_NUMBER.slice(9)}
            </a>
            <a
              className="footer-email"
              href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
                'Informasi Sewa Mobil Falcha Trans',
              )}`}
            >
              <EmailIcon />
              {EMAIL_ADDRESS}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {BUSINESS_NAME}. Semua hak dilindungi.</p>
          <a href="#top" onClick={scrollToTop}>
            Kembali ke atas <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
