import { Link } from 'react-router-dom';
import { BAKERY_IMAGES } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { BrandEmblem } from './BrandEmblem';
import { Reveal, RichHeading } from './Reveal';

export function AboutPreview() {
  const { t } = useLanguage();

  return (
    <section className="about-preview-split">
      <div className="about-preview-red">
        <Reveal>
          <RichHeading
            pre={t.home.aboutPre}
            script={t.home.aboutScript}
            post={t.home.aboutPost}
            scriptCrimson={false}
            style={{ color: '#ffffff' }}
          />
        </Reveal>

        <BrandEmblem size={84} light className="about-preview-emblem" />

        <Reveal delay={120} className="about-preview-bottom">
          <p className="body-md about-preview-body">{t.home.aboutBody}</p>
          <Link to="/about" className="btn-bakery btn-light">
            {t.home.aboutCta}
          </Link>
        </Reveal>
      </div>

      <div className="about-preview-media">
        <img
          src={BAKERY_IMAGES.aboutPreview}
          alt="Artizan Bakery artisan baking process"
          className="cover-img"
          loading="lazy"
        />
      </div>
    </section>
  );
}
