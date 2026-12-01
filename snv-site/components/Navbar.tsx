'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'

const WA_ENQUIRE = 'https://wa.me/919537575959?text=Hi%2C%20I%20want%20to%20enquire%20about%20admissions%20at%20Shree%20Narayan%20Vidhyalay'

const NAV_LINKS = [
  { href: '#academics', label: 'Academics' },
  { href: '#scholarship', label: 'SNET' },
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
      <nav
        ref={navRef}
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}${menuOpen ? ' navbar--menu-open' : ''}`}
        style={{ opacity: 0 }}
      >
        <Link href="#hero" className="navbar__logo" onClick={closeMenu}>
          <img
            src="/snv_logo_transparent.png"
            alt=""
            width={42}
            height={56}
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

        {/* Desktop Actions: Admission Status + Enquire CTA */}
        <div className="navbar__actions">
          <a
            href="#admissions-announcement"
            className="navbar__adm-badge"
            aria-label="Admissions Open for Academic Year 2027-28"
          >
            <span className="navbar__adm-dot" aria-hidden="true" />
            <span className="navbar__adm-text">Admissions Open &apos;27</span>
          </a>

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
        </div>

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

      {/* Mobile overlay menu */}
      <div
        className={`mobile-nav${menuOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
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
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.313-.141.625.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
              </svg>
              <span>Admissions &amp; Enquiry</span>
              <span className="mobile-nav__cta-arrow">↗</span>
            </a>

            <div className="mobile-nav__quick-row">
              <a
                href="https://maps.google.com/?q=Shree+Narayan+Vidhyalay+Waghodia+Road+Vadodara"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="mobile-nav__quick-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Directions</span>
              </a>

              <a
                href="tel:+919537575959"
                onClick={closeMenu}
                className="mobile-nav__quick-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call Now</span>
              </a>
            </div>

            <p className="mobile-nav__contact">95375 75959 · Waghodia Road, Vadodara</p>
          </div>
        </div>
      </div>
    </>
  )
}
