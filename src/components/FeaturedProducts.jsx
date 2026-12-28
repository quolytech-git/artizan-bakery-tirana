import { Link } from 'react-router-dom';
import { MENU_PRODUCTS } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';
import { ProductCard } from './ProductCard';

export function FeaturedProducts() {
  const { t } = useLanguage();
  const featured = MENU_PRODUCTS.filter((p) => p.featured);

  return (
    <section className="section-pad bg-ink text-white">
      <div className="section-inner">
        <Reveal className="section-header-row">
          <div className="section-title-cap">
            <RichHeading
              pre={t.home.featuredPre}
              script={t.home.featuredScript}
              post={t.home.featuredPost}
              style={{ color: '#ffffff' }}
            />
          </div>
          <Link to="/menu" className="btn-bakery btn-light">
            {t.home.featuredCta}
          </Link>
        </Reveal>

        <div className="cards-grid-3">
          {featured.map((product, idx) => (
            <Reveal key={product.slug} delay={idx * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
