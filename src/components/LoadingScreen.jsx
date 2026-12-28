import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../hooks/useAppContexts';
import { BrandEmblem } from './BrandEmblem';
import './LoadingScreen.css';

export function LoadingScreen({ onDone }) {
  const { lang, t } = useLanguage();
  const [phase, setPhase] = useState('entering');
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const exitTimer = setTimeout(() => setPhase('exiting'), 1450);
    const doneTimer = setTimeout(() => {
      setPhase('done');
      onDoneRef.current?.();
    }, 2050);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  const handleSkip = () => {
    setPhase('exiting');
    setTimeout(() => {
      setPhase('done');
      onDoneRef.current?.();
    }, 450);
  };

  return (
    <div
      className={`bakery-loader ${phase === 'exiting' ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={t.loader.title}
    >
      <div className="bakery-loader-backdrop" />

      <div className="bakery-loader-inner">
        <div className="bakery-loader-emblem-wrap">
          <BrandEmblem size={76} animated />
        </div>

        <p className="eyebrow-caps bakery-loader-kicker">{t.loader.kicker}</p>

        <h1 className="bakery-loader-wordmark">{t.loader.title}</h1>

        <p className="bakery-loader-script">{t.loader.subtitle}</p>

        <div className="bakery-loader-bar-track" aria-hidden="true">
          <div className="bakery-loader-bar-fill" />
        </div>
      </div>

      <button type="button" className="bakery-loader-skip label-caps" onClick={handleSkip}>
        {lang === 'sq' ? 'Kalo' : 'Skip'}
      </button>
    </div>
  );
}
