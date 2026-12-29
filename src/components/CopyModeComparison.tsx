'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './CopyModeComparison.module.css';

type Mode = 'automatic' | 'manual';
type Phase = 'arriving' | 'checking' | 'review' | 'copying' | 'copied' | 'skipped';

const messages: Record<Phase, { title: string; description: string }> = {
  arriving: { title: 'A new trade arrives', description: 'From a trader you follow.' },
  checking: { title: 'Checking your settings', description: 'Applying your copying budget and risk limits.' },
  review: { title: 'Your decision comes first', description: 'Would you like to copy this trade?' },
  copying: { title: 'Copying the trade', description: 'Using the allocation you selected.' },
  copied: { title: 'Trade copied', description: 'The example trade is now in your portfolio.' },
  skipped: { title: 'Trade skipped', description: 'Your balance stays available for another opportunity.' },
};

export default function CopyModeComparison() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('automatic');
  const [phase, setPhase] = useState<Phase>('arriving');
  const [attempt, setAttempt] = useState(0);
  const [inView, setInView] = useState(true);
  const isManual = mode === 'manual';
  const isComplete = phase === 'copied' || phase === 'skipped';
  const isWorking = phase === 'arriving' || phase === 'checking' || phase === 'copying';
  const message = messages[phase];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let intersecting = true;
    const updateVisibility = () => setInView(intersecting && !document.hidden);
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
        intersecting = entry?.isIntersecting ?? false;
        updateVisibility();
      }, { threshold: 0.15 })
      : null;
    observer?.observe(root);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!inView) return;
    let next: Phase;
    let delay: number;
    if (phase === 'arriving') {
      next = mode === 'automatic' ? 'checking' : 'review';
      delay = 1000;
    } else if (phase === 'checking') {
      next = 'copying';
      delay = 1600;
    } else if (phase === 'copying') {
      next = 'copied';
      delay = 1100;
    } else {
      return;
    }
    const timer = window.setTimeout(() => setPhase(next), delay);
    return () => window.clearTimeout(timer);
  }, [phase, mode, attempt, inView]);

  function selectMode(nextMode: Mode) {
    if (nextMode === mode) return;
    setMode(nextMode);
    setPhase('arriving');
    setAttempt(value => value + 1);
  }

  function replay() {
    setPhase('arriving');
    setAttempt(value => value + 1);
  }

  function decide(next: 'copying' | 'skipped') {
    if (mode === 'manual' && phase === 'review') setPhase(next);
  }

  return (
    <div ref={rootRef} className={styles.preview} data-mode={mode}>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>Interactive preview</p>
        <div className={styles.switch} role="group" aria-label="Choose a copying mode">
          <span className={styles.switchIndicator} aria-hidden="true" />
          <button type="button" aria-pressed={!isManual} aria-controls="copy-mode-demo" onClick={() => selectMode('automatic')}>Automatic</button>
          <button type="button" aria-pressed={isManual} aria-controls="copy-mode-demo" onClick={() => selectMode('manual')}>Manual</button>
        </div>
        <h3>{isManual ? 'Every trade starts with your say.' : 'Your rules take it from here.'}</h3>
        <p className={styles.explanation}>{isManual
          ? 'Review each proposed trade and choose whether to follow it. Try approving or skipping the example.'
          : 'Set your allocation and risk limits. Sky copies the selected trader’s activity within those settings.'}</p>
        <dl className={styles.modeDetail}>
          <dt>Trade approval</dt>
          <dd>{isManual ? 'Your decision, every time' : 'Handled automatically'}</dd>
        </dl>
        <p className={styles.disclaimer}>An illustrative preview of how copying works.</p>
      </div>

      <div id="copy-mode-demo" className={styles.stage} aria-label={`${isManual ? 'Manual' : 'Automatic'} copying example`}>
        <div key={`${mode}-${attempt}`} className={styles.ticketStack}>
          <article className={styles.ticket} data-phase={phase}>
            <div className={styles.ticketHeader}>
              <p>Trader you follow</p>
              <span>Example trade</span>
            </div>
            <div className={styles.orderDetails}>
              <h4>Buy shares</h4>
              <p>Example stock</p>
              <dl className={styles.tradeDetails}>
                <div><dt>Trade size</dt><dd>Based on your allocation</dd></div>
                <div><dt>Copying mode</dt><dd>{isManual ? 'Manual approval' : 'Automatic'}</dd></div>
              </dl>
            </div>
            <div className={styles.status} role="status" aria-live="polite" aria-atomic="true">
              <span className={styles.statusMark} aria-hidden="true">
                {phase === 'copied' ? (
                  <svg viewBox="0 0 24 24" fill="none"><path d="m6 12 4 4 8-8" /></svg>
                ) : phase === 'skipped' ? <span>−</span> : isWorking ? <span className={styles.spinner} /> : <span className={styles.reviewMark}>?</span>}
              </span>
              <div><p className={styles.statusTitle}>{message.title}</p><p className={styles.statusDescription}>{message.description}</p></div>
            </div>
            {isManual && (
              <div className={styles.actions}>
                <button type="button" className={styles.approve} disabled={phase !== 'review'} onClick={() => decide('copying')}>Approve</button>
                <button type="button" className={styles.skip} disabled={phase !== 'review'} onClick={() => decide('skipped')}>Skip</button>
              </div>
            )}
            <div className={styles.ticketFooter}>
              <span>{isComplete ? 'Example complete' : isManual ? 'You stay in control' : 'No individual approval needed'}</span>
              <button type="button" onClick={replay}>{isManual ? 'Try another' : 'Replay'} <span aria-hidden="true">↻</span></button>
            </div>
          </article>
        </div>
        <p className={styles.stageCaption}>Concept demo · Sample activity</p>
      </div>
    </div>
  );
}
