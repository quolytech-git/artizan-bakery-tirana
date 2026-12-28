import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { CATEGORIES, MENU_PRODUCTS } from '../data/bakeryData';
import { useLanguage, useOrder } from '../hooks/useAppContexts';
import { MarqueeTicker } from '../components/MarqueeTicker';
import { ProductCard } from '../components/ProductCard';
import { FinalCTA } from '../components/FinalCTA';
import { Reveal, RichHeading } from '../components/Reveal';
import '../components/HomeSections.css';
import './MenuPages.css';

const INITIAL_LIMIT = 9;

export function MenuPage() {
  const { lang, t } = useLanguage();
  const { openDrawer } = useOrder();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const handleCategoryChange = (catId) => {
    setShowAll(false);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_PRODUCTS.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${item.name.en} ${item.name.sq} ${item.shortDesc.en} ${item.shortDesc.sq}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const visibleProducts =
    activeCategory === 'all' && !searchQuery && !showAll
      ? filteredProducts.slice(0, INITIAL_LIMIT)
      : filteredProducts;

  const hasMore = activeCategory === 'all' && !searchQuery && !showAll && filteredProducts.length > INITIAL_LIMIT;

  return (
    <main className="page-fade-in">
      {/* Menu Hero */}
      <section className="section-pad bg-cream menu-hero-section">
        <div className="menu-hero-inner">
          <Reveal>
            <RichHeading
              as="h1"
              pre={t.menuPage.heroPre}
              script={t.menuPage.heroScript}
              post={t.menuPage.heroPost}
            />
          </Reveal>
          <Reveal delay={80}>
            <p className="body-lg menu-hero-body">{t.menuPage.heroBody}</p>
          </Reveal>
          <Reveal delay={140}>
            <a href="#menu-grid" className="btn-bakery btn-primary">
              {t.menuPage.heroCta}
            </a>
          </Reveal>
        </div>
      </section>

      <MarqueeTicker text={t.menuPage.marquee} />

      {/* Product Grid & Filters */}
      <section id="menu-grid" className="section-pad bg-ink text-white">
        <div className="section-inner">
          <div className="menu-controls-head">
            <Reveal>
              <RichHeading
                pre={t.menuPage.filterPre}
                script={t.menuPage.filterScript}
                post={t.menuPage.filterPost}
                style={{ color: '#ffffff' }}
              />
            </Reveal>

            <Reveal delay={80} className="menu-filter-bar">
              <div className="menu-category-tabs" role="tablist" aria-label="Menu categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'all'}
                  className={`menu-tab label-caps ${activeCategory === 'all' ? 'is-active' : ''}`}
                  onClick={() => handleCategoryChange('all')}
                >
                  {t.menuPage.allTab} ({MENU_PRODUCTS.length})
                </button>
                {CATEGORIES.map((cat) => {
                  const count = MENU_PRODUCTS.filter((p) => p.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat.id}
                      className={`menu-tab label-caps ${activeCategory === cat.id ? 'is-active' : ''}`}
                      onClick={() => handleCategoryChange(cat.id)}
                    >
                      {cat.title[lang]} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="menu-search-wrap">
                <Search size={16} className="menu-search-icon" aria-hidden="true" />
                <input
                  type="search"
                  className="menu-search-input"
                  placeholder={t.menuPage.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label={t.menuPage.searchPlaceholder}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="menu-search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </Reveal>
          </div>

          <Reveal className="menu-grid-heading-wrap">
            <RichHeading
              as="h3"
              className="heading-lg"
              pre={t.menuPage.gridPre}
              script={t.menuPage.gridScript}
              post={t.menuPage.gridPost}
              style={{ color: '#ffffff' }}
            />
          </Reveal>

          {visibleProducts.length === 0 ? (
            <div className="menu-empty-box">
              <p className="body-lg">{t.menuPage.emptySearch}</p>
              <button
                type="button"
                className="btn-bakery btn-light"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('all');
                }}
              >
                {t.menuPage.allTab}
              </button>
            </div>
          ) : (
            <div className="cards-grid-3">
              {visibleProducts.map((product, idx) => (
                <Reveal key={product.slug} delay={(idx % 3) * 60}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          )}

          <div className="menu-load-more-area">
            {hasMore ? (
              <button
                type="button"
                className="btn-bakery btn-light"
                onClick={() => setShowAll(true)}
              >
                {t.menuPage.loadMore}
              </button>
            ) : (
              <p className="eyebrow-caps menu-showing-label">{t.menuPage.showingAll}</p>
            )}

            <div className="menu-custom-note">
              <h4 className="heading-sm menu-note-title">{t.menuPage.noteHeading}</h4>
              <p className="body-sm menu-note-body">{t.menuPage.noteBody}</p>
              <Link to="/custom-cakes" className="eyebrow-caps menu-note-link">
                {t.nav.customCakes} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA
        pre={t.menuPage.ctaPre}
        script={t.menuPage.ctaScript}
        post={t.menuPage.ctaPost}
        body={t.menuPage.ctaBody}
        buttonText={t.menuPage.ctaBtn}
        onButtonClick={openDrawer}
      />
    </main>
  );
}
