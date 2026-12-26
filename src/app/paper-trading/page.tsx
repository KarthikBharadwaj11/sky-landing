'use client';

import SectionDivider from '@/components/SectionDivider';
import { useScrollReveal } from '@/hooks/useScrollAnimations';

export default function PaperTradingPage() {
  useScrollReveal();

  const features = [
    {
      title: "Learn Trading",
      description: "Practice buying and selling stocks without any financial risk"
    },
    {
      title: "Test Strategies",
      description: "Experiment with different trading strategies and see what works"
    },
    {
      title: "Build Confidence",
      description: "Gain experience and confidence before using real money"
    }
  ];

  const benefits = [
    {
      title: "Risk-Free Learning",
      description: "Make mistakes and learn from them without losing real money. Perfect for beginners."
    },
    {
      title: "Real Market Data",
      description: "Explore market conditions and test your approach with live market data."
    },
    {
      title: "Practice Tools",
      description: "Use charts, virtual orders, and portfolio tracking to refine your approach."
    },
    {
      title: "Simulated Orders",
      description: "Place simulated orders and see how trades affect your virtual portfolio."
    }
  ];

  return (
    <main className="min-h-screen trading-background">
      <section className="pt-48 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center mb-8">
            <h1 className="text-5xl md:text-7xl font-bold gradient-shift leading-tight mb-6">
              Paper Trading
            </h1>
            <p className="text-xl md:text-2xl mb-8" style={{ color: 'var(--text-secondary)' }}>
              Practice with $100,000 in virtual money. Learn the markets and test your strategies without risking real funds.
            </p>
          </div>

          <div data-stagger className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div data-animate="fade-up" className="card p-6 text-center hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold mb-2 text-gradient">$100K</div>
              <div className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Virtual Balance</div>
            </div>
            <div data-animate="fade-up" className="card p-6 text-center hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold mb-2 text-gradient">Live</div>
              <div className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Market Data</div>
            </div>
            <div data-animate="fade-up" className="card p-6 text-center hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold mb-2 text-gradient">$0</div>
              <div className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Real Money Used</div>
            </div>
            <div data-animate="fade-up" className="card p-6 text-center hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold mb-2 text-gradient">Practice</div>
              <div className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Trading Tools</div>
            </div>
          </div>

          <SectionDivider spaced />

          {/* What is Paper Trading */}
          <div className="max-w-4xl mx-auto">
            <div data-animate="scale-in" className="card p-8">
              <h2 className="text-3xl font-bold mb-4 text-center text-gradient">What is Paper Trading?</h2>
              <p className="text-lg text-center mb-8" style={{ color: 'var(--text-secondary)' }}>
                Paper trading is a risk-free way to practice trading with virtual money. Test your strategies, learn the market, and build confidence before trading with real money.
              </p>

              <div data-stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <div key={index} data-animate="fade-up" className="glass-morphism p-6 rounded-xl hover:scale-105 transition-all duration-300">
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{feature.title}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <SectionDivider spaced />

          {/* Benefits */}
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 data-animate="fade-up" className="text-4xl font-bold text-gradient mb-4">Why Paper Trade?</h2>
              <p data-animate="fade-up" className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                The perfect way to start your trading journey
              </p>
            </div>

            <div data-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} data-animate="fade-up" className="card hover:scale-105 transition-all duration-300">
                  <div className="card-body text-center p-6">
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                      {benefit.title}
                    </h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <SectionDivider spaced />

          {/* How It Works */}
          <div className="max-w-4xl mx-auto">
            <div data-animate="scale-in" className="card p-8">
              <h2 className="text-3xl font-bold mb-4 text-center" style={{ color: 'var(--text-primary)' }}>How Paper Trading Will Work</h2>
              <p className="text-lg text-center mb-8" style={{ color: 'var(--text-secondary)' }}>
                Three steps to practice, learn, and refine your strategy
              </p>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Begin with a Virtual Balance</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Start with $100,000 in virtual money to explore your trading ideas.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Practice with Market Data</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Place simulated stock orders using live market data.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Track Your Performance</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Review your virtual trades, track your portfolio, and compare approaches.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
