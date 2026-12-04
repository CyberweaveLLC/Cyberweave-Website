
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [headerHidden, setHeaderHidden] = useState(false);

useEffect(() => {
  let lastScrollY = Math.max(0, window.scrollY);

  const handleScroll = () => {
    const currentScrollY = Math.max(0, window.scrollY);

    if (currentScrollY <= 0 || menuOpen) {
      setHeaderHidden(false);
    } else if (currentScrollY > lastScrollY) {
      setHeaderHidden(true);
    } else if (currentScrollY < lastScrollY) {
      setHeaderHidden(false);
    }

    lastScrollY = currentScrollY;
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, [menuOpen]);

  const [lightMode, setLightMode] = useState(
  () => localStorage.getItem("cyberweave-theme") === "light"
);

useEffect(() => {
  document.documentElement.setAttribute(
    "data-theme",
    lightMode ? "light" : "dark"
  );

  localStorage.setItem(
    "cyberweave-theme",
    lightMode ? "light" : "dark"
  );
}, [lightMode]);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
  if (!menuOpen) return;

  const handleOutsideClick = (event) => {
    if (
      !event.target.closest(".nav-links") &&
      !event.target.closest(".menu-toggle")
    ) {
      setMenuOpen(false);
    }
  };

  document.addEventListener("click", handleOutsideClick);

  return () => {
    document.removeEventListener("click", handleOutsideClick);
  };
}, [menuOpen]);

  return (
    <header className={`navbar${headerHidden && !menuOpen ? " navbar-hidden" : ""}`}>
      <Link
        to="/"
        className="logo"
        aria-label="Cyberweave home"
        onClick={closeMenu}
      >
        <img
          src="/images/logo/Cyberweave%20Logo%20Straight%20TRANS.png"
          alt="Cyberweave"
        />
      </Link>

      <nav className={`nav-links${menuOpen ? " open" : ""}`}>

        <Link to="/#projects" onClick={closeMenu}>
          
        </Link>

        <Link to="/#about" onClick={closeMenu}>
          
        </Link>

        <Link
          to="/contact"
          className="mobile-get-started"
          onClick={closeMenu}
        >
          Get Started
        </Link>

        <Link
          to="/scam-awareness"
          className="nav-scam-awareness"
          onClick={closeMenu}
        >
          Scam Awareness
        </Link>

        <button
          type="button"
          className="theme-toggle"
          role="switch"
          aria-checked={lightMode}
          onClick={() => setLightMode(!lightMode)}
        >
          <span>Light Mode</span>

          <span className={`theme-switch${lightMode ? " active" : ""}`}>
            <span className="theme-switch-knob" />
          </span>
        </button>
      </nav>

      <div className="nav-actions">
        <Link to="/contact" className="nav-button" onClick={closeMenu}>
          Get Started
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
