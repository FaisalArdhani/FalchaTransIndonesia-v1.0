import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo-falcha.webp';
import {
  BUSINESS_NAME,
  EMAIL_ADDRESS,
} from '../config.js';
import { buildContactWaLink } from '../utils/whatsapp.js';
import { EmailIcon } from './EmailIcon.jsx';
import { FacebookIcon } from './FacebookIcon.jsx';
import { InstagramIcon } from './InstagramIcon.jsx';
import { WhatsAppIcon } from './WhatsAppIcon.jsx';

export function Footer() {
  const location = useLocation();

  const scrollToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeClick = (event) => {
    if (location.pathname === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
            <Link to="/" onClick={handleHomeClick}>Beranda</Link>
            <Link to="/katalog">Katalog Mobil</Link>
            <Link to="/" state={{ scrollTo: 'tentang' }}>Tentang Kami</Link>
            <Link to="/" state={{ scrollTo: 'cara-pesan' }}>Cara Pesan</Link>
          </div>

          <div className="footer-contact">
            <h3>Hubungi Kami</h3>
            <div className="footer-socials" aria-label="Kontak dan media sosial">
              <a
                className="footer-socials__link footer-socials__link--whatsapp"
                href={buildContactWaLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hubungi kami lewat WhatsApp"
                title="WhatsApp"
              >
                <WhatsAppIcon size={22} />
              </a>
              <a
                className="footer-socials__link"
                href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
                  'Informasi Sewa Mobil Falcha Trans',
                )}`}
                aria-label={`Kirim email ke ${EMAIL_ADDRESS}`}
                title="Email"
              >
                <EmailIcon size={22} />
              </a>
              <a
                className="footer-socials__link footer-socials__link--instagram"
                href="https://www.instagram.com/falchatrans_indonesia/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kunjungi Instagram Falcha Trans Indonesia"
                title="Instagram"
              >
                <InstagramIcon size={22} />
              </a>
              <a
                className="footer-socials__link footer-socials__link--facebook"
                href="https://web.facebook.com/profile.php?id=61597370352937"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kunjungi Facebook Falcha Trans Indonesia"
                title="Facebook"
              >
                <FacebookIcon size={22} />
              </a>
            </div>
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
