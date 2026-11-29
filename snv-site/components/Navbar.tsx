'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'

const WA_ENQUIRE = 'https://wa.me/919537575959?text=Hi%2C%20I%20want%20to%20enquire%20about%20admissions%20at%20Shree%20Narayan%20Vidhyalay'

const NAV_LINKS = [
  { href: '#academics', label: 'Academics' },
  { href: '#scholarship', label: 'SCOREX' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#contact', label: 'Admissions' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled]     = useState(false)
  const [nearContact, setNearContact] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const contactEl = document.getElementById('contact')
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect()
        setNearContact(rect.top < window.innerHeight * 0.75)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!navRef.current) return
    gsap.fromTo(
      navRef.current,
      { opacity: 0, y: -16 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 2.4 }
    )
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const toggleMenu = () => setMenuOpen((v) => !v)
  const closeMenu  = () => setMenuOpen(false)

  return (
    <>
      {/* ── Desktop only: Fixed left-edge editorial admission blade ── */}
      <a
        href={WA_ENQUIRE}
        target="_blank"
        rel="noopener noreferrer"
        className="adm-left-blade"
        aria-label="Admissions Open — Enquire on WhatsApp"
      >
        <span className="adm-left-blade__dot" aria-hidden="true" />
        <span className="adm-left-blade__text">
          ADMISSIONS OPEN · 1 DEC 2026 · CALL 95375 75959
        </span>
        <span className="adm-left-blade__arrow" aria-hidden="true">↗</span>
      </a>

      <nav
        ref={navRef}
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}${menuOpen ? ' navbar--menu-open' : ''}`}
        style={{ opacity: 0 }}
      >
        <Link href="#hero" className="navbar__logo" onClick={closeMenu}>
          <img
            src="/snv_logo_transparent.png"
            alt="Shree Narayan Vidhyalay"
            className="navbar__crest"
          />
          <span className="navbar__brand">Shree Narayan Vidhyalay</span>
        </Link>

        {/* Desktop links */}
        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        {/* Desktop Enquire CTA */}
        <a
          href={WA_ENQUIRE}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar__enquire"
        >
          <span className="navbar__enquire-bracket">[</span>
          <span className="navbar__enquire-text">Enquire</span>
          <span className="navbar__enquire-arrow" aria-hidden="true">↗</span>
          <span className="navbar__enquire-bracket">]</span>
        </a>

        {/* Mobile Hamburger */}
        <button
          ref={hamburgerRef}
          className={`navbar__hamburger${menuOpen ? ' is-open' : ''}`}
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="navbar__ham-line navbar__ham-line--top" />
          <span className="navbar__ham-line navbar__ham-line--bottom" />
        </button>
      </nav>

      {/* ── Mobile: Right-side Enquire tab ── */}
      <a
        href={WA_ENQUIRE}
        target="_blank"
        rel="noopener noreferrer"
        className={`mobile-enquire-pill${menuOpen || nearContact ? ' is-hidden' : ''}`}
        aria-label="Enquire on WhatsApp"
      >
        <span className="mobile-enquire-pill__dot" aria-hidden="true" />
        <span className="mobile-enquire-pill__text">Enquire</span>
        <span className="mobile-enquire-pill__arrow" aria-hidden="true">↗</span>
      </a>

      {/* ── Mobile: Floating Admissions Badge (bottom-left corner) ── */}
      <a
        href={WA_ENQUIRE}
        target="_blank"
        rel="noopener noreferrer"
        className={`mobile-adm-badge${menuOpen || nearContact ? ' is-hidden' : ''}`}
        aria-label="Admissions Open — Enquire on WhatsApp"
      >
        <span className="mobile-adm-badge__live" aria-hidden="true">
          <span className="mobile-adm-badge__pulse" />
          <span className="mobile-adm-badge__dot" />
        </span>
        <span className="mobile-adm-badge__content">
          <span className="mobile-adm-badge__title">ADMISSIONS OPEN</span>
          <span className="mobile-adm-badge__sub">From 1st Dec 2026</span>
        </span>
      </a>

      {/* Mobile overlay menu */}
      <div className={`mobile-nav${menuOpen ? ' open' : ''}`} role="dialog" aria-modal="true">
        <div className="mobile-nav__inner">
          <span className="mobile-nav__eyebrow">Navigation · Est. 1974</span>
          <ul className="mobile-nav__links">
            {NAV_LINKS.map((link, idx) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  <span className="mobile-nav__num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="mobile-nav__label">{link.label}</span>
                  <span className="mobile-nav__arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-nav__footer">
            <a
              href={WA_ENQUIRE}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mobile-nav__cta"
            >
              <span>Admissions &amp; Enquiry</span>
              <span>↗</span>
            </a>
            <p className="mobile-nav__contact">95375 75959 · Waghodia Road, Vadodara</p>
          </div>
        </div>
      </div>
    </>
  )
}
