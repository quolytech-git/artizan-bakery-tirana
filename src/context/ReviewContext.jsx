import { useEffect, useState } from 'react';
import {
  EXTRA_GOOGLE_REVIEWS,
  INITIAL_TESTIMONIALS,
  MENU_PRODUCTS,
} from '../data/bakeryData';
import { ReviewContext } from './reviewContextObj';

const USER_REVIEWS_KEY = 'artizan_bakery_user_reviews';
const REMINDER_DISMISSED_KEY = 'artizan_bakery_review_reminder_snoozed';

export function ReviewProvider({ children }) {
  const [userReviews, setUserReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_REVIEWS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState('list');
  const [preselectedRating, setPreselectedRating] = useState(5);

  const [reminderVisible, setReminderVisible] = useState(false);
  const [reminderDismissed, setReminderDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(REMINDER_DISMISSED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(USER_REVIEWS_KEY, JSON.stringify(userReviews));
    } catch {
      // ignore storage errors
    }
  }, [userReviews]);

  useEffect(() => {
    if (reminderDismissed) return undefined;
    const timer = setTimeout(() => {
      setReminderVisible(true);
    }, 6500);
    return () => clearTimeout(timer);
  }, [reminderDismissed]);

  const allReviews = [...userReviews, ...INITIAL_TESTIMONIALS, ...EXTRA_GOOGLE_REVIEWS];

  const openReviewsModal = (tab = 'list', rating = 5) => {
    setModalTab(tab);
    setPreselectedRating(rating);
    setModalOpen(true);
    setReminderVisible(false);
  };

  const closeReviewsModal = () => setModalOpen(false);

  const dismissReminder = () => {
    setReminderVisible(false);
    setReminderDismissed(true);
    try {
      sessionStorage.setItem(REMINDER_DISMISSED_KEY, 'true');
    } catch {
      // ignore storage errors
    }
  };

  const addReview = ({ author, rating, comment, favoriteSlug }) => {
    const matched = MENU_PRODUCTS.find((p) => p.slug === favoriteSlug);
    const newEntry = {
      id: `user-rev-${Date.now()}`,
      author: author.trim(),
      rating,
      date: 'Just now',
      favoriteSlug: matched?.slug || 'butter-croissant',
      favorite: matched ? matched.name : { en: 'Artizan Bakery', sq: 'Artizan Bakery' },
      image: matched?.images[0] || INITIAL_TESTIMONIALS[0].image,
      quote: `“${comment.trim()}”`,
      source: 'Google',
    };
    setUserReviews((prev) => [newEntry, ...prev]);
  };

  const totalGoogleCount = 342 + userReviews.length;

  return (
    <ReviewContext.Provider
      value={{
        reviews: allReviews,
        totalGoogleCount,
        modalOpen,
        modalTab,
        setModalTab,
        preselectedRating,
        openReviewsModal,
        closeReviewsModal,
        reminderVisible,
        dismissReminder,
        addReview,
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
}
