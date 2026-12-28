import { useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="section-pad bg-cream">
      <div className="section-inner">
        <Reveal className="section-title-cap">
          <RichHeading
            pre={t.home.whyPre}
            script={t.home.whyScript}
            post={t.home.whyPost}
          />
        </Reveal>

        <div className="cards-grid-3">
          {t.home.whyItems.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 80}>
              <article className="highlight-card">
                <span className="highlight-num">{item.num}</span>
                <div className="highlight-text">
                  <h3 className="heading-md">{item.title}</h3>
                  <p className="body-md highlight-desc">{item.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
