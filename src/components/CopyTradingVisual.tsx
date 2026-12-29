'use client';

import { useEffect, useRef } from 'react';
import styles from './CopyTradingVisual.module.css';

const stages = [
  { title: 'A trader places a trade', description: 'Someone you follow buys or sells a stock.' },
  { title: 'Sky applies your settings', description: 'The trade size follows your copying budget and risk limits.' },
  { title: 'You copy the trade', description: 'Orders are placed automatically, or after you approve them.' },
];

export default function CopyTradingVisual() {
  const figureRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    figure.classList.add(styles.ready);
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        figure.classList.toggle(styles.visible, entry.isIntersecting && entry.intersectionRatio >= 0.15);
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -24px 0px' });
    observer.observe(figure);

    return () => {
      observer.disconnect();
      figure.classList.remove(styles.ready, styles.visible);
    };
  }, []);

  return (
    <figure ref={figureRef} className={styles.concept} aria-labelledby="copy-concept-heading" aria-describedby="copy-concept-caption">
      <h3 id="copy-concept-heading">How a trade gets copied</h3>
      <ol className={styles.flow} aria-label="Copy-trading sequence">
        {stages.map((stage, index) => (
          <li key={stage.title} className={styles.stage}>
            <span className={styles.point} aria-hidden="true" />
            {index < stages.length - 1 && <span className={styles.connector} aria-hidden="true" />}
            <span className={styles.label}>{stage.title}</span>
            <p className={styles.description}>{stage.description}</p>
          </li>
        ))}
      </ol>

      <div className={styles.allocation}>
        <h4>Your copying budget</h4>
        <p className={styles.allocationHint}>Choose how much of your balance to use for following a trader.</p>
        <div className={styles.track} role="img" aria-label="Illustrative balance split between the amount set aside for copying and the remaining balance.">
          <span className={styles.copied} />
          <span className={styles.available} />
        </div>
        <div className={styles.legend}>
          <span><i className={styles.copiedKey} aria-hidden="true" />Set aside for copying</span>
          <span><i className={styles.availableKey} aria-hidden="true" />Remaining balance</span>
        </div>
      </div>
      <figcaption id="copy-concept-caption">Concept illustration</figcaption>
    </figure>
  );
}
