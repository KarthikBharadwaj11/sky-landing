import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="footer-wordmark" aria-label="Sky home">Sky<span>.</span></Link>
            <p>Built for informed, connected trading.</p>
          </div>
          <nav aria-label="Footer navigation">
            <Link href="/copy-trading">Copy Trading</Link>
            <Link href="/paper-trading">Paper Trading</Link>
            <Link href="/about">About</Link>
            <Link href="/support">Support</Link>
          </nav>
          <a className="footer-email" href="mailto:support@skytrades.ai">support@skytrades.ai</a>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sky. All rights reserved.</p>
          <p>Powered by Market Minds LLC</p>
        </div>
      </div>
    </footer>
  );
}
