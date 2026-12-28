import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../hooks/useAppContexts';
import { Reveal, RichHeading } from './Reveal';

export function StatsSection({ onOpenReviews }) {
  const { t } = useLanguage();

  return (
    <section className="section-pad bg-white">
      <div className="section-inner">
        <Reveal className="section-title-cap">
          <RichHeading
            pre={t.home.statsPre}
            script={t.home.statsScript}
            post={t.home.statsPost}
          />
        </Reveal>

        <div className="cards-grid-3">
          {t.home.statsItems.map((stat, idx) => {
            const isInteractive = Boolean(stat.isReviews && onOpenReviews);
            return (
              <Reveal key={stat.label} delay={idx * 80}>
                <article
                  className={`stat-card ${isInteractive ? 'stat-card-clickable' : ''}`}
                  onClick={isInteractive ? () => onOpenReviews('list') : undefined}
                  role={isInteractive ? 'button' : undefined}
                  tabIndex={isInteractive ? 0 : undefined}
                  onKeyDown={
                    isInteractive
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onOpenReviews('list');
                          }
                        }
                      : undefined
                  }
                >
                  <div className="stat-card-top">
                    <span className="heading-xl stat-value">{stat.value}</span>
                    {isInteractive && (
                      <span className="stat-action-chip" aria-hidden="true">
                        <ArrowUpRight size={16} />
                      </span>
                    )}
                  </div>
                  <div className="stat-card-text">
                    <h3 className="heading-sm stat-label">{stat.label}</h3>
                    <p className="body-sm stat-desc">{stat.desc}</p>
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
