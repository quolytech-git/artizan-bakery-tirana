import { Link } from 'react-router-dom';
import { BAKERY_IMAGES } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';

export function SupportHighlight() {
  const { t } = useLanguage();

  return (
    <section className="section-pad bg-cream">
      <div className="section-inner">
        <div className="support-row">
          <Reveal className="support-image-box">
            <img
              src={BAKERY_IMAGES.supportHighlight}
              alt="Fresh espresso poured at Artizan Bakery"
              className="cover-img hover-zoom-img"
              loading="lazy"
            />
          </Reveal>

          <Reveal delay={100} className="support-text-box">
            <RichHeading
              pre={t.home.supportPre}
              script={t.home.supportScript}
              post={t.home.supportPost}
            />
            <p className="body-md text-espresso">{t.home.supportBody}</p>
            <Link to="/contact" className="btn-bakery btn-dark">
              {t.home.supportCta}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
