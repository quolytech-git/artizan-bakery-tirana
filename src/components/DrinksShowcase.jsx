import { Link } from 'react-router-dom';
import { MENU_PRODUCTS } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';

const DRINK_SLUGS = ['espresso', 'flat-white', 'matcha-latte', 'iced-caramel-latte'];

export function DrinksShowcase() {
  const { lang, t } = useLanguage();
  const drinks = DRINK_SLUGS.map((slug) => MENU_PRODUCTS.find((p) => p.slug === slug)).filter(Boolean);

  return (
    <section className="section-pad bg-ink text-white">
      <div className="section-inner">
        <Reveal className="section-header-row">
          <div className="section-title-cap">
            <RichHeading
              pre={t.home.drinksPre}
              script={t.home.drinksScript}
              post={t.home.drinksPost}
              style={{ color: '#ffffff' }}
            />
          </div>
          <Link to="/menu?category=coffee" className="btn-bakery btn-light">
            {t.home.drinksCta}
          </Link>
        </Reveal>

        <div className="drinks-grid">
          {drinks.map((drink, idx) => (
            <Reveal key={drink.slug} delay={idx * 70}>
              <Link to={`/menu/${drink.slug}`} className="drink-card">
                <div className="drink-card-thumb-wrap">
                  <img
                    src={drink.images[0]}
                    alt={drink.name[lang]}
                    className="cover-img hover-zoom-img"
                    loading="lazy"
                  />
                </div>
                <div className="drink-card-body">
                  <div className="drink-card-top">
                    <h4 className="heading-sm drink-card-name">{drink.name[lang]}</h4>
                    <span className="drink-card-price">€{drink.price.toFixed(2)}</span>
                  </div>
                  <p className="body-sm drink-card-desc">{drink.shortDesc[lang]}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
