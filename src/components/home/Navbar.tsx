'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar({ onOpenPartnerModal }: { onOpenPartnerModal: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Solution', href: '#solution' },
    { label: 'How It Works', href: '#journey' },
    { label: 'Agristack', href: '#architecture' },
    { label: 'Impact', href: '#impact' },
    { label: 'About', href: '#about' },
  ];

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: scrolled ? 'rgba(255, 255, 255, 0.95)' : '#FFFFFF',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
          boxShadow: scrolled ? '0 4px 20px rgba(0, 0, 0, 0.05)' : 'none',
          transition: 'all 0.3s ease',
          width: '100%',
        }}
      >
        <div
          className="container-custom"
          style={{
            minHeight: '68px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }} aria-label="DharaSetu Homepage">
            <div
              style={{
                width: 40,
                height: 40,
                background: 'linear-gradient(135deg, #064E3B, #047857)',
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                fontWeight: 900,
                color: '#F59E0B',
                boxShadow: '0 4px 12px rgba(6, 78, 59, 0.2)',
                flexShrink: 0,
              }}
            >
              ध
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 'clamp(17px, 4vw, 20px)', fontWeight: 900, color: '#064E3B', letterSpacing: '-0.5px' }}>DharaSetu</span>
                <span className="hidden sm:inline-block" style={{ fontSize: 9, padding: '2px 6px', background: 'rgba(6, 78, 59, 0.08)', color: '#064E3B', borderRadius: 8, fontWeight: 700 }}>
                  PILOT
                </span>
              </div>
              <p className="hidden xs:block" style={{ fontSize: 9, color: '#64748B', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Zameen Se Samriddhi Tak
              </p>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex" style={{ alignItems: 'center', gap: 24 }} aria-label="Desktop Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#334155',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#064E3B')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#334155')}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={onOpenPartnerModal}
              className="hidden lg:inline-flex"
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: '#064E3B',
                background: 'transparent',
                border: '1px solid rgba(6, 78, 59, 0.3)',
                padding: '8px 14px',
                borderRadius: 8,
                cursor: 'pointer',
                transition: 'all 0.2s',
                minHeight: '40px',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(6, 78, 59, 0.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              Partner Inquiry
            </button>
            <Link
              href="/center/login"
              style={{
                padding: '8px 14px',
                background: 'linear-gradient(135deg, #064E3B, #047857)',
                color: 'white',
                borderRadius: 9,
                fontSize: 12,
                fontWeight: 800,
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(6, 78, 59, 0.2)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                minHeight: '40px',
                whiteSpace: 'nowrap',
              }}
            >
              <span>Center Login</span>
              <span>→</span>
            </Link>

            {/* Hamburger Button for Mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
              style={{
                background: 'none',
                border: 'none',
                fontSize: 22,
                cursor: 'pointer',
                padding: '8px 10px',
                color: '#064E3B',
                minHeight: '44px',
                minWidth: '44px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Toggle Mobile Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            style={{
              background: '#FFFFFF',
              borderTop: '1px solid #E2E8F0',
              padding: '16px 20px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              width: '100%',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: '#1E293B',
                  textDecoration: 'none',
                  padding: '10px 0',
                  borderBottom: '1px solid #F1F5F9',
                }}
              >
                {link.label}
              </a>
            ))}
            <div style={{ paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPartnerModal();
                }}
                style={{
                  padding: '12px',
                  background: '#F1F5F9',
                  color: '#064E3B',
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  minHeight: '44px',
                }}
              >
                Partner with DharaSetu
              </button>
              <Link
                href="/center/login"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '14px',
                  background: 'linear-gradient(135deg, #064E3B, #047857)',
                  color: 'white',
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 700,
                  textDecoration: 'none',
                  textAlign: 'center',
                  boxShadow: '0 4px 14px rgba(6, 78, 59, 0.3)',
                  minHeight: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                🏪 DharaSetu Center Login
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
