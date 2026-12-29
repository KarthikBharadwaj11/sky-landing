'use client';

import FeatureCard from '@/components/FeatureCard';
import PageHero from '@/components/PageHero';
import SectionDivider from '@/components/SectionDivider';
import StepList from '@/components/StepList';
import CopyModeComparison from '@/components/CopyModeComparison';
import { useScrollReveal } from '@/hooks/useScrollAnimations';

const features = [
  { title: 'Strategy profiles', description: 'Compare trading styles and strategy descriptions before choosing whom to follow.' },
  { title: 'Performance history', description: 'Assess an approach through past activity, performance metrics, and risk information.' },
  { title: 'Trader insights', description: 'Read the analysis and reasoning traders share behind their decisions.' },
  { title: 'Community discussions', description: 'Ask questions and exchange ideas with other participants.' },
  { title: 'Risk settings', description: 'Define your exposure with position limits and stop-loss preferences.' },
  { title: 'Copy management', description: 'Pause copying or adjust an allocation as your preferences change.' },
];

const steps = [
  { title: 'Compare approaches', description: "Start with a trader's style, track record, and risk profile." },
  { title: 'Make your selection', description: 'Choose the approach you want to follow.' },
  { title: 'Define your setup', description: 'Select a copying mode and set your allocation.' },
  { title: 'Follow the activity', description: 'Track copied trades and revisit your setup over time.' },
];

export default function CopyTradingPage() {
  useScrollReveal();

  return (
    <main className="trading-background">
      <PageHero eyebrow="Follow a strategy" title="Copy Trading Made Simple"
        description="Replicate a trader's activity in proportion to your allocation, with automatic copying or individual trade approval." />
      <SectionDivider />

      <section className="site-container content-section">
        <div data-animate="fade-up" className="section-heading">
          <h2>Understand who you follow</h2>
          <p>The information to assess a strategy and the controls to make it your own.</p>
        </div>
        <div data-stagger className="features-grid">
          {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </section>

      <SectionDivider />

      <section className="site-container content-section">
        <div data-animate="fade-up" className="section-heading">
          <h2>Automatic or manual?</h2>
          <p>Choose how much involvement you want in each trade.</p>
        </div>
        <CopyModeComparison />
      </section>

      <SectionDivider />

      <section className="site-container content-section split-section page-end">
        <div data-animate="fade-up" className="section-heading">
          <h2>How Copy Trading<br />Will Work</h2>
          <p>Find an approach, configure your account, and stay involved.</p>
        </div>
        <div data-animate="fade-up" className="card steps-panel"><StepList steps={steps} /></div>
      </section>
    </main>
  );
}
