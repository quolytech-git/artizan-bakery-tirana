import { useNavigate } from 'react-router-dom';
import { BAKERY_IMAGES, TEAM_MEMBERS } from '../data/bakeryData';
import { useLanguage } from '../hooks/useAppContexts';
import { FinalCTA } from '../components/FinalCTA';
import { Reveal, RichHeading } from '../components/Reveal';
import '../components/HomeSections.css';
import '../components/HomeSectionsExtended.css';
import './Subpages.css';

export function TeamPage() {
  const { lang, t } = useLanguage();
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
                pre={t.teamPage.heroPre}
                script={t.teamPage.heroScript}
                post={t.teamPage.heroPost}
              />
            </Reveal>
            <Reveal delay={80}>
              <p className="body-lg subhero-intro-text">{t.teamPage.heroBody}</p>
            </Reveal>
          </div>

          <Reveal delay={120} className="subhero-banner-frame">
            <img
              src={BAKERY_IMAGES.teamHero}
              alt="Artizan Bakery team smiling together"
              className="cover-img hover-zoom-img"
            />
          </Reveal>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-pad bg-white">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.teamPage.gridPre}
              script={t.teamPage.gridScript}
              post={t.teamPage.gridPost}
            />
          </Reveal>

          <div className="cards-grid-3">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.id} delay={(idx % 3) * 75}>
                <article className="team-card">
                  <div className="team-photo-wrap">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="cover-img hover-zoom-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="team-card-text">
                    <span className="eyebrow-caps team-role">{member.role[lang]}</span>
                    <h3 className="heading-md">{member.name}</h3>
                    <p className="body-sm team-bio">{member.bio[lang]}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        pre={t.teamPage.ctaPre}
        script={t.teamPage.ctaScript}
        post={t.teamPage.ctaPost}
        body={t.teamPage.ctaBody}
        buttonText={t.teamPage.ctaBtn}
        onButtonClick={() => navigate('/contact')}
      />
    </main>
  );
}
