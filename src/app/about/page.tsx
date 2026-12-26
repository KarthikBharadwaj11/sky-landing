'use client';

import { CheckCircle } from 'lucide-react';
import FeatureCard from '@/components/FeatureCard';
import SectionDivider from '@/components/SectionDivider';
import { useScrollReveal } from '@/hooks/useScrollAnimations';

export default function AboutPage() {
  useScrollReveal();

  const values = [
    {
      title: "Security First",
      description: "Account security and data protection at the core of Sky's design."
    },
    {
      title: "User-Centric",
      description: "Clear design and useful tools centered on traders' needs, at every experience level."
    },
    {
      title: "Innovation",
      description: "AI-powered insights and collaborative tools to support more informed trading decisions."
    },
    {
      title: "Transparency",
      description: "Clear information about features, pricing, and how Sky works."
    }
  ];

  return (
    <main className="min-h-screen trading-background">
      {/* Hero Section */}
      <section className="pt-48 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold gradient-shift leading-tight mb-6">
              About Sky
            </h1>

            <p className="text-xl md:text-2xl mb-8" style={{ color: 'var(--text-secondary)' }}>
              Sky brings AI-powered insights, trading tools, and community learning together to help traders at every experience level make more informed decisions.
            </p>

          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div data-animate="fade-left">
                <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
                  Our Mission
                </h2>
                <p className="text-lg mb-6" style={{ color: 'var(--text-secondary)' }}>
                  At Sky, we believe that everyone should have access to professional-grade trading tools and education,
                  regardless of their experience level or account size.
                </p>
                <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
                  Our mission is to combine artificial intelligence, social learning,
                  and intuitive design to help traders research, practice, and make informed decisions.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6" style={{ color: 'var(--text-accent)' }} />
                    <span style={{ color: 'var(--text-primary)' }}>Accessible, commission-free stock trading</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6" style={{ color: 'var(--text-accent)' }} />
                    <span style={{ color: 'var(--text-primary)' }}>AI-powered insights and market research</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6" style={{ color: 'var(--text-accent)' }} />
                    <span style={{ color: 'var(--text-primary)' }}>Educational resources for every experience level</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6" style={{ color: 'var(--text-accent)' }} />
                    <span style={{ color: 'var(--text-primary)' }}>Email support from our team</span>
                  </div>
                </div>
              </div>

              <div data-animate="fade-right" className="card">
                <div className="card-body p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gradient mb-2">Our Vision</h3>
                  </div>
                  <p className="text-lg text-center" style={{ color: 'var(--text-secondary)' }}>
                    Empower our users to master their financial future through a transparent,
                    world-class ecosystem of intelligent trading tools.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 data-animate="fade-up" className="text-4xl font-bold text-gradient mb-4">Our Values</h2>
              <p data-animate="fade-up" className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                The principles that guide everything we do
              </p>
            </div>

            <div data-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <FeatureCard key={index} title={value.title} description={value.description} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 data-animate="fade-up" className="text-4xl font-bold text-gradient mb-4">Our Team</h2>
              <p data-animate="fade-up" className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                The people building Sky
              </p>
            </div>

            <div data-stagger className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div data-animate="fade-up" className="card hover:scale-105 transition-all duration-300">
                <div className="card-body text-center p-8">
                  <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-xl font-bold text-white">SS</span>
                  </div>
                  <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Sussma Srinivas</h3>
                  <p className="text-sm font-medium" style={{ color: 'var(--text-accent)' }}>Founder & CEO</p>
                  <a href="mailto:sussma.srinivas@skytrades.ai" className="mt-4 block text-sm break-all text-slate-300 hover:text-blue-400 transition-colors">
                    sussma.srinivas@skytrades.ai
                  </a>
                </div>
              </div>

              <div data-animate="fade-up" className="card hover:scale-105 transition-all duration-300">
                <div className="card-body text-center p-8">
                  <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-xl font-bold text-white">PN</span>
                  </div>
                  <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Prakash Nair</h3>
                  <p className="text-sm font-medium" style={{ color: 'var(--text-accent)' }}>CTO</p>
                  <a href="mailto:prakash.nair@skytrades.ai" className="mt-4 block text-sm break-all text-slate-300 hover:text-blue-400 transition-colors">
                    prakash.nair@skytrades.ai
                  </a>
                </div>
              </div>

              <div data-animate="fade-up" className="card hover:scale-105 transition-all duration-300">
                <div className="card-body text-center p-8">
                  <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-xl font-bold text-white">KS</span>
                  </div>
                  <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Karthik Surya</h3>
                  <p className="text-sm font-medium" style={{ color: 'var(--text-accent)' }}>IT Manager</p>
                  <a href="mailto:karthik.surya@skytrades.ai" className="mt-4 block text-sm break-all text-slate-300 hover:text-blue-400 transition-colors">
                    karthik.surya@skytrades.ai
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div data-animate="scale-in" className="card">
              <div className="card-body text-center p-8">
                <h3 className="text-3xl font-bold text-gradient mb-4">
                  Sky Is Coming Soon
                </h3>
                <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
                  Explore Sky&apos;s features and reach the team by email with any questions.
                </p>

              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
