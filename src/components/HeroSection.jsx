import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BAKERY_IMAGES } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { RotatingStamp } from './RotatingStamp';

function ScriptOverlayLetter({ letter, variant = 'w' }) {
  return (
    <span className={`hero-script-slot hero-script-${variant}`}>
      <span className="hero-script-ghost" aria-hidden="true">
        {letter}
      </span>
      <span className="hero-script-glyph" aria-hidden="true">
        {letter}
      </span>
    </span>
  );
}

export function HeroSection() {
  const { t } = useLanguage();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 18, y: ny * 14 });
  };

  return (
    <section className="hero-section" onMouseMove={handleMouseMove}>
      <img
        src={BAKERY_IMAGES.heroBg}
        alt=""
        className="hero-bg-image"
        aria-hidden="true"
      />
      <div className="hero-cream-wash" aria-hidden="true" />

      <div className="hero-content">
        <Link to="/journal" className="hero-live-pill">
          <span className="hero-live-dot" aria-hidden="true" />
          <span>{t.home.liveOvenPill}</span>
        </Link>

        <div className="hero-headline-wrap">
          <h1 className="hero-heading">
            <span className="hero-line">
              {t.home.heroLine1Before}
              <ScriptOverlayLetter letter={t.home.heroLine1Script} variant="w" />
              {t.home.heroLine1After}
            </span>
            <span className="hero-line">
              {t.home.heroLine2Before}
              <ScriptOverlayLetter letter={t.home.heroLine2Script} variant="o" />
              {t.home.heroLine2After}
            </span>
          </h1>
        </div>

        <div className="hero-details-row">
          {/* Left Intro + CTA */}
          <div className="hero-intro">
            <p className="body-md hero-intro-text">{t.home.heroIntro}</p>
            <div className="hero-cta-wrap">
              <Link to="/menu" className="btn-bakery btn-primary">
                {t.home.heroCta}
              </Link>
            </div>
          </div>

          {/* Center Layered Floating Pastries */}
          <div className="hero-pastries" aria-hidden="true">
            <div
              className="hero-roll hero-roll-back"
              style={{
                transform: `translate3d(${parallax.x * -0.7}px, ${parallax.y * -0.7}px, 0)`,
              }}
            >
              <div className="hero-roll-shadow" />
              <img
                src={BAKERY_IMAGES.heroRollBack}
                alt="Glazed golden cinnamon roll"
                className="hero-roll-img float-slow"
              />
            </div>

            <div
              className="hero-roll hero-roll-front"
              style={{
                transform: `translate3d(${parallax.x * 1.1}px, ${parallax.y * 1.1}px, 0)`,
              }}
            >
              <div className="hero-roll-shadow hero-roll-shadow-front" />
              <img
                src={BAKERY_IMAGES.heroRollFront}
                alt="Close-up of a glossy cinnamon roll spiral"
                className="hero-roll-img float-delayed"
              />
            </div>
          </div>

          {/* Right Hand-Drawn Flourish + Rotating Stamp + Signature */}
          <div className="hero-signature">
            <RotatingStamp text={t.home.stampRing} size={94} className="hero-stamp-badge" />
            <div className="hero-flourish-wrap" aria-hidden="true">
              <svg viewBox="0 0 96 72" fill="none" className="hero-flourish-svg">
                <path
                  d="M6 18C16 5 37 4 44 17C51 31 34 43 25 34C16 25 34 10 53 17C72 24 75 43 88 62"
                  stroke="#0d0c0b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="1"
                  className="flourish-path"
                />
              </svg>
            </div>
            <p className="hero-signature-text">{t.home.heroSignature}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
