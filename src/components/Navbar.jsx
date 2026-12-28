import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingBag, Globe } from 'lucide-react';
import { useLanguage, useOrder } from '../hooks/useAppContexts';
import { BrandEmblem } from './BrandEmblem';
import './Navbar.css';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { totalCount, openDrawer } = useOrder();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navClass = ({ isActive }) =>
    `nav-link ${isActive ? 'is-active' : ''}`.trim();

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${mobileOpen ? 'is-open' : ''}`}>
      <div className="site-header-bar">
        {/* Desktop Left Links */}
        <nav className="nav-group nav-left" aria-label="Primary Navigation Left">
          <NavLink to="/" end className={navClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/about" className={navClass}>
            {t.nav.about}
          </NavLink>
          <NavLink to="/menu" className={navClass}>
            {t.nav.menu}
          </NavLink>
        </nav>

        {/* Brand Wordmark */}
        <Link to="/" className="nav-logo" aria-label={t.brand.name}>
          <BrandEmblem size={24} className="nav-logo-emblem" />
          <span className="nav-logo-text">{t.brand.name}</span>
        </Link>

        {/* Desktop Right Links & Actions */}
        <div className="nav-group nav-right">
          <NavLink to="/our-team" className={navClass}>
            {t.nav.team}
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            {t.nav.contact}
          </NavLink>

          <div className="lang-switcher" role="group" aria-label="Language switcher">
            <Globe size={13} className="lang-icon" aria-hidden="true" />
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'sq' ? 'is-active' : ''}`}
              onClick={() => setLang('sq')}
              aria-pressed={lang === 'sq'}
            >
              SQ
            </button>
          </div>

          <button
            type="button"
            className="btn-bakery btn-primary nav-order-btn"
            onClick={openDrawer}
          >
            <ShoppingBag size={14} aria-hidden="true" />
            <span>{t.nav.orderNow}</span>
            {totalCount > 0 && <span className="nav-bag-badge">{totalCount}</span>}
          </button>
        </div>

        {/* Mobile Actions + Hamburger */}
        <div className="nav-mobile-actions">
          <button
            type="button"
            className="mobile-lang-pill"
            onClick={() => setLang(lang === 'en' ? 'sq' : 'en')}
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'SQ' : 'EN'}
          </button>

          <button
            type="button"
            className="mobile-bag-btn"
            onClick={openDrawer}
            aria-label={t.nav.bag}
          >
            <ShoppingBag size={18} />
            {totalCount > 0 && <span className="mobile-bag-badge">{totalCount}</span>}
          </button>

          <button
            type="button"
            className={`menu-toggle ${mobileOpen ? 'is-open' : ''}`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            <span className="menu-toggle-bar bar-top" />
            <span className="menu-toggle-bar bar-bottom" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        <nav className="mobile-drawer-links" aria-label="Mobile Navigation">
          <NavLink to="/" end className={navClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/about" className={navClass}>
            {t.nav.about}
          </NavLink>
          <NavLink to="/menu" className={navClass}>
            {t.nav.menu}
          </NavLink>
          <NavLink to="/our-team" className={navClass}>
            {t.nav.team}
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            {t.nav.contact}
          </NavLink>

          <div className="mobile-drawer-footer">
            <div className="lang-switcher mobile-lang-full">
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
                onClick={() => setLang('en')}
              >
                English (EN)
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'sq' ? 'is-active' : ''}`}
                onClick={() => setLang('sq')}
              >
                Shqip (SQ)
              </button>
            </div>

            <button
              type="button"
              className="btn-bakery btn-primary mobile-order-btn"
              onClick={() => {
                setMobileOpen(false);
                openDrawer();
              }}
            >
              <ShoppingBag size={15} />
              <span>{t.nav.orderNow}</span>
              {totalCount > 0 && <span className="nav-bag-badge">{totalCount}</span>}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
