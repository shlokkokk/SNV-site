'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'

const NAV_LINKS = [
  { href: '#academics', label: 'Academics' },
  { href: '#scholarship', label: 'S-NEST' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#contact', label: 'Admissions' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!navRef.current) return
    // Animate in after preloader
    gsap.fromTo(
      navRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 2.4 }
    )
  }, [])

  const toggleMenu = () => setMenuOpen((v) => !v)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav
        ref={navRef}
        className="navbar"
        style={{
          opacity: 0,
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          background: scrolled ? 'rgba(14,14,14,0.6)' : 'transparent',
          transition: 'backdrop-filter 0.4s ease, background 0.4s ease',
        }}
      >
        <Link href="#hero" className="navbar__logo" onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img
            src="/snv_logo_transparent.png"
            alt="Shree Narayan Vidhyalay"
            style={{ height: '34px', width: 'auto', display: 'block' }}
          />
          <span>Shree Narayan Vidhyalay</span>
        </Link>

        {/* Desktop links */}
        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="https://wa.me/919537575959"
          target="_blank"
          rel="noopener noreferrer"
          className="snest__cta"
          style={{ padding: '0.6rem 1.25rem', fontSize: '0.7rem' }}
        >
          Enquire Now
        </a>

        {/* Hamburger */}
        <button
          ref={hamburgerRef}
          className="navbar__hamburger"
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span
            style={{
              transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
              transition: 'transform 0.4s cubic-bezier(0.76, 0, 0.24, 1)',
            }}
          />
          <span
            style={{
              opacity: menuOpen ? 0 : 1,
              transition: 'opacity 0.3s ease',
            }}
          />
          <span
            style={{
              transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
              transition: 'transform 0.4s cubic-bezier(0.76, 0, 0.24, 1)',
            }}
          />
        </button>
      </nav>

      {/* Mobile overlay menu */}
      <div className={`mobile-nav${menuOpen ? ' open' : ''}`} role="dialog" aria-modal="true">
        <ul className="mobile-nav__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://wa.me/919537575959"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              style={{ color: 'var(--gold)' }}
            >
              Enquire
            </a>
          </li>
        </ul>
        <p className="mobile-nav__contact">95375 75959 · Waghodia Road, Vadodara</p>
      </div>
    </>
  )
}
