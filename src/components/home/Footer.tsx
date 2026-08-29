'use client';

import Link from 'next/link';

export default function Footer() {
  const footerColumns = [
    {
      title: 'Platform',
      links: [
        { label: 'Solution', href: '#solution' },
        { label: 'How It Works', href: '#journey' },
        { label: 'Agristack Access Layer', href: '#architecture' },
        { label: 'Impact Metrics', href: '#impact' },
      ],
    },
    {
      title: 'DharaSetu Center',
      links: [
        { label: 'Center Login', href: '/center/login' },
        { label: 'Farmer Onboarding Portal', href: '/center/login' },
        { label: 'Wallet & Commission', href: '/center/login' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Contact: +91 8619152422', href: 'tel:+918619152422' },
        { label: 'Location: Bharatpur, Rajasthan', href: '#about' },
        { label: 'Founder: Yug Mittal', href: '#about' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '#consent' },
        { label: 'Terms of Service', href: '#consent' },
        { label: 'Data Governance Policy', href: '#consent' },
      ],
    },
  ];

  return (
    <footer style={{ background: '#090D16', borderTop: '1px solid #1E293B', padding: 'clamp(40px, 5vw, 60px) 16px 24px', color: '#94A3B8' }}>
      <div className="container-custom">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, marginBottom: 40 }}>
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  background: 'linear-gradient(135deg, #064E3B, #047857)',
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  fontWeight: 900,
                  color: '#F59E0B',
                  flexShrink: 0,
                }}
              >
                ध
              </div>
              <span style={{ fontSize: 18, fontWeight: 900, color: '#FFFFFF' }}>DharaSetu</span>
            </div>
            <p style={{ fontSize: 13, color: '#94A3B8', lineHeight: 1.6, marginBottom: 8 }}>
              Zameen Se Samriddhi Tak
            </p>
            <p style={{ fontSize: 11, color: '#64748B', lineHeight: 1.5 }}>
              Building a trusted and verified digital farmer network, starting from Bharatpur, Rajasthan.
            </p>
          </div>

          {/* Footer Columns */}
          {footerColumns.map((col, idx) => (
            <div key={idx}>
              <h4 style={{ fontSize: 12, fontWeight: 800, color: '#F1F5F9', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {col.links.map((link, i) => (
                  <li key={i}>
                    {link.href.startsWith('/') ? (
                      <Link href={link.href} style={{ fontSize: 12, color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} style={{ fontSize: 12, color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid #1E293B', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 11, color: '#64748B' }}>
            © {new Date().getFullYear()} DharaSetu. All rights reserved. • Designed & Built in Bharatpur, Rajasthan
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 11, color: '#64748B' }}>Assisted Digital Public Infrastructure</span>
            <Link href="/admin/login" style={{ fontSize: 11, color: '#475569', textDecoration: 'none' }}>
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
