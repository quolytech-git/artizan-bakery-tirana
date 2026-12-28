import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, CheckCircle2, Star } from 'lucide-react';
import { BAKERY_IMAGES, CONTACT_FAQS } from '../data/bakeryData';
import { useLanguage, useReviews } from '../hooks/useAppContexts';
import { MarqueeTicker } from '../components/MarqueeTicker';
import { FaqAccordion } from '../components/FaqAccordion';
import { GoogleMark } from '../components/TestimonialsSection';
import { Reveal, RichHeading } from '../components/Reveal';
import '../components/HomeSections.css';
import '../components/HomeSectionsExtended.css';
import './Subpages.css';

export function ContactPage() {
  const { t } = useLanguage();
  const { openReviewsModal } = useReviews();
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    consent: true,
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setSent(true);
    setFormState({
      fullName: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      consent: true,
    });
  };

  return (
    <main className="page-fade-in">
      {/* Page Hero */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <div className="subhero-stack">
            <Reveal>
              <RichHeading
                as="h1"
                pre={t.contactPage.heroPre}
                script={t.contactPage.heroScript}
                post={t.contactPage.heroPost}
              />
            </Reveal>
            <Reveal delay={80} className="subhero-intro-row">
              <p className="body-lg subhero-intro-text">{t.contactPage.heroBody}</p>
              <a href="#contact-form" className="btn-bakery btn-primary">
                {t.contactPage.heroCta}
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact Information 4 Cards */}
      <section className="section-pad bg-white">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.contactPage.infoPre}
              script={t.contactPage.infoScript}
              post={t.contactPage.infoPost}
            />
          </Reveal>

          <div className="contact-cards-4">
            <Reveal delay={0}>
              <a href={`mailto:${t.brand.email}`} className="contact-info-card">
                <span className="contact-card-icon">
                  <Mail size={18} />
                </span>
                <span className="eyebrow-caps contact-card-label">
                  {t.contactPage.cards.email}
                </span>
                <span className="body-md contact-card-value">{t.brand.email}</span>
              </a>
            </Reveal>

            <Reveal delay={60}>
              <a href={`tel:${t.brand.phone.replace(/\s+/g, '')}`} className="contact-info-card">
                <span className="contact-card-icon">
                  <Phone size={18} />
                </span>
                <span className="eyebrow-caps contact-card-label">
                  {t.contactPage.cards.phone}
                </span>
                <span className="body-md contact-card-value">{t.brand.phone}</span>
              </a>
            </Reveal>

            <Reveal delay={120}>
              <a
                href={t.brand.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-card"
              >
                <span className="contact-card-icon">
                  <MapPin size={18} />
                </span>
                <span className="eyebrow-caps contact-card-label">
                  {t.contactPage.cards.address}
                </span>
                <span className="body-md contact-card-value">{t.brand.address}</span>
              </a>
            </Reveal>

            <Reveal delay={180}>
              <div className="contact-info-card">
                <span className="contact-card-icon">
                  <Clock size={18} />
                </span>
                <span className="eyebrow-caps contact-card-label">
                  {t.contactPage.cards.hours}
                </span>
                <span className="body-md contact-card-value">
                  {t.brand.weekdayHours}
                  <br />
                  {t.brand.weekendHours}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact Form Split */}
      <section id="contact-form" className="section-pad bg-cream">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.contactPage.formPre}
              script={t.contactPage.formScript}
              post={t.contactPage.formPost}
            />
          </Reveal>

          <div className="contact-form-grid">
            <Reveal className="contact-form-photo">
              <img
                src={BAKERY_IMAGES.contactForm}
                alt="Fresh baked pastries at Artizan Bakery"
                className="cover-img hover-zoom-img"
                loading="lazy"
              />
            </Reveal>

            <Reveal delay={80} className="contact-form-card">
              {sent ? (
                <div className="contact-sent-box">
                  <CheckCircle2 size={46} className="contact-sent-icon" />
                  <h3 className="heading-md">{t.contactPage.sentTitle}</h3>
                  <p className="body-md contact-sent-body">{t.contactPage.sentBody}</p>
                  <button
                    type="button"
                    className="btn-bakery btn-primary"
                    onClick={() => setSent(false)}
                  >
                    {t.contactPage.sendAnother}
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-field-row">
                    <div className="contact-field">
                      <label htmlFor="c-name" className="eyebrow-caps">
                        {t.contactPage.fullName}
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        className="contact-input"
                        value={formState.fullName}
                        onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                      />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="c-email" className="eyebrow-caps">
                        {t.contactPage.emailAddr}
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        className="contact-input"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="contact-field-row">
                    <div className="contact-field">
                      <label htmlFor="c-phone" className="eyebrow-caps">
                        {t.contactPage.phoneOpt}
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        className="contact-input"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="c-subject" className="eyebrow-caps">
                        {t.contactPage.subject}
                      </label>
                      <select
                        id="c-subject"
                        className="contact-input"
                        value={formState.subject || t.contactPage.subjects[0]}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      >
                        {t.contactPage.subjects.map((subj) => (
                          <option key={subj} value={subj}>
                            {subj}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="c-msg" className="eyebrow-caps">
                      {t.contactPage.message}
                    </label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      required
                      className="contact-input contact-textarea"
                      placeholder={t.contactPage.messagePlaceholder}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    />
                  </div>

                  <label className="contact-consent">
                    <input
                      type="checkbox"
                      required
                      checked={formState.consent}
                      onChange={(e) => setFormState({ ...formState, consent: e.target.checked })}
                    />
                    <span className="body-sm">{t.contactPage.consent}</span>
                  </label>

                  <button type="submit" className="btn-bakery btn-primary contact-submit-btn">
                    {t.contactPage.submitBtn}
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <MarqueeTicker text={t.contactPage.marquee} />

      {/* Visit Us + Google Review CTA */}
      <section className="section-pad bg-white">
        <div className="section-inner">
          <div className="support-row">
            <Reveal className="support-image-box">
              <img
                src={BAKERY_IMAGES.contactVisit}
                alt="Cozy interior seating at Artizan Bakery Tirana"
                className="cover-img hover-zoom-img"
                loading="lazy"
              />
            </Reveal>

            <Reveal delay={100} className="support-text-box">
              <RichHeading
                pre={t.contactPage.visitPre}
                script={t.contactPage.visitScript}
                post={t.contactPage.visitPost}
              />
              <p className="body-md text-espresso">{t.contactPage.visitBody}</p>
              <div className="contact-visit-actions">
                <Link to="/menu" className="btn-bakery btn-dark">
                  {t.contactPage.visitCta}
                </Link>
                <button
                  type="button"
                  className="btn-bakery btn-outline-dark"
                  onClick={() => openReviewsModal('write')}
                >
                  <GoogleMark size={15} />
                  <span>{t.home.leaveReviewBtn}</span>
                  <Star size={13} fill="#e5a01d" stroke="#e5a01d" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact FAQs */}
      <section className="section-pad bg-cream">
        <div className="section-inner">
          <Reveal className="section-title-cap">
            <RichHeading
              pre={t.contactPage.faqPre}
              script={t.contactPage.faqScript}
              post={t.contactPage.faqPost}
            />
          </Reveal>
          <Reveal delay={80}>
            <FaqAccordion items={CONTACT_FAQS} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
