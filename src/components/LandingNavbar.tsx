'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useNavbarScroll } from '@/hooks/useScrollAnimations';

export default function LandingNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useNavbarScroll();
  const pathname = usePathname();

  const navLinks = [
    { href: '/copy-trading', label: 'Copy Trading' },
    { href: '/paper-trading', label: 'Paper Trading' },
    { href: '/about', label: 'About' },
    { href: '/support', label: 'Support' },
  ];

  return (
    <header className="fixed top-6 md:top-14 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-5xl">
      <div className="navbar-gradient-border rounded-2xl">
      <nav aria-label="Main navigation" className={`navbar-glass rounded-2xl ${isScrolled ? 'scrolled' : ''}`}>
        <div className="px-5 md:px-6 py-3">
          <div className="flex justify-between items-center gap-4">
            {/* Logo */}
            <Link href="/" className="hover:scale-105 transition-all duration-300 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Sky Logo"
                width={70}
                height={25}
                className="object-contain"
                priority
                unoptimized
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex flex-1 items-center justify-end space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${pathname === link.href ? 'nav-link-active' : ''}`}
                  aria-current={pathname === link.href ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div id="mobile-navigation" inert={!isMenuOpen} className={`md:hidden mobile-menu ${isMenuOpen ? 'open' : ''}`}>
            <div>
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex flex-col space-y-3 pb-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`nav-link px-4 py-3 text-left ${pathname === link.href ? 'nav-link-active' : ''}`}
                      aria-current={pathname === link.href ? 'page' : undefined}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      </div>
    </header>
  );
}
