import { useOrder, useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';

export function FinalCTA({ pre, script, post, body, buttonText, onButtonClick }) {
  const { t } = useLanguage();
  const { openDrawer } = useOrder();

  return (
    <section className="section-pad bg-crimson">
      <div className="final-cta-inner">
        <Reveal>
          <RichHeading
            pre={pre ?? t.home.ctaPre}
            script={script ?? t.home.ctaScript}
            post={post ?? t.home.ctaPost}
            scriptCrimson={false}
            style={{ color: '#ffffff', textAlign: 'center' }}
          />
        </Reveal>
        <Reveal delay={80}>
          <p className="body-lg final-cta-body">{body ?? t.home.ctaBody}</p>
        </Reveal>
        <Reveal delay={140}>
          <button
            type="button"
            className="btn-bakery btn-light"
            onClick={onButtonClick ?? openDrawer}
          >
            {buttonText ?? t.home.ctaBtn}
          </button>
        </Reveal>
      </div>
    </section>
  );
}
