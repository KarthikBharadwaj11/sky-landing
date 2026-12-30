'use client';

import FeatureCard from '@/components/FeatureCard';
import PageHero from '@/components/PageHero';
import SectionDivider from '@/components/SectionDivider';
import { useScrollReveal } from '@/hooks/useScrollAnimations';

const values = [
  { title: 'Security First', description: 'Treat account access and personal information with care.' },
  { title: 'User-Centric', description: 'Keep everyday tasks clear and useful information within reach.' },
  { title: 'Innovation', description: 'Use technology to make research and learning more approachable.' },
  { title: 'Transparency', description: 'Explain features, pricing, and limitations in plain language.' },
];
const team = [
  { name: 'Sussma Srinivas', initials: 'SS', role: 'Founder & CEO', email: 'sussma.srinivas@skytrades.ai' },
  { name: 'Prakash Nair', initials: 'PN', role: 'CTO', email: 'prakash.nair@skytrades.ai' },
  { name: 'Karthik Surya', initials: 'KS', role: 'IT Manager', email: 'karthik.surya@skytrades.ai' },
];

export default function AboutPage() {
  useScrollReveal();

  return (
    <main className="trading-background">
      <PageHero eyebrow="Our people. Our purpose." title="About Sky"
        description="Meet the people behind Sky and the principles shaping the platform." />
      <SectionDivider />

      <section className="site-container content-section mission-section">
        <section data-animate="fade-up">
          <h2>Our Mission</h2>
          <p>At Sky, we believe that everyone should have access to professional-grade trading tools and education, regardless of their experience level or account size.</p>
          <p>Our mission is to combine artificial intelligence, social learning, and intuitive design to help traders research, practice, and make informed decisions.</p>
        </section>
        <section data-animate="fade-up">
          <h2>Our Vision</h2>
          <p>Empower our users to master their financial future through a transparent, world-class ecosystem of intelligent trading tools.</p>
        </section>
      </section>

      <SectionDivider />

      <section className="site-container content-section">
        <div data-animate="fade-up" className="section-heading"><h2>Our Values</h2></div>
        <div data-stagger className="features-grid features-grid-four">
          {values.map((value) => <FeatureCard key={value.title} {...value} />)}
        </div>
      </section>

      <SectionDivider />

      <section className="site-container content-section page-end">
        <div data-animate="fade-up" className="section-heading"><h2>Our Team</h2></div>
        <div data-stagger className="team-grid">
          {team.map((member) => (
            <article key={member.email} data-animate="fade-up" className="card team-card">
              <div className="team-card-top">
                <span className="team-monogram" aria-hidden="true">{member.initials}</span>
                <p className="team-role">{member.role}</p>
              </div>
              <h3>{member.name}</h3>
              <a href={`mailto:${member.email}`} className="team-email"><span>{member.email}</span><span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
