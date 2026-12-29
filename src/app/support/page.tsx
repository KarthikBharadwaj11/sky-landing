'use client';

import PageHero from '@/components/PageHero';
import SectionDivider from '@/components/SectionDivider';
import { useScrollReveal } from '@/hooks/useScrollAnimations';

const resources = [
  { title: 'Learning Center', description: 'Articles and lessons that explain investing concepts step by step.' },
  { title: 'Community Forum', description: 'Questions, experiences, and ideas shared between traders.' },
  { title: 'Video Tutorials', description: 'Visual walkthroughs to help you find your way around the platform.' },
];

export default function SupportPage() {
  useScrollReveal();

  return (
    <main className="trading-background">
      <PageHero eyebrow="Support" title="Contact Sky"
        description="Send a question, share feedback, or ask about the platform." />
      <SectionDivider />

      <section className="site-container content-section" aria-labelledby="email-support-heading">
        <div data-animate="fade-up" className="card support-email-panel">
          <div className="support-email-grid">
            <div>
              <h2 id="email-support-heading">Email support</h2>
              <p>Include a short description of your question and any details that could help us respond.</p>
            </div>
            <a href="mailto:support@skytrades.ai" className="support-email-link">
              <small>A direct line to our team</small>
              <span className="support-email-address">support@skytrades.ai</span>
              <span className="support-email-action">Send email <span aria-hidden="true">↗</span></span>
            </a>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section className="site-container content-section page-end">
        <div data-animate="fade-up" className="section-heading">
          <h2>Learn and connect</h2>
          <p>Coming soon.</p>
        </div>
        <div data-stagger className="features-grid">
          {resources.map((resource) => (
            <article key={resource.title} data-animate="fade-up" className="card resource-card">
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
