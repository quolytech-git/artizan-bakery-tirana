import { useState } from 'react';
import { useLanguage } from '../hooks/useAppContexts';

export function FaqAccordion({ items }) {
  const { lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q.en} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="faq-question-btn"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span className="heading-sm faq-question-text">{item.q[lang]}</span>
              <span className="faq-toggle-icon" aria-hidden="true">
                <span className="faq-bar faq-bar-h" />
                <span className="faq-bar faq-bar-v" />
              </span>
            </button>

            <div className="faq-answer-collapse">
              <div className="faq-answer-inner">
                <p className="body-md faq-answer-text">{item.a[lang]}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
