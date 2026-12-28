import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus, Sparkles } from 'lucide-react';
import { ARTISAN_PAIRINGS, MENU_PRODUCTS } from '../data/bakeryData';
import { useLanguage, useOrder } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';
import './PairingsSection.css';

export function PairingsSection() {
  const { lang, t } = useLanguage();
  const { addItem, openDrawer } = useOrder();
  const [addedId, setAddedId] = useState(null);

  const handleAddPairing = (pairing) => {
    const pastry = MENU_PRODUCTS.find((p) => p.slug === pairing.pastrySlug);
    const drink = MENU_PRODUCTS.find((p) => p.slug === pairing.drinkSlug);
    if (pastry) addItem(pastry, 1);
    if (drink) addItem(drink, 1);
    setAddedId(pairing.id);
    setTimeout(() => {
      setAddedId(null);
      openDrawer();
    }, 550);
  };

  return (
    <section className="section-pad bg-sand-band">
      <div className="section-inner">
        <Reveal className="section-header-row">
          <div className="section-title-cap">
            <RichHeading
              pre={t.home.pairingsPre}
              script={t.home.pairingsScript}
              post={t.home.pairingsPost}
            />
          </div>
          <p className="body-md pairings-subtext">{t.home.pairingsSub}</p>
        </Reveal>

        <div className="cards-grid-3">
          {ARTISAN_PAIRINGS.map((pairing, idx) => {
            const isAdded = addedId === pairing.id;
            return (
              <Reveal key={pairing.id} delay={idx * 85}>
                <article className="pairing-card">
                  <div className="pairing-photos-duo">
                    <Link to={`/menu/${pairing.pastrySlug}`} className="pairing-photo-main">
                      <img
                        src={pairing.images[0]}
                        alt={pairing.title[lang]}
                        className="cover-img hover-zoom-img"
                        loading="lazy"
                      />
                    </Link>
                    <Link to={`/menu/${pairing.drinkSlug}`} className="pairing-photo-inset">
                      <img
                        src={pairing.images[1]}
                        alt=""
                        className="cover-img hover-zoom-img"
                        loading="lazy"
                      />
                    </Link>
                    <span className="eyebrow-caps pairing-badge">
                      <Sparkles size={11} aria-hidden="true" />
                      <span>{pairing.badge[lang]}</span>
                    </span>
                  </div>

                  <div className="pairing-card-body">
                    <div className="pairing-title-row">
                      <h3 className="heading-md">{pairing.title[lang]}</h3>
                      <span className="pairing-price">€{pairing.price.toFixed(2)}</span>
                    </div>
                    <p className="body-sm pairing-desc">{pairing.subtitle[lang]}</p>
                    <span className="eyebrow-caps pairing-savings">{pairing.savings[lang]}</span>

                    <button
                      type="button"
                      className={`btn-bakery pairing-add-btn ${isAdded ? 'is-added' : 'btn-dark'}`}
                      onClick={() => handleAddPairing(pairing)}
                    >
                      {isAdded ? (
                        <>
                          <Check size={15} />
                          <span>{t.home.addedPairingBtn}</span>
                        </>
                      ) : (
                        <>
                          <Plus size={15} />
                          <span>{t.home.addPairingBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
