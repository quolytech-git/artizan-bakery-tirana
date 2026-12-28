import { BAKERY_IMAGES } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';

export function CraftExperience() {
  const { t } = useLanguage();

  return (
    <section className="craft-section">
      <img
        src={BAKERY_IMAGES.craftExperience}
        alt="Artisan dough folding and baking preparation"
        className="craft-bg-img"
        loading="lazy"
      />
      <div className="craft-overlay" aria-hidden="true" />

      <div className="craft-content">
        <Reveal className="craft-text-box">
          <RichHeading
            pre={t.home.craftPre}
            script={t.home.craftScript}
            post={t.home.craftPost}
            style={{ color: '#ffffff' }}
          />
          <p className="body-lg craft-body">{t.home.craftBody}</p>
        </Reveal>
      </div>
    </section>
  );
}
