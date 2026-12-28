import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Check } from 'lucide-react';
import { useLanguage, useOrder } from '../hooks/useAppContexts';

export function ProductCard({ product }) {
  const { lang } = useLanguage();
  const { addItem } = useOrder();
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <Link to={`/menu/${product.slug}`} className="product-card">
      <div className="product-card-image-wrap">
        <img
          src={product.images[0]}
          alt={product.name[lang]}
          className="product-card-img hover-zoom-img"
          loading="lazy"
        />
        <button
          type="button"
          className={`product-card-badge ${justAdded ? 'is-added' : ''}`}
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name[lang]} to order`}
          title={lang === 'sq' ? 'Shto në shportë' : 'Add to bag'}
        >
          {justAdded ? <Check size={17} strokeWidth={2.5} /> : <Plus size={18} strokeWidth={2.2} />}
        </button>
      </div>

      <div className="product-card-info">
        <div className="product-card-title-row">
          <h4 className="heading-sm product-card-name">{product.name[lang]}</h4>
          <span className="product-card-price">€{product.price.toFixed(2)}</span>
        </div>
        <p className="body-sm product-card-desc">{product.shortDesc[lang]}</p>
      </div>
    </Link>
  );
}
