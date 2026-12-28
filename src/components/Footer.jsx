import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Star } from 'lucide-react';
import { useLanguage, useReviews } from '../hooks/useAppContexts';
import { BrandEmblem } from './BrandEmblem';
import { RichHeading } from './Reveal';
import './Footer.css';

export function Footer() {
  const { t } = useLanguage();
  const { openReviewsModal } = useReviews();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        {/* Brand Row */}
        <div className="footer-brand-row">
          <div className="footer-tagline-col">
            <RichHeading
              as="h2"
              className="heading-xl"
              pre={t.footer.taglinePre}
              script={t.footer.taglineScript}
              post={t.footer.taglinePost}
              style={{ color: '#ffffff' }}
            />
          </div>

          <div className="footer-about-col">
            <BrandEmblem size={56} light />
            <p className="body-md footer-muted">{t.footer.description}</p>
          </div>
        </div>

        {/* 4 Columns */}
        <div className="footer-columns">
          <div className="footer-col">
            <h3 className="eyebrow-caps footer-col-title">{t.footer.quickLinks}</h3>
            <Link to="/" className="body-sm footer-link">
              {t.nav.home}
            </Link>
            <Link to="/about" className="body-sm footer-link">
              {t.nav.about}
            </Link>
            <Link to="/menu" className="body-sm footer-link">
              {t.nav.menu}
            </Link>
            <Link to="/custom-cakes" className="body-sm footer-link">
              {t.nav.customCakes}
            </Link>
            <Link to="/journal" className="body-sm footer-link">
              {t.nav.journal}
            </Link>
            <Link to="/gallery" className="body-sm footer-link">
              {t.nav.gallery}
            </Link>
            <Link to="/our-team" className="body-sm footer-link">
              {t.nav.team}
            </Link>
            <Link to="/contact" className="body-sm footer-link">
              {t.nav.contact}
            </Link>
            <button
              type="button"
              className="body-sm footer-review-btn"
              onClick={() => openReviewsModal('write')}
            >
              <Star size={12} fill="#e5a01d" stroke="#e5a01d" />
              <span>{t.footer.reviewFooterLink}</span>
            </button>
          </div>

          <div className="footer-col">
            <h3 className="eyebrow-caps footer-col-title">{t.footer.contact}</h3>
            <a href={`mailto:${t.brand.email}`} className="body-sm footer-link">
              {t.brand.email}
            </a>
            <a href={`tel:${t.brand.phone.replace(/\s+/g, '')}`} className="body-sm footer-link">
              {t.brand.phone}
            </a>
          </div>

          <div className="footer-col">
            <h3 className="eyebrow-caps footer-col-title">{t.footer.visit}</h3>
            <a
              href={t.brand.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="body-sm footer-link"
            >
              {t.brand.address}
            </a>

            <h3 className="eyebrow-caps footer-col-title footer-hours-heading">
              {t.footer.hours}
            </h3>
            <p className="body-sm footer-muted">{t.brand.weekdayHours}</p>
            <p className="body-sm footer-muted">{t.brand.weekendHours}</p>
          </div>

          <div className="footer-col">
            <h3 className="eyebrow-caps footer-col-title">{t.footer.newsletter}</h3>
            <p className="body-sm footer-muted">{t.footer.newsletterText}</p>

            {subscribed ? (
              <div className="footer-subscribed">
                <CheckCircle2 size={16} className="footer-subscribed-icon" />
                <span className="body-sm">{t.footer.subscribedMsg}</span>
              </div>
            ) : (
              <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  className="footer-email-input"
                  placeholder={t.footer.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label={t.footer.newsletter}
                />
                <button type="submit" className="btn-bakery btn-primary footer-subscribe-btn">
                  {t.footer.subscribe}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Giant Editorial Wordmark */}
        <div className="footer-wordmark-wrap" aria-hidden="true">
          <span className="footer-wordmark">
            Trinikum <span className="footer-wordmark-script">Tirana</span>
          </span>
        </div>

        {/* Copyright Row with Made by QuolyTech */}
        <div className="footer-bottom-row">
          <p className="body-sm footer-muted">{t.footer.copyright}</p>

          <p className="body-sm footer-quolytech">
            {t.footer.madeByPre}
            <a
              href="http://quolytech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-quolytech-link"
            >
              {t.footer.madeByBrand}
            </a>
          </p>

          <p className="body-sm footer-muted">{t.footer.signOff}</p>
        </div>
      </div>
    </footer>
  );
}
