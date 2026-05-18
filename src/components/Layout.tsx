import { AnimatePresence, motion } from "framer-motion";
import { Instagram, MapPin, Menu as MenuIcon, X } from "lucide-react";
import type { PropsWithChildren } from "react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { images } from "../content/assets";
import { cafeInfo, footerLinks, navItems } from "../content/site";

export default function Layout({ children }: PropsWithChildren) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link className="brand" to="/" onClick={closeMenu} aria-label="88club">
            <span className="brand-logo-wrap">
              <img className="brand-logo" src={images.logo88club} alt="88club logo" />
            </span>
            <span className="brand-text">88club</span>
          </Link>

          <div className="nav-links">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <a className="header-cta" href={cafeInfo.mapsUrl} target="_blank" rel="noreferrer">
            <span>Buka Maps</span>
            <MapPin size={18} aria-hidden="true" />
          </a>

          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </nav>

        <AnimatePresence>
          {isOpen ? (
            <motion.nav
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={closeMenu}
                  className={({ isActive }) => `mobile-nav-link${isActive ? " active" : ""}`}
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                className="mobile-cta"
                href={cafeInfo.mapsUrl}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                Buka Maps
                <MapPin size={18} aria-hidden="true" />
              </a>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      <AnimatePresence mode="wait">{children}</AnimatePresence>

      <footer className="site-footer">
        <div>
          <span className="footer-brand">
            <img className="footer-logo" src={images.logo88club} alt="" aria-hidden="true" />
            {cafeInfo.name}
          </span>
          <p>
            Ngopi malam di {cafeInfo.area}. Buka {cafeInfo.open}, tutup Kamis.
          </p>
        </div>
        <div className="footer-links" aria-label="Footer links">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <p className="copyright">&copy; 2026 {cafeInfo.name}.</p>
      </footer>

      <nav className="quick-actions-bar" aria-label="Quick actions">
        <a href={cafeInfo.mapsUrl} target="_blank" rel="noreferrer">
          <MapPin size={18} aria-hidden="true" />
          <span>Maps</span>
        </a>
        <Link to="/menu">
          <MenuIcon size={18} aria-hidden="true" />
          <span>Menu</span>
        </Link>
        <a href={cafeInfo.instagramUrl} target="_blank" rel="noreferrer">
          <Instagram size={18} aria-hidden="true" />
          <span>Instagram</span>
        </a>
      </nav>
    </div>
  );
}
