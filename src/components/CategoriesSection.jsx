import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';

export function CategoriesSection() {
  const { lang, t } = useLanguage();

  return (
    <section className="section-pad bg-cream">
      <div className="section-inner">
        <Reveal className="section-header-row">
          <div className="section-title-cap">
            <RichHeading
              pre={t.home.categoriesPre}
              script={t.home.categoriesScript}
              post={t.home.categoriesPost}
            />
          </div>
          <Link to="/menu" className="btn-bakery btn-dark">
            {t.home.categoriesCta}
          </Link>
        </Reveal>

        <div className="cards-grid-3">
          {CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 90}>
              <Link to={`/menu?category=${cat.id}`} className="category-card">
                <img
                  src={cat.image}
                  alt={cat.title[lang]}
                  className="category-card-img hover-zoom-img"
                  loading="lazy"
                />
                <div className="category-card-shade" aria-hidden="true" />
                <div className="category-card-text">
                  <h3 className="heading-lg category-card-title">{cat.title[lang]}</h3>
                  <p className="body-sm category-card-desc">{cat.description[lang]}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
