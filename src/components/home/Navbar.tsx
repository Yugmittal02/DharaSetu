'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  LogIn,
  Layers,
  Cpu,
  ShieldCheck,
  Sprout,
  Store,
  Handshake,
  MapPin,
  MessageSquare,
  Compass,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavbarProps {
  onOpenPartnerModal?: () => void;
}

interface DropdownItem {
  label: string;
  description: string;
  href?: string;
  sectionId?: string;
  routePath?: string;
  action?: 'partner';
  icon: LucideIcon;
}

interface NavItem {
  id: string;
  label: string;
  href?: string;
  sectionId?: string;
  matchSections: string[];
  matchPaths?: string[];
  children?: DropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/',
    sectionId: 'hero',
    matchSections: ['hero', 'problem'],
  },
  {
    id: 'solution',
    label: 'Our Solution',
    matchPaths: ['/farmer-services', '/platform'],
    matchSections: ['solution', 'services-live', 'architecture', 'consent', 'offline'],
    children: [
      {
        label: 'Access Layer Overview',
        description: 'How DharaSetu bridges digital agriculture and villages',
        href: '/#solution',
        sectionId: 'solution',
        icon: Layers,
      },
      {
        label: 'Farmer Services',
        description: 'Kisan profile, verification workflows, and local support',
        href: '/farmer-services',
        routePath: '/farmer-services',
        icon: Sprout,
      },
      {
        label: 'Platform & Data Governance',
        description: '4-layer architecture, consent controls, and status clarity',
        href: '/platform',
        routePath: '/platform',
        icon: Cpu,
      },
      {
        label: 'How It Works',
        description: '4-step assisted onboarding workflow at local centers',
        href: '/#journey',
        sectionId: 'journey',
        icon: ShieldCheck,
      },
    ],
  },
  {
    id: 'how-it-works',
    label: 'How It Works',
    href: '/#journey',
    sectionId: 'journey',
    matchSections: ['journey'],
  },
  {
    id: 'partners',
    label: 'For Partners',
    matchPaths: ['/become-a-center', '/partnerships'],
    matchSections: [
      'center-network',
      'stakeholders',
      'roadmap',
      'future-opportunities',
      'final-cta',
    ],
    children: [
      {
        label: 'Become a DharaSetu Center',
        description: 'Operate an assisted CSC / VLE rural village desk',
        href: '/become-a-center',
        routePath: '/become-a-center',
        icon: Store,
      },
      {
        label: 'FPO & Institutional Partnerships',
        description: 'Demand aggregation, cluster reporting & facilitation',
        href: '/partnerships',
        routePath: '/partnerships',
        icon: Handshake,
      },
      {
        label: 'Bharatpur Pilot Roadmap',
        description: 'Phased regional rollout across Eastern Rajasthan',
        href: '/#roadmap',
        sectionId: 'roadmap',
        icon: MapPin,
      },
      {
        label: 'Submit Partner Inquiry',
        description: 'Connect with our partnerships team in Bharatpur',
        action: 'partner',
        icon: MessageSquare,
      },
    ],
  },
  {
    id: 'about',
    label: 'About Us',
    matchPaths: ['/about', '/team'],
    matchSections: ['about', 'founder'],
    children: [
      {
        label: 'About DharaSetu',
        description: 'Mission, Bharatpur origin, and operating commitments',
        href: '/about',
        routePath: '/about',
        icon: Compass,
      },
      {
        label: 'Our Team',
        description: 'Leadership, CS builders & mentored internship cohort',
        href: '/team',
        routePath: '/team',
        icon: Users,
      },
    ],
  },
];

const OBSERVED_SECTION_IDS = [
  'hero',
  'problem',
  'solution',
  'journey',
  'architecture',
  'consent',
  'offline',
  'services-live',
  'center-network',
  'stakeholders',
  'roadmap',
  'future-opportunities',
  'about',
  'founder',
  'final-cta',
];

export default function Navbar({ onOpenPartnerModal }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedGroup, setMobileExpandedGroup] = useState<string | null>('solution');

  const navContainerRef = useRef<HTMLDivElement>(null);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

  // Track page scroll for subtle header surface transition
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track visible homepage section for accurate active state
  useEffect(() => {
    if (pathname !== '/') return;

    const elements = OBSERVED_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  // Close menus on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          mobileMenuButtonRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  // Smoothly scroll to section with sticky-header offset when on '/'
  const navigateToSection = useCallback(
    (sectionId?: string) => {
      setOpenDropdown(null);
      setMobileMenuOpen(false);

      if (!sectionId || pathname !== '/') return;

      const target = document.getElementById(sectionId);
      if (target) {
        const headerOffset = 80;
        const elementTop = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: Math.max(0, elementTop - headerOffset),
          behavior: 'smooth',
        });
        setActiveSection(sectionId);
      }
    },
    [pathname]
  );

  const handlePartnerAction = useCallback(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onOpenPartnerModal) {
      onOpenPartnerModal();
    } else {
      navigateToSection('final-cta');
    }
  }, [onOpenPartnerModal, navigateToSection]);

  const handleMouseEnterGroup = (id: string) => {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    setOpenDropdown(id);
  };

  const handleMouseLeaveGroup = () => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const isNavItemActive = (item: NavItem) =>
    (pathname === '/' && item.matchSections.includes(activeSection)) ||
    Boolean(item.matchPaths?.includes(pathname));

  return (
    <>
      <header
        ref={navContainerRef}
        className={`ds-nav ${scrolled ? 'ds-nav-scrolled' : ''}`}
      >
        <div className="ds-container ds-nav-inner">
          {/* LEFT: Existing DharaSetu Brand Mark & Identity */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault();
                navigateToSection('hero');
              }
            }}
            className="flex items-center gap-2.5 shrink-0 no-underline group"
            aria-label="DharaSetu Home"
          >
            <div
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl font-extrabold shadow-sm transition-transform duration-200 group-hover:scale-[1.03]"
              style={{
                backgroundColor: 'var(--ds-forest)',
                color: 'var(--ds-gold)',
                fontFamily: 'var(--ds-font-hindi)',
              }}
            >
              ध
            </div>
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-2">
                <span
                  className="text-lg sm:text-xl font-extrabold tracking-tight"
                  style={{
                    color: 'var(--ds-forest)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  DharaSetu
                </span>
                <span
                  className="hidden sm:inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase"
                  style={{
                    backgroundColor: 'var(--ds-forest-soft)',
                    color: 'var(--ds-forest)',
                    border: '1px solid var(--ds-border-forest)',
                  }}
                >
                  Pilot
                </span>
              </div>
              <span
                className="hidden sm:block text-[10px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Zameen Se Samriddhi Tak
              </span>
            </div>
          </Link>

          {/* CENTER: Desktop Navigation (>= 1024px) */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              const isOpen = openDropdown === item.id;

              if (item.children) {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => handleMouseEnterGroup(item.id)}
                    onMouseLeave={handleMouseLeaveGroup}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowDown' && !isOpen) {
                          e.preventDefault();
                          setOpenDropdown(item.id);
                        }
                      }}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      aria-controls={`nav-dropdown-${item.id}`}
                      className={`ds-nav-link gap-1.5 px-3 bg-transparent border-x-0 border-t-0 cursor-pointer ${
                        active ? 'ds-nav-link-active' : ''
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`nav-dropdown-${item.id}`}
                        role="menu"
                        aria-label={`${item.label} submenu`}
                        className="ds-nav-dropdown absolute left-0 top-full mt-2 w-80 z-50 animate-fadeIn"
                      >
                        <div className="flex flex-col gap-1">
                          {item.children.map((sub) => {
                            const Icon = sub.icon;

                            if (sub.action === 'partner') {
                              return (
                                <button
                                  key={sub.label}
                                  type="button"
                                  role="menuitem"
                                  onClick={handlePartnerAction}
                                  className="flex w-full items-start gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-[var(--ds-ivory-soft)] cursor-pointer border-0 bg-transparent"
                                >
                                  <span
                                    className="ds-icon-box mt-0.5 !h-9 !w-9"
                                    aria-hidden="true"
                                  >
                                    <Icon className="h-4 w-4" strokeWidth={1.85} />
                                  </span>
                                  <span className="flex flex-col">
                                    <span
                                      className="text-sm font-semibold"
                                      style={{ color: 'var(--ds-forest)' }}
                                    >
                                      {sub.label}
                                    </span>
                                    <span
                                      className="text-xs leading-snug"
                                      style={{ color: 'var(--ds-charcoal-muted)' }}
                                    >
                                      {sub.description}
                                    </span>
                                  </span>
                                </button>
                              );
                            }

                            return (
                              <Link
                                key={sub.label}
                                href={sub.href || '/'}
                                role="menuitem"
                                onClick={(e) => {
                                  if (pathname === '/' && sub.sectionId) {
                                    e.preventDefault();
                                    navigateToSection(sub.sectionId);
                                  } else {
                                    setOpenDropdown(null);
                                  }
                                }}
                                className="flex items-start gap-3 rounded-lg p-2.5 no-underline transition-colors hover:bg-[var(--ds-ivory-soft)]"
                              >
                                <span
                                  className="ds-icon-box mt-0.5 !h-9 !w-9"
                                  aria-hidden="true"
                                >
                                  <Icon className="h-4 w-4" strokeWidth={1.85} />
                                </span>
                                <span className="flex flex-col">
                                  <span
                                    className="text-sm font-semibold"
                                    style={{
                                      color:
                                        (pathname === '/' && activeSection === sub.sectionId) ||
                                        (sub.routePath && pathname === sub.routePath)
                                          ? 'var(--ds-forest)'
                                          : 'var(--ds-charcoal)',
                                    }}
                                  >
                                    {sub.label}
                                  </span>
                                  <span
                                    className="text-xs leading-snug"
                                    style={{ color: 'var(--ds-charcoal-muted)' }}
                                  >
                                    {sub.description}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href || '/'}
                  onClick={(e) => {
                    if (pathname === '/' && item.sectionId) {
                      e.preventDefault();
                      navigateToSection(item.sectionId);
                    }
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`ds-nav-link px-3 ${active ? 'ds-nav-link-active' : ''}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Desktop Actions + Mobile Login & Hamburger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Secondary Action: Center Login */}
            <Link
              href="/center/login"
              rel="nofollow"
              className="ds-btn ds-btn-secondary ds-btn-sm hidden sm:inline-flex"
            >
              <LogIn className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
              <span>Center Login</span>
            </Link>

            {/* Primary CTA (Desktop >= 1024px): Explore Services */}
            <Link
              href="/farmer-services"
              className="ds-btn ds-btn-primary ds-btn-sm hidden lg:inline-flex"
            >
              <span>Farmer Services</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>

            {/* Mobile Hamburger Control (< 1024px) */}
            <button
              ref={mobileMenuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center rounded-xl border transition-colors cursor-pointer"
              style={{
                minWidth: '44px',
                minHeight: '44px',
                backgroundColor: mobileMenuOpen ? 'var(--ds-forest)' : 'var(--ds-white)',
                color: mobileMenuOpen ? 'var(--ds-white)' : 'var(--ds-forest)',
                borderColor: mobileMenuOpen ? 'var(--ds-forest)' : 'var(--ds-border-strong)',
              }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer (< 1024px) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          id="mobile-navigation-drawer"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#112A1F]/50 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Sliding Panel */}
          <div
            data-lenis-prevent
            className="fixed inset-y-0 right-0 flex w-full max-w-[360px] flex-col shadow-2xl animate-fadeIn"
            style={{
              backgroundColor: 'var(--ds-ivory-soft)',
              borderLeft: '1px solid var(--ds-border)',
            }}
          >
            {/* Drawer Header */}
            <div
              className="flex items-center justify-between px-4 py-3.5"
              style={{
                borderBottom: '1px solid var(--ds-border)',
                backgroundColor: 'var(--ds-white)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-lg font-extrabold"
                  style={{
                    backgroundColor: 'var(--ds-forest)',
                    color: 'var(--ds-gold)',
                    fontFamily: 'var(--ds-font-hindi)',
                  }}
                >
                  ध
                </div>
                <div>
                  <div
                    className="text-base font-extrabold leading-none"
                    style={{
                      color: 'var(--ds-forest)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    DharaSetu
                  </div>
                  <div
                    className="text-[10px] font-semibold uppercase tracking-wider mt-0.5"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Zameen Se Samriddhi Tak
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  mobileMenuButtonRef.current?.focus();
                }}
                className="inline-flex items-center justify-center rounded-xl border cursor-pointer"
                style={{
                  minWidth: '44px',
                  minHeight: '44px',
                  backgroundColor: 'var(--ds-ivory)',
                  color: 'var(--ds-charcoal)',
                  borderColor: 'var(--ds-border)',
                }}
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Drawer Scrollable Links */}
            <nav
              className="flex-1 overflow-y-auto px-4 py-4 space-y-2"
              aria-label="Mobile menu links"
            >
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item);

                if (item.children) {
                  const expanded = mobileExpandedGroup === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border overflow-hidden"
                      style={{
                        backgroundColor: 'var(--ds-white)',
                        borderColor: active ? 'var(--ds-forest)' : 'var(--ds-border)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpandedGroup(expanded ? null : item.id)
                        }
                        aria-expanded={expanded}
                        className="flex w-full items-center justify-between px-4 py-3 text-left text-[15px] font-semibold bg-transparent border-0 cursor-pointer"
                        style={{
                          minHeight: '46px',
                          color: active ? 'var(--ds-forest)' : 'var(--ds-charcoal)',
                        }}
                      >
                        <span className="flex items-center gap-2">
                          {active && (
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: 'var(--ds-gold)' }}
                              aria-hidden="true"
                            />
                          )}
                          <span>{item.label}</span>
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            expanded ? 'rotate-180' : ''
                          }`}
                          style={{ color: 'var(--ds-charcoal-muted)' }}
                          aria-hidden="true"
                        />
                      </button>

                      {expanded && (
                        <div
                          className="px-2 pb-2 pt-1 space-y-1"
                          style={{ borderTop: '1px solid var(--ds-border-subtle)' }}
                        >
                          {item.children.map((sub) => {
                            const Icon = sub.icon;

                            if (sub.action === 'partner') {
                              return (
                                <button
                                  key={sub.label}
                                  type="button"
                                  onClick={handlePartnerAction}
                                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left bg-transparent border-0 cursor-pointer hover:bg-[var(--ds-ivory-soft)]"
                                  style={{ minHeight: '44px' }}
                                >
                                  <Icon
                                    className="h-4 w-4 shrink-0"
                                    style={{ color: 'var(--ds-forest)' }}
                                    aria-hidden="true"
                                  />
                                  <span
                                    className="text-sm font-medium"
                                    style={{ color: 'var(--ds-forest)' }}
                                  >
                                    {sub.label}
                                  </span>
                                </button>
                              );
                            }

                            return (
                              <Link
                                key={sub.label}
                                href={sub.href || '/'}
                                onClick={(e) => {
                                  if (pathname === '/' && sub.sectionId) {
                                    e.preventDefault();
                                    navigateToSection(sub.sectionId);
                                  } else {
                                    setMobileMenuOpen(false);
                                  }
                                }}
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 no-underline hover:bg-[var(--ds-ivory-soft)]"
                                style={{
                                  minHeight: '44px',
                                  backgroundColor:
                                    pathname === '/' && activeSection === sub.sectionId
                                      ? 'var(--ds-forest-soft)'
                                      : 'transparent',
                                }}
                              >
                                <Icon
                                  className="h-4 w-4 shrink-0"
                                  style={{ color: 'var(--ds-forest)' }}
                                  aria-hidden="true"
                                />
                                <span
                                  className="text-sm font-medium"
                                  style={{
                                    color:
                                      (pathname === '/' && activeSection === sub.sectionId) ||
                                      (sub.routePath && pathname === sub.routePath)
                                        ? 'var(--ds-forest)'
                                        : 'var(--ds-charcoal)',
                                  }}
                                >
                                  {sub.label}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    href={item.href || '/'}
                    onClick={(e) => {
                      if (pathname === '/' && item.sectionId) {
                        e.preventDefault();
                        navigateToSection(item.sectionId);
                      } else {
                        setMobileMenuOpen(false);
                      }
                    }}
                    aria-current={active ? 'page' : undefined}
                    className="flex items-center justify-between rounded-xl border px-4 py-3 text-[15px] font-semibold no-underline transition-colors"
                    style={{
                      minHeight: '46px',
                      backgroundColor: active ? 'var(--ds-forest-soft)' : 'var(--ds-white)',
                      borderColor: active ? 'var(--ds-forest)' : 'var(--ds-border)',
                      color: active ? 'var(--ds-forest)' : 'var(--ds-charcoal)',
                    }}
                  >
                    <span className="flex items-center gap-2">
                      {active && (
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: 'var(--ds-gold)' }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4"
                      style={{ color: 'var(--ds-charcoal-subtle)' }}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Drawer Footer Actions */}
            <div
              className="p-4 space-y-2.5"
              style={{
                borderTop: '1px solid var(--ds-border)',
                backgroundColor: 'var(--ds-white)',
              }}
            >
              <Link
                href="/farmer-services"
                onClick={() => setMobileMenuOpen(false)}
                className="ds-btn ds-btn-primary w-full"
              >
                <span>Farmer Services</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>

              <Link
                href="/center/login"
                onClick={() => setMobileMenuOpen(false)}
                className="ds-btn ds-btn-secondary w-full"
              >
                <LogIn className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                <span>Center Login</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
