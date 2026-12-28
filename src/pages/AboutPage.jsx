import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_FAQS, ABOUT_TIMELINE, BAKERY_IMAGES } from '../data/bakeryData';
import { useLanguage, useReviews } from '../hooks/useAppContexts';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCTA } from '../components/FinalCTA';
import { Reveal, RichHeading } from '../components/Reveal';
import '../components/HomeSections.css';
import '../components/HomeSectionsExtended.css';
import './Subpages.css';

export function AboutPage() {
  const { lang, t } = useLanguage();
  const { openReviewsModal } = useReviews();
  const navigate = useNavigate();

  return (
    <main className="page-fade-in">
      {/* Page Hero */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <div className="subhero-stack">
            <Reveal>
              <RichHeading
                as="h1"
                pre={t.aboutPage.heroPre}
                script={t.aboutPage.heroScript}
                post={t.aboutPage.heroPost}
              />
            </Reveal>
            <Reveal delay={80} className="subhero-intro-row">
              <p className="body-lg subhero-intro-text">{t.aboutPage.heroBody}</p>
              <a href="#our-story" className="btn-bakery btn-primary">
                {t.aboutPage.heroCta}
              </a>
            </Reveal>
          </div>

          <Reveal delay={120} className="subhero-banner-frame">
            <img
              src={BAKERY_IMAGES.aboutHero}
              alt="Artizan Bakery bakehouse table"
              className="cover-img hover-zoom-img"
            />
          </Reveal>
        </div>
      </section>

      {/* Brand Stats */}
      <section className="section-pad bg-white">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.aboutPage.statsPre}
              script={t.aboutPage.statsScript}
              post={t.aboutPage.statsPost}
            />
          </Reveal>

          <div className="cards-grid-3">
            {t.aboutPage.statsCards.map((stat, idx) => {
              const isGoogle = idx === 1;
              return (
                <Reveal key={stat.label} delay={idx * 80}>
                  <article
                    className={`stat-card ${isGoogle ? 'stat-card-clickable' : ''}`}
                    onClick={isGoogle ? () => openReviewsModal('list') : undefined}
                    role={isGoogle ? 'button' : undefined}
                    tabIndex={isGoogle ? 0 : undefined}
                    onKeyDown={
                      isGoogle
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              openReviewsModal('list');
                            }
                          }
                        : undefined
                    }
                  >
                    <div className="stat-card-top">
                      <span className="heading-xl stat-value">{stat.value}</span>
                      {isGoogle && (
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

      {/* Meet the Crew */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <div className="support-row">
            <Reveal className="support-text-box">
              <RichHeading
                pre={t.aboutPage.crewPre}
                script={t.aboutPage.crewScript}
                post={t.aboutPage.crewPost}
              />
              <p className="body-md text-espresso">{t.aboutPage.crewBody}</p>
              <Link to="/our-team" className="btn-bakery btn-dark">
                {t.aboutPage.crewCta}
              </Link>
            </Reveal>

            <Reveal delay={100} className="support-image-box">
              <img
                src={BAKERY_IMAGES.aboutCrew}
                alt="Artizan Bakery bakers and baristas"
                className="cover-img hover-zoom-img"
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section id="our-story" className="section-pad bg-white">
        <div className="section-inner">
          <Reveal className="favorite-intro-row">
            <div className="favorite-heading-col">
              <RichHeading
                pre={t.aboutPage.storyPre}
                script={t.aboutPage.storyScript}
                post={t.aboutPage.storyPost}
              />
            </div>
            <div className="favorite-text-col">
              <p className="body-lg text-espresso">{t.aboutPage.storyBody}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.aboutPage.timelinePre}
              script={t.aboutPage.timelineScript}
              post={t.aboutPage.timelinePost}
            />
          </Reveal>

          <div className="cards-grid-3">
            {ABOUT_TIMELINE.map((milestone, idx) => (
              <Reveal key={milestone.year} delay={idx * 80}>
                <article className="highlight-card">
                  <span className="highlight-num timeline-year">{milestone.year}</span>
                  <div className="highlight-text">
                    <h3 className="heading-md">{milestone.title[lang]}</h3>
                    <p className="body-md highlight-desc">{milestone.description[lang]}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-white">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.aboutPage.faqPre}
              script={t.aboutPage.faqScript}
              post={t.aboutPage.faqPost}
            />
          </Reveal>
          <Reveal delay={80}>
            <FaqAccordion items={ABOUT_FAQS} />
          </Reveal>
        </div>
      </section>

      <FinalCTA
        pre={t.aboutPage.ctaPre}
        script={t.aboutPage.ctaScript}
        post={t.aboutPage.ctaPost}
        body={t.aboutPage.ctaBody}
        buttonText={t.aboutPage.ctaBtn}
        onButtonClick={() => navigate('/contact')}
      />
    </main>
  );
}
