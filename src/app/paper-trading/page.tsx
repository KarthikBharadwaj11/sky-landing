'use client';

import FeatureCard from '@/components/FeatureCard';
import PageHero from '@/components/PageHero';
import SectionDivider from '@/components/SectionDivider';
import StepList from '@/components/StepList';
import { useScrollReveal } from '@/hooks/useScrollAnimations';

const benefits = [
  { title: 'Learn the mechanics', description: 'Get familiar with prices, orders, and position sizing.' },
  { title: 'Compare strategies', description: 'Try different entry and exit ideas to see how they behave.' },
  { title: 'Build a routine', description: 'Develop a habit of reviewing trades before you commit real funds.' },
];
const steps = [
  { title: 'Open the practice account', description: 'Begin with the supplied virtual balance.' },
  { title: 'Place a simulated order', description: 'Use current market prices to explore a trade idea.' },
  { title: 'Reflect on the outcome', description: 'Review the position and consider what you would change next time.' },
];

export default function PaperTradingPage() {
  useScrollReveal();

  return (
    <main className="trading-background">
      <PageHero eyebrow="Practice" title="Paper Trading"
        description="Explore the market with a practice account and live market data.">
        <aside className="practice-balance" aria-label="Practice account balance">
          <p className="eyebrow">Your starting balance</p>
          <p className="practice-amount">$100,000</p>
          <p className="practice-caption">Virtual practice funds</p>
          <p className="practice-note">Real market prices. Simulated trades.</p>
        </aside>
      </PageHero>
      <SectionDivider />

      <section className="site-container content-section split-section">
        <div data-animate="fade-up" className="section-heading">
          <h2>What is Paper Trading?</h2>
        </div>
        <p data-animate="fade-up">Paper trading uses simulated orders instead of real transactions. Charts and portfolio tracking let you explore how different decisions affect a balance.</p>
      </section>

      <SectionDivider />

      <section className="site-container content-section">
        <div data-animate="fade-up" className="section-heading">
          <h2>Why Paper Trade?</h2>
        </div>
        <div data-stagger className="features-grid">
          {benefits.map((benefit) => <FeatureCard key={benefit.title} {...benefit} />)}
        </div>
      </section>

      <SectionDivider />

      <section className="site-container content-section split-section page-end">
        <div data-animate="fade-up" className="section-heading">
          <h2>How Paper Trading<br />Will Work</h2>
          <p>A simple cycle of trying an idea and learning from it.</p>
        </div>
        <div data-animate="fade-up" className="card steps-panel"><StepList steps={steps} /></div>
      </section>
    </main>
  );
}
