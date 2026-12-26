'use client';

import FeatureCard from '@/components/FeatureCard';
import SectionDivider from '@/components/SectionDivider';
import { useScrollReveal } from '@/hooks/useScrollAnimations';

export default function CopyTradingPage() {
  useScrollReveal();

  const features = [
    {
      title: "Automatic Copying",
      description: "Copy a chosen trader's trades proportionally, based on your settings."
    },
    {
      title: "Risk Control",
      description: "Manage your exposure with risk limits, stop-loss settings, and allocation controls."
    },
    {
      title: "Learn from Other Traders",
      description: "Explore traders' reasoning, analysis, and market insights to support your learning."
    },
    {
      title: "Social Trading",
      description: "Connect with other traders, ask questions, and share approaches."
    },
    {
      title: "Transparent Performance",
      description: "Review trading history, performance metrics, and risk information in one clear view."
    },
    {
      title: "Flexible Copy Settings",
      description: "Pause copying and adjust your preferences as your needs change."
    }
  ];

  return (
    <main className="min-h-screen trading-background">
      <section className="pt-48 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold gradient-shift leading-tight mb-6">
              Copy Trading Made Simple
            </h1>
            <p className="text-xl md:text-2xl mb-8" style={{ color: 'var(--text-secondary)' }}>
              Follow other traders, explore their strategies, and manage how you copy their trades.
            </p>
          </div>


          <SectionDivider spaced />

          {/* Features */}
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 data-animate="fade-up" className="text-4xl font-bold text-gradient mb-4">Why Copy Trading?</h2>
              <p data-animate="fade-up" className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                Learn from other traders with flexible copying and risk controls.
              </p>
            </div>

            <div data-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <FeatureCard key={index} title={feature.title} description={feature.description} />
              ))}
            </div>
          </div>

          <SectionDivider spaced />

          {/* How It Works */}
          <div className="max-w-4xl mx-auto">
            <div data-animate="scale-in" className="card p-8">
              <h2 className="text-3xl font-bold mb-4 text-center" style={{ color: 'var(--text-primary)' }}>How Copy Trading Will Work</h2>
              <p className="text-lg text-center mb-8" style={{ color: 'var(--text-secondary)' }}>
                Four steps to find a trader and set up your copy preferences
              </p>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Browse Expert Traders</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Explore trader profiles, trading history, and strategies.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Select a Trader to Copy</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Choose a trader based on your goals and risk preferences.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Set Your Parameters</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Set an allocation, choose a copying mode, and adjust your preferences.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-white font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Start Copying</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Monitor copied trades, review performance, and update your settings.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SectionDivider spaced />

          {/* Copy Trading Modes */}
          <div className="max-w-4xl mx-auto">
            <h2 data-animate="fade-up" className="text-3xl font-bold mb-4 text-center" style={{ color: 'var(--text-primary)' }}>Copy Trading Modes</h2>
            <p data-animate="fade-up" className="text-lg text-center mb-8" style={{ color: 'var(--text-secondary)' }}>
              Two ways to manage how trades are copied.
            </p>

            <div data-stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div data-animate="fade-up" className="card p-6">
                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Automatic Copying</h3>
                <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                  Copy a chosen trader&apos;s trades automatically, within your configured settings.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span style={{ color: 'var(--text-secondary)' }}>Automatic copying based on your settings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span style={{ color: 'var(--text-secondary)' }}>No individual trade approval required</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span style={{ color: 'var(--text-secondary)' }}>Controls to pause or adjust copying</span>
                  </li>
                </ul>
              </div>

              <div data-animate="fade-up" className="card p-6">
                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Manual Approval</h3>
                <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                  Review each proposed trade and choose whether to approve it.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">✓</span>
                    <span style={{ color: 'var(--text-secondary)' }}>Review before executing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">✓</span>
                    <span style={{ color: 'var(--text-secondary)' }}>Full control over each trade</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">✓</span>
                    <span style={{ color: 'var(--text-secondary)' }}>Learn from expert strategies</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
