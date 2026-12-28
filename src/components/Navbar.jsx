import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingBag, Globe, ChevronDown } from 'lucide-react';
import { useLanguage, useOrder } from '../hooks/useAppContexts';
import { BrandEmblem } from './BrandEmblem';
import './Navbar.css';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { totalCount, openDrawer } = useOrder();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const exploreRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setExploreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (exploreRef.current && !exploreRef.current.contains(e.target)) {
        setExploreOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navClass = ({ isActive }) =>
    `nav-link ${isActive ? 'is-active' : ''}`.trim();

  const isExploreActive = ['/custom-cakes', '/journal', '/gallery'].includes(pathname);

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

          <div
            ref={exploreRef}
            className={`nav-dropdown-wrap ${exploreOpen ? 'is-open' : ''}`}
          >
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger ${isExploreActive ? 'is-active' : ''}`}
              aria-expanded={exploreOpen}
              onClick={() => setExploreOpen((v) => !v)}
            >
              <span>{t.nav.more}</span>
              <ChevronDown size={13} className="nav-chevron" />
            </button>

            {exploreOpen && (
              <div className="nav-dropdown-menu" role="menu">
                <NavLink to="/custom-cakes" className="nav-dropdown-item" role="menuitem">
                  {t.nav.customCakes}
                </NavLink>
                <NavLink to="/journal" className="nav-dropdown-item" role="menuitem">
                  {t.nav.journal}
                </NavLink>
                <NavLink to="/gallery" className="nav-dropdown-item" role="menuitem">
                  {t.nav.gallery}
                </NavLink>
              </div>
            )}
          </div>
        </nav>

        {/* Brand Wordmark Crest Lockup */}
        <Link to="/" className="nav-logo" aria-label={t.brand.name}>
          <span className="nav-logo-badge">
            <BrandEmblem size={30} className="nav-logo-emblem" />
          </span>
          <span className="nav-logo-wordmark">
            <span className="nav-logo-main">Trinikum</span>
            <span className="nav-logo-script">Tirana</span>
          </span>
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
          <NavLink to="/custom-cakes" className={navClass}>
            {t.nav.customCakes}
          </NavLink>
          <NavLink to="/journal" className={navClass}>
            {t.nav.journal}
          </NavLink>
          <NavLink to="/gallery" className={navClass}>
            {t.nav.gallery}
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
