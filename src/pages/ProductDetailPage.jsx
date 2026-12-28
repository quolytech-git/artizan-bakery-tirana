import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, Star } from 'lucide-react';
import { CATEGORIES, MENU_PRODUCTS } from '../data/bakeryData';
import { useLanguage, useOrder, useReviews } from '../hooks/useAppContexts';
import { ProductCard } from '../components/ProductCard';
import { GallerySection } from '../components/GallerySection';
import { Reveal, RichHeading } from '../components/Reveal';
import '../components/HomeSections.css';
import '../components/HomeSectionsExtended.css';
import './MenuPages.css';

export function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const { addItem, openDrawer } = useOrder();
  const { openReviewsModal } = useReviews();

  const product = MENU_PRODUCTS.find((p) => p.slug === slug) || MENU_PRODUCTS[0];
  const categoryObj = CATEGORIES.find((c) => c.id === product.category);
  const relatedProducts = MENU_PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  ).slice(0, 3);
  const fallbackRelated =
    relatedProducts.length >= 3
      ? relatedProducts
      : MENU_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  const [imgChoice, setImgChoice] = useState({ slug: product.slug, url: product.images[0] });
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const selectedImg = imgChoice.slug === product.slug ? imgChoice.url : product.images[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.slug]);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      openDrawer();
    }, 450);
  };

  return (
    <main className="page-fade-in">
      {/* Product Overview */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <div className="pdetail-topbar">
            <button
              type="button"
              className="pdetail-back-btn label-caps"
              onClick={() => navigate('/menu')}
            >
              <ArrowLeft size={15} />
              <span>{t.productDetail.backToMenu}</span>
            </button>
            <p className="eyebrow-caps pdetail-kicker">{t.productDetail.kicker}</p>
          </div>

          <div className="pdetail-overview-grid">
            {/* Gallery Left */}
            <div className="pdetail-gallery-col">
              <div className="pdetail-main-photo">
                <img
                  src={selectedImg}
                  alt={product.name[lang]}
                  className="cover-img"
                />
              </div>

              <div className="pdetail-thumbs-row">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={imgUrl + idx}
                    type="button"
                    className={`pdetail-thumb-btn ${selectedImg === imgUrl ? 'is-active' : ''}`}
                    onClick={() => setImgChoice({ slug: product.slug, url: imgUrl })}
                    aria-label={`${product.name[lang]} view ${idx + 1}`}
                  >
                    <img src={imgUrl} alt="" className="cover-img" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info Right */}
            <div className="pdetail-info-col">
              <span className="eyebrow-caps pdetail-category">
                {categoryObj?.title[lang]}
              </span>

              <div className="pdetail-title-price">
                <h1 className="heading-xl">{product.name[lang]}</h1>
                <span className="pdetail-price">€{product.price.toFixed(2)}</span>
              </div>

              <p className="body-lg pdetail-intro">{product.fullIntro[lang]}</p>

              <div className="pdetail-meta-list">
                <div className="pdetail-meta-item">
                  <span className="eyebrow-caps pdetail-meta-label">
                    {t.productDetail.prepLabel}
                  </span>
                  <p className="body-sm">{product.availability[lang]}</p>
                </div>

                <div className="pdetail-meta-item">
                  <span className="eyebrow-caps pdetail-meta-label">
                    {t.productDetail.ratingLabel}
                  </span>
                  <div className="pdetail-rating-row">
                    <span className="pdetail-rating-val">
                      {product.rating.toFixed(1)}/5
                    </span>
                    <div className="stars-row" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} size={13} fill="#e5a01d" stroke="#e5a01d" />
                      ))}
                    </div>
                    <button
                      type="button"
                      className="pdetail-review-trigger"
                      onClick={() => openReviewsModal('list')}
                    >
                      {t.productDetail.ratingReadBtn}
                    </button>
                  </div>
                </div>

                <div className="pdetail-meta-item">
                  <span className="eyebrow-caps pdetail-meta-label">
                    {t.productDetail.allergenLabel}
                  </span>
                  <p className="body-sm">{product.allergen[lang]}</p>
                </div>
              </div>

              <div className="pdetail-purchase-row">
                <div className="pdetail-qty-stepper">
                  <button
                    type="button"
                    className="pdetail-qty-btn"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="pdetail-qty-num">{qty}</span>
                  <button
                    type="button"
                    className="pdetail-qty-btn"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <button
                  type="button"
                  className={`btn-bakery pdetail-add-btn ${added ? 'is-added' : 'btn-primary'}`}
                  onClick={handleAdd}
                >
                  {added ? (
                    <>
                      <Check size={16} />
                      <span>{t.productDetail.addedFeedback}</span>
                    </>
                  ) : (
                    <span>
                      {t.productDetail.addToOrder} · €{(product.price * qty).toFixed(2)}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Story */}
      <section className="section-pad bg-white">
        <div className="section-inner">
          <Reveal className="favorite-intro-row">
            <div className="favorite-heading-col">
              <h2 className="heading-lg">{product.storyHeading[lang]}</h2>
            </div>
            <div className="favorite-text-col">
              <p className="body-lg text-espresso">{product.storyBody[lang]}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Details 4-Card Grid */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <Reveal>
            <RichHeading
              pre={t.productDetail.detailsPre}
              script={t.productDetail.detailsScript}
              post=""
            />
          </Reveal>

          <div className="pdetail-cards-4">
            {[
              { title: t.productDetail.ingredientsTitle, value: product.details.ingredients[lang] },
              { title: t.productDetail.servingTitle, value: product.details.serving[lang] },
              { title: t.productDetail.dietaryTitle, value: product.details.dietary[lang] },
              { title: t.productDetail.storageTitle, value: product.details.storage[lang] },
            ].map((card, idx) => (
              <Reveal key={card.title} delay={idx * 70}>
                <article className="pdetail-info-card">
                  <h3 className="heading-sm pdetail-card-title">{card.title}</h3>
                  <p className="body-sm pdetail-card-body">{card.value}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Kind Words + Google Review Trigger */}
      <section className="section-pad bg-ink text-white">
        <div className="section-inner pdetail-review-inner">
          <Reveal>
            <RichHeading
              pre={t.productDetail.reviewPre}
              script={t.productDetail.reviewScript}
              post={t.productDetail.reviewPost}
              style={{ color: '#ffffff', textAlign: 'center' }}
            />
          </Reveal>
          <Reveal delay={80} className="pdetail-quote-box">
            <p className="pdetail-quote-text">{product.review.quote[lang]}</p>
            <span className="eyebrow-caps pdetail-quote-author">— {product.review.author}</span>
          </Reveal>
          <Reveal delay={140}>
            <button
              type="button"
              className="btn-bakery btn-light"
              onClick={() => openReviewsModal('write', 5)}
            >
              {t.productDetail.leaveItemReview}
            </button>
          </Reveal>
        </div>
      </section>

      {/* Related Products */}
      <section className="section-pad bg-ink text-white pdetail-related-section">
        <div className="section-inner">
          <Reveal className="section-header-row">
            <RichHeading
              pre={t.productDetail.relatedPre}
              script={t.productDetail.relatedScript}
              post={t.productDetail.relatedPost}
              style={{ color: '#ffffff' }}
            />
            <Link to="/menu" className="btn-bakery btn-light">
              {t.home.featuredCta}
            </Link>
          </Reveal>

          <div className="cards-grid-3">
            {fallbackRelated.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 70}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GallerySection compact />
    </main>
  );
}
