'use client';

import {
  Mail,
  ArrowUpRight,
  Video,
  BookOpen,
  Users,
} from 'lucide-react';
import SectionDivider from '@/components/SectionDivider';
import { useScrollReveal } from '@/hooks/useScrollAnimations';

export default function SupportPage() {
  useScrollReveal();

  return (
    <main className="min-h-screen trading-background">
      {/* Hero Section */}
      <section className="pt-48 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold gradient-shift leading-tight mb-6">
              We&apos;re Here to Help
            </h1>

            <p className="text-xl md:text-2xl" style={{ color: 'var(--text-secondary)' }}>
              Questions about Sky? Reach our support team by email.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Email Support */}
      <section className="py-16" aria-labelledby="email-support-heading">
        <div className="container mx-auto px-4">
          <div data-animate="scale-in" className="support-email-panel max-w-4xl mx-auto">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div className="min-w-0">
                <div className="support-email-icon mb-6" aria-hidden="true">
                  <Mail className="w-6 h-6" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: 'var(--text-accent)' }}>
                  Email support
                </p>
                <h2 id="email-support-heading" className="text-3xl font-bold text-gradient mb-4">
                  A direct line to our team
                </h2>
                <p className="max-w-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Tell us what you need help with. Include a short description and any relevant details so we can help you faster.
                </p>
              </div>

              <a href="mailto:support@skytrades.ai" className="support-email-link min-w-0">
                <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Reach us at
                </span>
                <span className="block text-lg sm:text-xl font-semibold mt-2 break-words">
                  support@skytrades.ai
                </span>
                <span className="flex items-center gap-2 mt-5 text-sm font-semibold" style={{ color: 'var(--text-accent)' }}>
                  Send an email
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 data-animate="fade-up" className="text-4xl font-bold text-gradient mb-4">Frequently Asked Questions</h2>
              <p data-animate="fade-up" className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                Product details and answers to common questions.
              </p>
            </div>

            <div data-animate="scale-in" className="glass-morphism rounded-xl p-12 text-center max-w-4xl mx-auto">
              <p className="text-2xl font-semibold text-gradient">FAQ coming at launch. Stay tuned.</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Resources Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 data-animate="fade-up" className="text-4xl font-bold text-gradient mb-4">Additional Resources</h2>
              <p data-animate="fade-up" className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                More ways to learn about trading and connect with the community.
              </p>
            </div>

            <div data-stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div data-animate="fade-up" className="card hover:scale-105 transition-all duration-300">
                <div className="card-body text-center p-6">
                  <BookOpen className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--text-accent)' }} />
                  <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                    Learning Center
                  </h3>
                  <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
                    Guides and articles to help you learn about trading at your own pace.
                  </p>
                  <span className="coming-soon-badge">Coming soon</span>
                </div>
              </div>

              <div data-animate="fade-up" className="card hover:scale-105 transition-all duration-300">
                <div className="card-body text-center p-6">
                  <Users className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--text-accent)' }} />
                  <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                    Community Forum
                  </h3>
                  <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
                    A space for traders to ask questions, share experiences, and learn together.
                  </p>
                  <span className="coming-soon-badge">Coming soon</span>
                </div>
              </div>

              <div data-animate="fade-up" className="card hover:scale-105 transition-all duration-300">
                <div className="card-body text-center p-6">
                  <Video className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--text-accent)' }} />
                  <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                    Video Tutorials
                  </h3>
                  <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
                    Step-by-step walkthroughs of Sky and its features.
                  </p>
                  <span className="coming-soon-badge">Coming soon</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
