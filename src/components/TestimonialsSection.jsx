import { Star, MessageSquarePlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INITIAL_TESTIMONIALS } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';

export function GoogleMark({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.04 21.18 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.03 14.04A7.19 7.19 0 0 1 4.65 12c0-.71.13-1.4.38-2.04V6.82H1.03A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.03 5.18l4-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.07 1.19 15.29 0 12 0 7.21 0 3.04 2.82 1.03 6.82l4 3.14c.98-2.94 3.73-5.21 6.97-5.21Z"
      />
    </svg>
  );
}

export function TestimonialsSection({ reviews = INITIAL_TESTIMONIALS, onOpenReviews }) {
  const { lang, t } = useLanguage();
  const visibleReviews = reviews.slice(0, 3);

  return (
    <section id="reviews" className="section-pad bg-cream">
      <div className="section-inner">
        <Reveal className="section-header-row">
          <div className="section-title-cap">
            <RichHeading
              pre={t.home.testimonialsPre}
              script={t.home.testimonialsScript}
              post={t.home.testimonialsPost}
            />
          </div>

          <div className="google-summary-pill">
            <div className="google-summary-left">
              <GoogleMark size={20} />
              <div>
                <div className="google-summary-stars-row">
                  <span className="google-summary-score">4.9</span>
                  <div className="stars-row" aria-label="4.9 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={13} fill="#e5a01d" stroke="#e5a01d" />
                    ))}
                  </div>
                </div>
                <p className="google-summary-sub">{t.home.googleBadgeTitle}</p>
              </div>
            </div>
            <div className="google-summary-actions">
              {onOpenReviews && (
                <>
                  <button
                    type="button"
                    className="btn-bakery btn-outline-dark google-action-sm"
                    onClick={() => onOpenReviews('list')}
                  >
                    {t.home.allReviewsBtn}
                  </button>
                  <button
                    type="button"
                    className="btn-bakery btn-primary google-action-sm"
                    onClick={() => onOpenReviews('write')}
                  >
                    <MessageSquarePlus size={14} />
                    <span>{t.home.leaveReviewBtn}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </Reveal>

        <div className="cards-grid-3">
          {visibleReviews.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 80}>
              <article className="testimonial-card">
                <div className="testimonial-photo-wrap">
                  <img
                    src={item.image || INITIAL_TESTIMONIALS[idx % INITIAL_TESTIMONIALS.length].image}
                    alt={item.favorite?.[lang] || item.author}
                    className="cover-img hover-zoom-img"
                    loading="lazy"
                  />
                  <span className="testimonial-google-tag">
                    <GoogleMark size={13} />
                    <span>Google</span>
                  </span>
                </div>

                <div className="testimonial-body">
                  <div className="stars-row" aria-label={`${item.rating || 5} stars`}>
                    {Array.from({ length: item.rating || 5 }).map((_, sIdx) => (
                      <Star key={sIdx} size={14} fill="#e5a01d" stroke="#e5a01d" />
                    ))}
                  </div>
                  <p className="body-lg testimonial-quote">
                    {typeof item.quote === 'string' ? item.quote : item.quote[lang]}
                  </p>
                  <div className="testimonial-author-row">
                    <span className="testimonial-author">{item.author}</span>
                    {item.favoriteSlug ? (
                      <Link to={`/menu/${item.favoriteSlug}`} className="eyebrow-caps testimonial-fav">
                        {item.favorite?.[lang] || item.favorite}
                      </Link>
                    ) : (
                      <span className="eyebrow-caps testimonial-fav">
                        {item.favorite?.[lang] || item.favorite || 'Artizan Bakery'}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
