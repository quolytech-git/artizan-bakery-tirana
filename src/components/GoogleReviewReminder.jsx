import { useState } from 'react';
import { Star, X } from 'lucide-react';
import { useLanguage, useReviews } from '../hooks/useAppContexts';
import { GoogleMark } from './TestimonialsSection';
import './GoogleReviews.css';

export function GoogleReviewReminder() {
  const { t } = useLanguage();
  const {
    modalOpen,
    reminderVisible,
    dismissReminder,
    openReviewsModal,
  } = useReviews();
  const [hoverStar, setHoverStar] = useState(0);

  if (modalOpen) return null;

  if (!reminderVisible) {
    return (
      <button
        type="button"
        className="greview-floating-launcher"
        onClick={() => openReviewsModal('list')}
        aria-label={t.reviews.reminderBadge}
      >
        <GoogleMark size={16} />
        <span className="greview-launcher-score">4.9</span>
        <Star size={13} fill="#e5a01d" stroke="#e5a01d" />
      </button>
    );
  }

  return (
    <aside
      className="greview-reminder-card"
      role="dialog"
      aria-label={t.reviews.reminderTitle}
    >
      <div className="greview-reminder-accent" aria-hidden="true" />
      <button
        type="button"
        className="greview-reminder-close"
        onClick={dismissReminder}
        aria-label="Dismiss reminder"
      >
        <X size={15} />
      </button>

      <div className="greview-reminder-top">
        <div className="greview-reminder-badge">
          <GoogleMark size={15} />
          <span className="eyebrow-caps">{t.reviews.reminderBadge}</span>
        </div>
      </div>

      <h3 className="heading-sm greview-reminder-title">{t.reviews.reminderTitle}</h3>
      <p className="body-sm greview-reminder-body">{t.reviews.reminderBody}</p>

      <div className="greview-reminder-stars" aria-label={t.reviews.yourRating}>
        {[1, 2, 3, 4, 5].map((starVal) => (
          <button
            key={starVal}
            type="button"
            className="greview-reminder-star-btn"
            onMouseEnter={() => setHoverStar(starVal)}
            onMouseLeave={() => setHoverStar(0)}
            onClick={() => openReviewsModal('write', starVal)}
            aria-label={`Rate ${starVal} stars on Google`}
          >
            <Star
              size={20}
              fill={starVal <= hoverStar ? '#e5a01d' : 'rgba(229, 160, 29, 0.22)'}
              stroke="#e5a01d"
            />
          </button>
        ))}
      </div>

      <div className="greview-reminder-actions">
        <button
          type="button"
          className="btn-bakery btn-primary greview-reminder-cta"
          onClick={() => openReviewsModal('write', 5)}
        >
          {t.reviews.reminderCta}
        </button>
        <button
          type="button"
          className="greview-reminder-later label-caps"
          onClick={dismissReminder}
        >
          {t.reviews.reminderLater}
        </button>
      </div>
    </aside>
  );
}
