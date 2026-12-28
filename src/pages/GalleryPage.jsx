import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { LOOKBOOK_GALLERY } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { FinalCTA } from '../components/FinalCTA';
import { Reveal, RichHeading } from '../components/Reveal';
import '../components/HomeSections.css';
import '../components/HomeSectionsExtended.css';
import './Subpages.css';
import './CreativePages.css';

export function GalleryPage() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);

  const tabs = [
    { id: 'all', label: t.galleryPage.filterAll },
    { id: 'oven', label: t.galleryPage.filterOven },
    { id: 'coffee', label: t.galleryPage.filterCoffee },
    { id: 'cakes', label: t.galleryPage.filterCakes },
    { id: 'space', label: t.galleryPage.filterSpace },
  ];

  const visibleItems =
    filter === 'all'
      ? LOOKBOOK_GALLERY
      : LOOKBOOK_GALLERY.filter((item) => item.category === filter);

  return (
    <main className="page-fade-in">
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <div className="subhero-stack">
            <Reveal>
              <RichHeading
                as="h1"
                pre={t.galleryPage.heroPre}
                script={t.galleryPage.heroScript}
                post={t.galleryPage.heroPost}
              />
            </Reveal>
            <Reveal delay={80}>
              <p className="body-lg subhero-intro-text">{t.galleryPage.heroBody}</p>
            </Reveal>
          </div>

          <Reveal delay={110} className="lookbook-filters" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`lookbook-tab label-caps ${filter === tab.id ? 'is-active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </Reveal>

          <div className="lookbook-grid">
            {visibleItems.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 60}>
                <button
                  type="button"
                  className="lookbook-card"
                  onClick={() => setLightboxItem(item)}
                >
                  <img
                    src={item.image}
                    alt={item.title[lang]}
                    className="gallery-card-img hover-zoom-img"
                    loading="lazy"
                  />
                  <div className="gallery-card-shade" aria-hidden="true" />
                  <div className="gallery-card-text">
                    <span className="eyebrow-caps gallery-card-title">{item.title[lang]}</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          className="gallery-lightbox"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title[lang]}
        >
          <div className="gallery-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setLightboxItem(null)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title[lang]}
              className="gallery-lightbox-img"
            />
            <div className="lookbook-lightbox-footer">
              <p className="eyebrow-caps gallery-lightbox-caption" style={{ padding: 0 }}>
                {lightboxItem.title[lang]}
              </p>
              {lightboxItem.slug && (
                <Link
                  to={`/menu/${lightboxItem.slug}`}
                  className="btn-bakery btn-primary"
                  style={{ height: 38, padding: '0 16px' }}
                  onClick={() => setLightboxItem(null)}
                >
                  {t.galleryPage.viewTreat}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      <FinalCTA />
    </main>
  );
}
