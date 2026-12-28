import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';

export function GallerySection({ compact = false }) {
  const { lang, t } = useLanguage();
  const [lightboxItem, setLightboxItem] = useState(null);
  const items = compact ? GALLERY_ITEMS.slice(0, 3) : GALLERY_ITEMS;

  return (
    <section className="section-pad bg-white">
      <div className="section-inner">
        <Reveal className="section-header-row">
          <div className="section-title-cap">
            <RichHeading
              pre={compact ? t.productDetail.galleryPre : t.home.galleryPre}
              script={compact ? t.productDetail.galleryScript : t.home.galleryScript}
              post={compact ? t.productDetail.galleryPost : t.home.galleryPost}
            />
          </div>
          {!compact && (
            <Link to="/gallery" className="btn-bakery btn-dark">
              {t.home.galleryFullBtn}
            </Link>
          )}
        </Reveal>

        <div className="gallery-grid">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 65}>
              <button
                type="button"
                className="gallery-card"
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
            <p className="eyebrow-caps gallery-lightbox-caption">{lightboxItem.title[lang]}</p>
          </div>
        </div>
      )}
    </section>
  );
}
