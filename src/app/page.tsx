'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import FeatureCard from '@/components/FeatureCard';
import SectionDivider from '@/components/SectionDivider';
import { useScrollReveal } from '@/hooks/useScrollAnimations';

export default function LandingPage() {
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const fullText = 'Coming Soon';
  useScrollReveal();

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedText === fullText) {
      timeout = setTimeout(() => setIsDeleting(true), 2500);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && typedText === '') {
      timeout = setTimeout(() => setIsDeleting(false), 600);
      return () => clearTimeout(timeout);
    }

    timeout = setTimeout(() => {
      setTypedText(isDeleting
        ? fullText.slice(0, typedText.length - 1)
        : fullText.slice(0, typedText.length + 1)
      );
    }, isDeleting ? 80 : 180);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting]);

  const features = [
    {
      title: "Real-Time Market Data",
      description: "Live stock prices, interactive charts, and market indices in one place."
    },
    {
      title: "AI-Powered Trading Signals",
      description: "Explore market data and potential opportunities with AI-assisted analysis."
    },
    {
      title: "Copy Trading",
      description: "Follow traders, explore their strategies, and manage how you copy their trades."
    },
    {
      title: "Portfolio Management",
      description: "Track your portfolio, review performance, and manage risk with detailed analytics."
    },
    {
      title: "Mobile Trading",
      description: "A responsive trading experience for your phone, tablet, and desktop."
    },
    {
      title: "Paper Trading",
      description: "Practice with $100,000 in virtual money and live market data to test your strategies."
    },
    {
      title: "Learn",
      description: "Learn investing basics and trading strategies at your own pace with lessons, articles, and guides."
    },
    {
      title: "News & Sentiment",
      description: "Add context to your market research with financial news and AI-assisted sentiment analysis."
    },
    {
      title: "Commission-Free Trading",
      description: "Commission-free stock trading with transparent pricing. Full fee details shared before launch."
    }
  ];

  return (
    <main className="min-h-screen trading-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 pt-36 md:pt-48 pb-10 md:pb-12">
          <div className="max-w-6xl mx-auto text-center">

            <p className={`text-3xl md:text-5xl font-bold mb-6 text-gradient min-h-[1.6em] ${typedText === fullText && !isDeleting ? 'coming-soon-glow' : ''}`}>
              {typedText}<span className="typing-cursor">|</span>
            </p>

            <h1 className="text-6xl md:text-8xl font-bold gradient-shift leading-tight mb-8 flex items-center justify-center gap-3 flex-wrap">
              Trade Smarter with
              <Image
                src="/logo.png"
                alt="Sky Logo"
                width={110}
                height={44}
                className="inline-block translate-y-2"
                priority
                unoptimized
              />
            </h1>

            <p className="text-xl md:text-2xl mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Trading tools, AI-powered insights, and community learning in one place.
            </p>

          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Features Section */}
      <section id="features" className="pt-12 pb-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 data-animate="fade-up" className="text-5xl font-bold text-gradient mb-6">What&apos;s Coming to Sky</h2>
              <p data-animate="fade-up" className="text-xl" style={{ color: 'var(--text-secondary)' }}>
                Tools to research the markets, practice strategies, and trade with insight.
              </p>
            </div>

            <div data-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <FeatureCard key={index} title={feature.title} description={feature.description} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div data-animate="scale-in" className="card">
              <div className="card-body p-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>How Sky Will Work</h2>
                  <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
                    From setting up your account to exploring the markets
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <span className="shrink-0 pt-0.5 text-sm font-medium tabular-nums text-slate-400">01</span>
                    <div>
                      <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Claim Your Seat</h3>
                      <p style={{ color: 'var(--text-secondary)' }}>
                        Create your account and set up your trading profile.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="shrink-0 pt-0.5 text-sm font-medium tabular-nums text-slate-400">02</span>
                    <div>
                      <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Fund Your Future</h3>
                      <p style={{ color: 'var(--text-secondary)' }}>
                        Choose your funding method and manage your trading balance.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="shrink-0 pt-0.5 text-sm font-medium tabular-nums text-slate-400">03</span>
                    <div>
                      <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Trade with Intelligence</h3>
                      <p style={{ color: 'var(--text-secondary)' }}>
                        Explore the markets with trading tools, AI-powered insights, and a connected community.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* FAQ Section */}
      <section id="faq" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 data-animate="fade-up" className="text-5xl font-bold text-gradient mb-6">Frequently Asked Questions</h2>
              <p data-animate="fade-up" className="text-xl" style={{ color: 'var(--text-secondary)' }}>
                Product details and answers to common questions.
              </p>
            </div>

            <div data-animate="scale-in" className="glass-morphism rounded-xl p-12 text-center">
              <p className="text-2xl font-semibold text-gradient">FAQ coming at launch. Stay tuned.</p>
            </div>
          </div>
        </div>
      </section>


      <SectionDivider />

      {/* Market Minds */}
      <section className="py-10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
            Sky is powered by <span className="text-gradient">Market Minds LLC</span>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t" style={{ borderColor: 'var(--glass-border)' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="mb-4">
                  <span className="text-2xl font-bold text-gradient">Sky</span>
                </div>
                <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                  Trading tools, AI-powered insights, and community learning in one place.
                </p>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  © 2025 Sky Trading Platform. All rights reserved.
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Company</h4>
                <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <li><a href="#about" className="hover:text-blue-400 transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Press</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Legal</h4>
                <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Risk Disclosure</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Regulatory</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
