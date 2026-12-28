import { Link } from 'react-router-dom';
import { BAKERY_IMAGES } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';

export function FeaturedFavorite() {
  const { t } = useLanguage();

  return (
    <section className="section-pad bg-white">
      <div className="section-inner">
        <Reveal className="favorite-intro-row">
          <div className="favorite-heading-col">
            <RichHeading
              pre={t.home.favoriteHeadingPre}
              script={t.home.favoriteHeadingScript}
              post={t.home.favoriteHeadingPost}
            />
          </div>
          <div className="favorite-text-col">
            <p className="body-md text-espresso">{t.home.favoriteBody}</p>
            <Link to="/about" className="btn-bakery btn-dark">
              {t.home.favoriteCta}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={100} className="favorite-image-frame">
          <img
            src={BAKERY_IMAGES.featuredFavorite}
            alt="Artizan Bakery freshly baked treats and coffee"
            className="cover-img hover-zoom-img"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
}
