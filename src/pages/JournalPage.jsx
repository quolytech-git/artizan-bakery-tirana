import { useState } from 'react';
import { BAKERY_IMAGES, JOURNAL_ARTICLES, OVEN_SCHEDULE } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { FinalCTA } from '../components/FinalCTA';
import { Reveal, RichHeading } from '../components/Reveal';
import '../components/HomeSections.css';
import '../components/HomeSectionsExtended.css';
import './Subpages.css';
import './CreativePages.css';

export function JournalPage() {
  const { lang, t } = useLanguage();
  const [expandedId, setExpandedId] = useState(JOURNAL_ARTICLES[0].id);
  const currentHour = new Date().getHours();

  const activeSlotHour =
    OVEN_SCHEDULE.reduce((acc, slot) => (currentHour >= slot.hour ? slot.hour : acc), OVEN_SCHEDULE[0].hour);

  return (
    <main className="page-fade-in">
      {/* Page Hero */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <div className="subhero-stack">
            <Reveal>
              <RichHeading
                as="h1"
                pre={t.journalPage.heroPre}
                script={t.journalPage.heroScript}
                post={t.journalPage.heroPost}
              />
            </Reveal>
            <Reveal delay={80}>
              <p className="body-lg subhero-intro-text">{t.journalPage.heroBody}</p>
            </Reveal>
          </div>

          <Reveal delay={120} className="subhero-banner-frame">
            <img
              src={BAKERY_IMAGES.journalHero}
              alt="Artizan Bakery morning laminated croissants"
              className="cover-img hover-zoom-img"
            />
          </Reveal>
        </div>
      </section>

      {/* Live Oven Timetable */}
      <section className="section-pad bg-white">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.journalPage.schedulePre}
              script={t.journalPage.scheduleScript}
              post={t.journalPage.schedulePost}
            />
          </Reveal>

          <div className="oven-schedule-grid">
            {OVEN_SCHEDULE.map((slot, idx) => {
              const isCurrent = slot.hour === activeSlotHour;
              return (
                <Reveal key={slot.timeLabel} delay={idx * 70}>
                  <article className={`oven-card ${isCurrent ? 'is-current' : ''}`}>
                    <div className="oven-photo-wrap">
                      <img
                        src={slot.image}
                        alt={slot.title[lang]}
                        className="cover-img hover-zoom-img"
                        loading="lazy"
                      />
                      <span className="oven-time-badge">{slot.timeLabel}</span>
                      <span className="eyebrow-caps oven-status-pill">
                        {isCurrent ? t.journalPage.freshNow : t.journalPage.bakingSoon}
                      </span>
                    </div>

                    <div className="oven-card-body">
                      <h3 className="heading-sm">{slot.title[lang]}</h3>
                      <p className="body-sm oven-items-text">{slot.items[lang]}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Stories */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.journalPage.storiesPre}
              script={t.journalPage.storiesScript}
              post={t.journalPage.storiesPost}
            />
          </Reveal>

          <div className="journal-articles-grid">
            {JOURNAL_ARTICLES.map((article, idx) => {
              const isOpen = expandedId === article.id;
              return (
                <Reveal key={article.id} delay={idx * 80}>
                  <article className="journal-card">
                    <div className="journal-photo-wrap">
                      <img
                        src={article.image}
                        alt={article.title[lang]}
                        className="cover-img hover-zoom-img"
                        loading="lazy"
                      />
                    </div>

                    <div className="journal-card-body">
                      <div className="journal-meta-row">
                        <span className="eyebrow-caps journal-tag">{article.tag[lang]}</span>
                        <span className="body-sm journal-read-time">{article.readTime[lang]}</span>
                      </div>

                      <h3 className="heading-md">{article.title[lang]}</h3>
                      <p className="body-sm journal-excerpt">{article.excerpt[lang]}</p>

                      {isOpen && (
                        <p className="body-sm journal-full-body">{article.body[lang]}</p>
                      )}

                      <button
                        type="button"
                        className="eyebrow-caps journal-toggle-btn"
                        onClick={() => setExpandedId(isOpen ? null : article.id)}
                      >
                        {isOpen ? t.journalPage.showLess : t.journalPage.readMore}
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
