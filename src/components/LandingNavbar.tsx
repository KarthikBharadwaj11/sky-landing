'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useNavbarScroll } from '@/hooks/useScrollAnimations';

const navLinks = [
  { href: '/copy-trading', label: 'Copy Trading' },
  { href: '/paper-trading', label: 'Paper Trading' },
  { href: '/about', label: 'About' },
  { href: '/support', label: 'Support' },
];

export default function LandingNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useNavbarScroll();
  const pathname = usePathname();

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    }}>
      <nav aria-label="Main navigation" className={`site-nav${isScrolled ? ' scrolled' : ''}`}>
        <div className="nav-main">
          <Link href="/" className="site-logo" aria-label="Sky home" onClick={() => setIsMenuOpen(false)}>
            <Image src="/logo.png" alt="Sky" width={64} height={42} priority unoptimized />
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={`nav-link${pathname === link.href ? ' nav-link-active' : ''}`}
                aria-current={pathname === link.href ? 'page' : undefined}>
                {link.label}
              </Link>
            ))}
          </div>

          <button type="button" className="nav-menu-toggle md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation" aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div id="mobile-navigation" inert={!isMenuOpen} aria-hidden={!isMenuOpen}
          className={`md:hidden mobile-menu${isMenuOpen ? ' open' : ''}`}>
          <div>
            <div className="mobile-nav-links">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}
                  className={`nav-link${pathname === link.href ? ' nav-link-active' : ''}`}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
