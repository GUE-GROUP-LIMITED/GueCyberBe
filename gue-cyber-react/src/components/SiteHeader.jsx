import { useRef, useState } from "react";
import logo from "../assets/logo.png";
import "./SiteChrome.css";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  };

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" onKeyDown={handleKeyDown}>
        <a href="/" className="nav-logo nav-logo-image" aria-label="Gue Cyber home">
          <span className="logo-mark">
            <img src={logo} alt="" />
          </span>
          <span className="brand-name">Gue<span>Cyber</span></span>
        </a>

        <ul id="main-navigation" className={`nav-links${menuOpen ? " nav-links-open" : ""}`} onClick={() => setMenuOpen(false)}>
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/services#gueinsight">GueInsight</a></li>
          <li><a href="/services#nis2">NIS2</a></li>
        </ul>

        <a href="/contact" className="nav-cta">
          <span className="nav-cta-desktop">Discuss Your Project</span>
          <span className="nav-cta-mobile">Let's Talk</span>
        </a>
        <button ref={menuButton} type="button" className="nav-menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>
    </header>
  );
}
