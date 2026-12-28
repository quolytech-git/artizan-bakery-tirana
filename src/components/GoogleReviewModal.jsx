import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Star, ExternalLink, CheckCircle2, Send } from 'lucide-react';
import { MENU_PRODUCTS } from '../data/bakeryData';
import { useLanguage, useReviews } from '../hooks/useAppContexts';
import { GoogleMark } from './TestimonialsSection';
import { RichHeading } from './Reveal';
import './GoogleReviews.css';

const RATING_BARS = [
  { stars: 5, pct: 92 },
  { stars: 4, pct: 6 },
  { stars: 3, pct: 2 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];

export function GoogleReviewModal() {
  const { lang, t } = useLanguage();
  const {
    reviews,
    totalGoogleCount,
    modalOpen,
    modalTab,
    setModalTab,
    preselectedRating,
    closeReviewsModal,
    addReview,
  } = useReviews();

  const [rating, setRating] = useState(preselectedRating || 5);
  const [hoverRating, setHoverRating] = useState(0);
  const [author, setAuthor] = useState('');
  const [favoriteSlug, setFavoriteSlug] = useState('butter-croissant');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setRating(preselectedRating || 5);
  }, [preselectedRating, modalOpen]);

  if (!modalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    addReview({ author, rating, comment, favoriteSlug });
    setSubmitted(true);
    setAuthor('');
    setComment('');
  };

  const handleClose = () => {
    setSubmitted(false);
    closeReviewsModal();
  };

  return (
    <div className="greview-backdrop" onClick={handleClose} role="presentation">
      <div
        className="greview-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t.reviews.modalKicker}
      >
        <div className="greview-modal-header">
          <div className="greview-brand-row">
            <div className="greview-google-chip">
              <GoogleMark size={18} />
              <span className="eyebrow-caps">{t.reviews.modalKicker}</span>
            </div>
            <RichHeading
              as="h2"
              className="heading-lg"
              pre={t.reviews.modalTitlePre}
              script={t.reviews.modalTitleScript}
              post={t.reviews.modalTitlePost}
            />
          </div>

          <button type="button" className="greview-close-btn" onClick={handleClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {/* Rating Summary Banner */}
        <div className="greview-summary-banner">
          <div className="greview-score-block">
            <span className="greview-big-score">4.9</span>
            <div className="greview-stars-meta">
              <div className="stars-row" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} size={15} fill="#e5a01d" stroke="#e5a01d" />
                ))}
              </div>
              <span className="body-sm greview-count-text">
                {totalGoogleCount}+ {lang === 'sq' ? 'vlerësime në Google' : 'Google Reviews'}
              </span>
            </div>
          </div>

          <div className="greview-bars">
            {RATING_BARS.map((bar) => (
              <div key={bar.stars} className="greview-bar-row">
                <span className="greview-bar-label">{bar.stars}★</span>
                <div className="greview-bar-track">
                  <div className="greview-bar-fill" style={{ width: `${bar.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="greview-tabs">
          <button
            type="button"
            className={`greview-tab label-caps ${modalTab === 'list' ? 'is-active' : ''}`}
            onClick={() => {
              setSubmitted(false);
              setModalTab('list');
            }}
          >
            {t.reviews.tabAll} ({reviews.length})
          </button>
          <button
            type="button"
            className={`greview-tab label-caps ${modalTab === 'write' ? 'is-active' : ''}`}
            onClick={() => setModalTab('write')}
          >
            {t.reviews.tabWrite}
          </button>
        </div>

        {/* Content */}
        <div className="greview-modal-body">
          {modalTab === 'list' ? (
            <div className="greview-list-stack">
              {reviews.map((rev) => (
                <article key={rev.id} className="greview-item-card">
                  <div className="greview-item-top">
                    <div className="greview-avatar" aria-hidden="true">
                      {rev.author.charAt(0).toUpperCase()}
                    </div>
                    <div className="greview-author-meta">
                      <div className="greview-author-name-row">
                        <strong className="greview-author-name">{rev.author}</strong>
                        <span className="greview-verified-pill">
                          <GoogleMark size={12} />
                          <span>Google</span>
                        </span>
                      </div>
                      <div className="greview-item-stars-row">
                        <div className="stars-row">
                          {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                            <Star key={i} size={13} fill="#e5a01d" stroke="#e5a01d" />
                          ))}
                        </div>
                        <span className="greview-date">{rev.date}</span>
                      </div>
                    </div>
                  </div>

                  <p className="body-md greview-item-quote">
                    {typeof rev.quote === 'string' ? rev.quote : rev.quote[lang]}
                  </p>

                  {rev.favorite && (
                    <Link
                      to={`/menu/${rev.favoriteSlug || 'butter-croissant'}`}
                      className="eyebrow-caps greview-fav-link"
                      onClick={handleClose}
                    >
                      ♥ {rev.favorite?.[lang] || rev.favorite}
                    </Link>
                  )}
                </article>
              ))}

              <div className="greview-list-footer">
                <a
                  href={t.brand.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bakery btn-outline-dark"
                >
                  <GoogleMark size={15} />
                  <span>{t.reviews.openGoogleMaps}</span>
                  <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  className="btn-bakery btn-primary"
                  onClick={() => setModalTab('write')}
                >
                  {t.reviews.tabWrite}
                </button>
              </div>
            </div>
          ) : submitted ? (
            <div className="greview-success-box">
              <CheckCircle2 size={46} className="greview-success-icon" />
              <h3 className="heading-md">{t.reviews.thankYouTitle}</h3>
              <p className="body-md greview-success-text">{t.reviews.thankYouBody}</p>
              <div className="greview-success-actions">
                <a
                  href={t.brand.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bakery btn-primary"
                >
                  <GoogleMark size={15} />
                  <span>{t.reviews.openGoogleMaps}</span>
                  <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  className="btn-bakery btn-dark"
                  onClick={() => {
                    setSubmitted(false);
                    setModalTab('list');
                  }}
                >
                  {t.reviews.tabAll}
                </button>
              </div>
            </div>
          ) : (
            <form className="greview-form" onSubmit={handleSubmit}>
              <div className="greview-field">
                <label className="eyebrow-caps">{t.reviews.yourRating}</label>
                <div className="greview-star-picker">
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const active = starVal <= (hoverRating || rating);
                    return (
                      <button
                        key={starVal}
                        type="button"
                        className={`greview-star-btn ${active ? 'is-active' : ''}`}
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(starVal)}
                        aria-label={`${starVal} stars`}
                      >
                        <Star
                          size={28}
                          fill={active ? '#e5a01d' : 'transparent'}
                          stroke={active ? '#e5a01d' : '#b5aea4'}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="greview-field-row">
                <div className="greview-field">
                  <label htmlFor="greview-name" className="eyebrow-caps">
                    {t.reviews.yourName}
                  </label>
                  <input
                    id="greview-name"
                    type="text"
                    required
                    className="greview-input"
                    placeholder={t.reviews.namePlaceholder}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                  />
                </div>

                <div className="greview-field">
                  <label htmlFor="greview-fav" className="eyebrow-caps">
                    {t.reviews.favoriteItem}
                  </label>
                  <select
                    id="greview-fav"
                    className="greview-input"
                    value={favoriteSlug}
                    onChange={(e) => setFavoriteSlug(e.target.value)}
                  >
                    {MENU_PRODUCTS.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="greview-field">
                <label htmlFor="greview-comment" className="eyebrow-caps">
                  {t.reviews.yourComment}
                </label>
                <textarea
                  id="greview-comment"
                  rows={4}
                  required
                  className="greview-input greview-textarea"
                  placeholder={t.reviews.commentPlaceholder}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>

              <div className="greview-form-actions">
                <a
                  href={t.brand.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bakery btn-outline-dark"
                >
                  <GoogleMark size={15} />
                  <span>{t.reviews.openGoogleMaps}</span>
                  <ExternalLink size={14} />
                </a>
                <button type="submit" className="btn-bakery btn-primary">
                  <Send size={14} />
                  <span>{t.reviews.submitReview}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
