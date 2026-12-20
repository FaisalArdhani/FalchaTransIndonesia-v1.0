import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
// Navbar berlatar gelap, jadi memakai logo dengan tulisan "INDONESIA" berwarna putih.
import logo from "../assets/logo-falcha-light.webp";
import { buildContactWaLink } from "../utils/whatsapp.js";
import { SearchPanel } from "./SearchPanel.jsx";
import { SearchIcon } from "./SearchIcon.jsx";
import { WhatsAppIcon } from "./WhatsAppIcon.jsx";

const SECTION_LINKS = [
  ["tentang", "Tentang"],
  ["cara-pesan", "Cara Pesan"],
  ["kontak", "Kontak"],
];

export function Navbar({ onSelectCar }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");
  const searchAreaRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("beranda");
      return undefined;
    }

    let frameId;
    const updateActiveSection = () => {
      const threshold = 120;
      let nextSection = "beranda";

      ["tentang", "cara-pesan", "kontak"].forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= threshold) {
          nextSection = id;
        }
      });

      setActiveSection(nextSection);
    };

    const handleScroll = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    const handleShortcut = (event) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.matches("input, textarea, select") || target.isContentEditable);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        setMenuOpen(false);
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const handleSection = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    setActiveSection(id);

    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  const handleHome = (event) => {
    event.preventDefault();
    setMenuOpen(false);
    setActiveSection("beranda");

    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  return (
    <header className="navbar" id="top">
      <div className="navbar__inner">
        <Link
          className="navbar__logo"
          to="/"
          aria-label="Falcha Trans Indonesia"
        >
          <img src={logo} alt="Falcha Trans Indonesia" />
        </Link>

        <nav
          id="primary-menu"
          className={`navbar__menu ${menuOpen ? "is-open" : ""}`}
          aria-label="Navigasi utama"
        >
          <Link
            to="/"
            className={activeSection === "beranda" ? "active" : ""}
            aria-current={activeSection === "beranda" ? "page" : undefined}
            onClick={handleHome}
          >
            Beranda
          </Link>
          <NavLink to="/katalog">Katalog</NavLink>
          {SECTION_LINKS.map(([id, label]) => (
            <a
              key={id}
              href={`/#${id}`}
              className={activeSection === id ? "active" : ""}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={(event) => handleSection(event, id)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <div className="navbar__search-area" ref={searchAreaRef}>
            <button
              className="navbar__search-button"
              type="button"
              aria-label="Cari mobil"
              aria-expanded={searchOpen}
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen((current) => !current);
              }}
            >
              <SearchIcon />
              <span className="navbar__search-label">Cari mobil</span>
            </button>
            <SearchPanel
              open={searchOpen}
              onClose={() => setSearchOpen(false)}
              containerRef={searchAreaRef}
              onSelectCar={onSelectCar}
            />
          </div>
          <a
            className="button button--whatsapp navbar__cta"
            href={buildContactWaLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi via WhatsApp"
          >
            <WhatsAppIcon />
            <span>Hubungi via WhatsApp</span>
          </a>
          <button
            className={`navbar__toggle ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-controls="primary-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => {
              setSearchOpen(false);
              setMenuOpen((current) => !current);
            }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
