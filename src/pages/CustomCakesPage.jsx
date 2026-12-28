import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { BAKERY_IMAGES, CUSTOM_CAKE_OPTIONS } from '../data/bakeryData';
import { useLanguage, useOrder } from '../hooks/useAppContexts';
import { MarqueeTicker } from '../components/MarqueeTicker';
import { FinalCTA } from '../components/FinalCTA';
import { Reveal, RichHeading } from '../components/Reveal';
import '../components/HomeSections.css';
import '../components/HomeSectionsExtended.css';
import './Subpages.css';
import './CreativePages.css';

export function CustomCakesPage() {
  const { lang, t } = useLanguage();
  const { addItem, openDrawer } = useOrder();

  const [occasionId, setOccasionId] = useState(CUSTOM_CAKE_OPTIONS.occasions[0].id);
  const [sizeId, setSizeId] = useState(CUSTOM_CAKE_OPTIONS.sizes[1].id);
  const [flavorId, setFlavorId] = useState(CUSTOM_CAKE_OPTIONS.flavors[0].id);
  const [inscription, setInscription] = useState('');
  const [added, setAdded] = useState(false);

  const selectedOccasion = CUSTOM_CAKE_OPTIONS.occasions.find((o) => o.id === occasionId);
  const selectedSize = CUSTOM_CAKE_OPTIONS.sizes.find((s) => s.id === sizeId);
  const selectedFlavor = CUSTOM_CAKE_OPTIONS.flavors.find((f) => f.id === flavorId);

  const handleAddCustomCake = () => {
    const labelEn = `Custom Cake: ${selectedFlavor.name.en} (${selectedSize.guests})`;
    const labelSq = `Tortë Speciale: ${selectedFlavor.name.sq} (${selectedSize.guests})`;
    const noteSuffix = inscription.trim() ? ` — “${inscription.trim()}”` : '';

    addItem(
      {
        slug: `custom-${occasionId}-${sizeId}-${flavorId}-${inscription.trim() || 'plain'}`,
        price: selectedSize.price,
        images: [selectedFlavor.image],
        name: {
          en: `${labelEn}${noteSuffix}`,
          sq: `${labelSq}${noteSuffix}`,
        },
      },
      1
    );
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      openDrawer();
    }, 450);
  };

  return (
    <main className="page-fade-in">
      {/* Page Hero */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <div className="subhero-stack">
            <Reveal>
              <RichHeading
                as="h1"
                pre={t.customCakesPage.heroPre}
                script={t.customCakesPage.heroScript}
                post={t.customCakesPage.heroPost}
              />
            </Reveal>
            <Reveal delay={80} className="subhero-intro-row">
              <p className="body-lg subhero-intro-text">{t.customCakesPage.heroBody}</p>
              <a href="#cake-studio" className="btn-bakery btn-primary">
                {t.customCakesPage.heroCta}
              </a>
            </Reveal>
          </div>

          <Reveal delay={120} className="subhero-banner-frame">
            <img
              src={BAKERY_IMAGES.cakesHero}
              alt="Custom celebration cakes at Artizan Bakery"
              className="cover-img hover-zoom-img"
            />
          </Reveal>
        </div>
      </section>

      <MarqueeTicker text={t.customCakesPage.marquee} />

      {/* Interactive Custom Cake Builder */}
      <section id="cake-studio" className="section-pad bg-ink text-white">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.customCakesPage.studioPre}
              script={t.customCakesPage.studioScript}
              post={t.customCakesPage.studioPost}
              style={{ color: '#ffffff' }}
            />
          </Reveal>

          <div className="cake-studio-grid">
            {/* Live Preview Card */}
            <div className="cake-preview-card">
              <div className="cake-preview-photo-wrap">
                <img
                  key={selectedFlavor.image}
                  src={selectedFlavor.image}
                  alt={selectedFlavor.name[lang]}
                  className="cover-img cake-preview-img"
                />
                <span className="eyebrow-caps cake-preview-kicker">
                  <Sparkles size={12} />
                  <span>{t.customCakesPage.previewKicker}</span>
                </span>

                {inscription.trim() && (
                  <div className="cake-plaque-overlay">
                    <span className="cake-plaque-script">{inscription.trim()}</span>
                  </div>
                )}
              </div>

              <div className="cake-preview-meta">
                <div className="cake-preview-row">
                  <span className="eyebrow-caps cake-preview-occasion">
                    {selectedOccasion.label[lang]} · {selectedSize.guests} {t.customCakesPage.servingsSuffix}
                  </span>
                  <span className="cake-preview-price">€{selectedSize.price.toFixed(2)}</span>
                </div>
                <h3 className="heading-md cake-preview-title">{selectedFlavor.name[lang]}</h3>
              </div>
            </div>

            {/* Builder Options */}
            <div className="cake-controls-col">
              {/* Occasion */}
              <div className="cake-step-block">
                <label className="eyebrow-caps cake-step-label">
                  {t.customCakesPage.occasionLabel}
                </label>
                <div className="cake-chips-grid">
                  {CUSTOM_CAKE_OPTIONS.occasions.map((occ) => (
                    <button
                      key={occ.id}
                      type="button"
                      className={`cake-chip ${occasionId === occ.id ? 'is-active' : ''}`}
                      onClick={() => setOccasionId(occ.id)}
                    >
                      {occ.label[lang]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="cake-step-block">
                <label className="eyebrow-caps cake-step-label">
                  {t.customCakesPage.sizeLabel}
                </label>
                <div className="cake-size-stack">
                  {CUSTOM_CAKE_OPTIONS.sizes.map((sz) => (
                    <button
                      key={sz.id}
                      type="button"
                      className={`cake-size-btn ${sizeId === sz.id ? 'is-active' : ''}`}
                      onClick={() => setSizeId(sz.id)}
                    >
                      <span className="body-sm">{sz.label[lang]}</span>
                      <strong className="cake-size-price">€{sz.price}</strong>
                    </button>
                  ))}
                </div>
              </div>

              {/* Flavor */}
              <div className="cake-step-block">
                <label className="eyebrow-caps cake-step-label">
                  {t.customCakesPage.flavorLabel}
                </label>
                <div className="cake-flavor-grid">
                  {CUSTOM_CAKE_OPTIONS.flavors.map((flav) => (
                    <button
                      key={flav.id}
                      type="button"
                      className={`cake-flavor-btn ${flavorId === flav.id ? 'is-active' : ''}`}
                      onClick={() => setFlavorId(flav.id)}
                    >
                      <span
                        className="cake-flavor-swatch"
                        style={{ backgroundColor: flav.accent }}
                        aria-hidden="true"
                      />
                      <span className="body-sm">{flav.name[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Inscription */}
              <div className="cake-step-block">
                <label htmlFor="cake-inscription" className="eyebrow-caps cake-step-label">
                  {t.customCakesPage.inscriptionLabel}
                </label>
                <input
                  id="cake-inscription"
                  type="text"
                  maxLength={42}
                  className="cake-inscription-input"
                  placeholder={t.customCakesPage.inscriptionPlaceholder}
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                />
              </div>

              <button
                type="button"
                className={`btn-bakery cake-submit-btn ${added ? 'is-added' : 'btn-primary'}`}
                onClick={handleAddCustomCake}
              >
                {added ? (
                  <>
                    <Check size={16} />
                    <span>{t.customCakesPage.addedFeedback}</span>
                  </>
                ) : (
                  <span>
                    {t.customCakesPage.addToBagBtn} · €{selectedSize.price.toFixed(2)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Celebration Table Lookbook */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.customCakesPage.showcasePre}
              script={t.customCakesPage.showcaseScript}
              post={t.customCakesPage.showcasePost}
            />
          </Reveal>

          <div className="cards-grid-3">
            {CUSTOM_CAKE_OPTIONS.cakeGallery.map((card, idx) => (
              <Reveal key={card.caption.en} delay={idx * 80}>
                <figure className="gallery-card">
                  <img
                    src={card.image}
                    alt={card.caption[lang]}
                    className="gallery-card-img hover-zoom-img"
                    loading="lazy"
                  />
                  <div className="gallery-card-shade" aria-hidden="true" />
                  <figcaption className="gallery-card-text">
                    <span className="eyebrow-caps gallery-card-title">{card.caption[lang]}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
