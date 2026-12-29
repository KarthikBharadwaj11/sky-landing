'use client';

import Link from 'next/link';
import Image from 'next/image';
import CopyTradingVisual from '@/components/CopyTradingVisual';
import StepList from '@/components/StepList';
import { useScrollReveal } from '@/hooks/useScrollAnimations';

const features = [
  { title: 'Real-Time Market Data', description: 'Live prices and charts for a clearer view of market activity.' },
  { title: 'AI-Powered Trading Signals', description: 'Bring market data into focus with AI-assisted research.' },
  { title: 'Portfolio Management', description: 'See how your positions and overall performance fit together.' },
  { title: 'Mobile Trading', description: 'A layout that adapts to your phone, tablet, or desktop.' },
  { title: 'Paper Trading', description: 'Try an idea with virtual funds before committing real money.' },
  { title: 'Learn', description: 'Build understanding with lessons and guides for different experience levels.' },
  { title: 'News & Sentiment', description: 'Read the news alongside the sentiment shaping market conversations.' },
  { title: 'Commission-Free Trading', description: 'Stock trading without commissions. Full fee details shared before launch.' },
];

const copyTradingFeatures = [
  { title: 'Discover traders', description: 'Find people whose trading approach matches your interests.' },
  { title: 'Understand the reasoning', description: 'Look beyond a trade to the thinking behind it.' },
  { title: 'Choose your involvement', description: 'Decide how much to allocate and how closely you want to follow.' },
];

const steps = [
  { title: 'Create your profile', description: 'Complete your registration and account setup.' },
  { title: 'Add funds', description: 'Review the available funding options and add to your balance.' },
  { title: 'Choose your approach', description: 'Decide between independent trading, copying, or a practice session.' },
];

export default function LandingPage() {
  useScrollReveal();

  return (
    <main className="trading-background">
      <section className="site-container home-hero">
        <p className="launch-announcement">
          <span className="sr-only">Launching soon</span>
          <span className="launch-writing" aria-hidden="true">
            <span className="launch-typed">Launching soon</span>
            <span className="launch-cursor" />
          </span>
        </p>
        <h1>
          <span className="hero-title-line">Trade smarter.</span>
          <span className="hero-brand-line">
            <span>With</span>
            <span className="hero-logo-frame">
              <Image src="/logo.png" alt="Sky" width={532} height={346} className="hero-logo" priority unoptimized />
            </span>
          </span>
        </h1>
        <p className="hero-description">Copy trading, AI-powered insights, and community learning in one place.</p>
        <Link href="/copy-trading" className="button-primary">Explore copy trading <span aria-hidden="true">↗</span></Link>
      </section>

      <section className="site-container section-space copy-focus" aria-labelledby="copy-focus-heading">
        <div data-animate="fade-up" className="section-heading">
          <p className="eyebrow">Copy Trading</p>
          <h2 id="copy-focus-heading">Learn from traders.<br />Choose your approach.</h2>
          <p>Discover different ways to trade and decide how closely you want to follow them.</p>
          <Link href="/copy-trading" className="text-link">See how copying works <span aria-hidden="true">↗</span></Link>
        </div>
        <div data-stagger className="copy-focus-details">
          {copyTradingFeatures.map((feature) => (
            <article key={feature.title} data-animate="fade-up">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
        <CopyTradingVisual />
      </section>

      <section id="features" className="site-container section-space">
        <div data-animate="fade-up" className="section-heading section-heading-split">
          <div><p className="eyebrow">Across the platform</p><h2>Your trading toolkit</h2></div>
          <p>Support for the research and practice behind each decision.</p>
        </div>

        <div data-stagger className="feature-summary-grid">
          {features.map((feature) => (
            <article key={feature.title} data-animate="fade-up" className="feature-summary">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="site-container section-space home-how">
        <div data-animate="fade-up" className="section-heading">
          <h2>How Sky Will Work</h2>
          <p>From account setup to your first session.</p>
        </div>
        <div data-animate="fade-up" className="card steps-panel"><StepList steps={steps} /></div>
      </section>

      <section className="site-container home-contact" data-animate="fade-up">
        <div><h2>Talk to the Sky team</h2><p>Product questions, feedback, or a conversation about the platform.</p></div>
        <Link href="/support" className="button-secondary">Contact us <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
