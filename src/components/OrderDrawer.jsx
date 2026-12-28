import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, CheckCircle2, ShoppingBag } from 'lucide-react';
import { useLanguage, useOrder } from '../hooks/useAppContexts';
import './OrderDrawer.css';

export function OrderDrawer() {
  const { lang, t } = useLanguage();
  const { items, subtotal, isDrawerOpen, closeDrawer, updateQty, removeItem, clearBag } = useOrder();
  const [fulfillment, setFulfillment] = useState('pickup');
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const navigate = useNavigate();

  if (!isDrawerOpen) return null;

  const handleConfirm = (e) => {
    e.preventDefault();
    setConfirmed(true);
    clearBag();
  };

  const handleClose = () => {
    setConfirmed(false);
    closeDrawer();
  };

  return (
    <div className="order-drawer-backdrop" onClick={handleClose} role="presentation">
      <aside
        className="order-drawer-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t.orderBag.title}
      >
        <div className="order-drawer-header">
          <div className="order-drawer-title-wrap">
            <ShoppingBag size={18} className="order-drawer-icon" />
            <h2 className="heading-md">{t.orderBag.title}</h2>
          </div>
          <button type="button" className="order-close-btn" onClick={handleClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {confirmed ? (
          <div className="order-confirmed-state">
            <CheckCircle2 size={48} className="order-check-icon" />
            <h3 className="heading-md">{t.orderBag.confirmedTitle}</h3>
            <p className="body-md order-muted">{t.orderBag.confirmedBody}</p>
            <button type="button" className="btn-bakery btn-primary" onClick={handleClose}>
              {t.orderBag.continueBtn}
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="order-empty-state">
            <div className="order-empty-badge">
              <ShoppingBag size={28} />
            </div>
            <h3 className="heading-sm">{t.orderBag.emptyTitle}</h3>
            <p className="body-sm order-muted">{t.orderBag.emptyBody}</p>
            <button
              type="button"
              className="btn-bakery btn-dark"
              onClick={() => {
                handleClose();
                navigate('/menu');
              }}
            >
              {t.orderBag.browseMenu}
            </button>
          </div>
        ) : (
          <form className="order-drawer-body" onSubmit={handleConfirm}>
            <div className="order-fulfillment-tabs">
              <button
                type="button"
                className={`fulfillment-tab label-caps ${fulfillment === 'pickup' ? 'is-active' : ''}`}
                onClick={() => setFulfillment('pickup')}
              >
                {t.orderBag.pickup}
              </button>
              <button
                type="button"
                className={`fulfillment-tab label-caps ${fulfillment === 'delivery' ? 'is-active' : ''}`}
                onClick={() => setFulfillment('delivery')}
              >
                {t.orderBag.delivery}
              </button>
            </div>

            <div className="order-items-list">
              {items.map((item) => (
                <div key={item.slug} className="order-item-row">
                  <img
                    src={item.images[0]}
                    alt={item.name[lang]}
                    className="order-item-thumb"
                  />
                  <div className="order-item-meta">
                    <h4 className="heading-sm order-item-name">{item.name[lang]}</h4>
                    <p className="body-sm order-muted">€{item.price.toFixed(2)}</p>
                    <div className="order-qty-row">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQty(item.slug, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="qty-value">{item.qty}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQty(item.slug, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                  <div className="order-item-right">
                    <button
                      type="button"
                      className="order-remove-btn"
                      onClick={() => removeItem(item.slug)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                    <span className="order-item-line-total">
                      €{(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-drawer-footer">
              <textarea
                rows={2}
                className="order-note-input"
                placeholder={t.orderBag.notesPlaceholder}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <div className="order-subtotal-row">
                <span className="label-caps">{t.orderBag.subtotal}</span>
                <span className="order-subtotal-price">€{subtotal.toFixed(2)}</span>
              </div>
              <button type="submit" className="btn-bakery btn-primary order-confirm-btn">
                {t.orderBag.placeOrder}
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
