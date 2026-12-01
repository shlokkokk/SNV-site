'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact__title',
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: '.contact__title', start: 'top 80%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="contact" data-admissions-hide>
      <span className="contact__label">07 · Admissions</span>

      <h2 className="contact__title">
        Come, See the <em>Difference</em><br />
        Personal Attention Makes.
      </h2>

      <div className="contact__grid">
        <div className="contact__info-grid">
          <div className="contact__info__item contact__info__item--wide">
            <span className="contact__info__label">Address</span>
            <address
              className="contact__info__value"
              style={{ fontStyle: 'normal' }}
            >
              Shree Narayan Vidhyalay, Waghodia Road<br />
              Near Gurukul Char Rasta,<br />
              Waghodia-Dabhoi Ring Road, Vadodara
            </address>
          </div>

          {/* 3-Stage Editorial Admissions Milestone Ledger */}
          <div className="contact__ledger contact__info__item--wide" aria-label="Key Admissions Dates">
            <div className="contact__ledger-row">
              <div className="contact__ledger-date">
                <span className="contact__ledger-day">01</span>
                <span className="contact__ledger-mon">DEC</span>
              </div>
              <div className="contact__ledger-body">
                <strong className="contact__ledger-title">Admissions Open</strong>
                <span className="contact__ledger-sub">Academic Year 2027–28 · Nursery to Std 12</span>
              </div>
              <span className="contact__ledger-tag contact__ledger-tag--live">
                <span className="contact__ledger-dot" aria-hidden="true" />
                OPEN
              </span>
            </div>

            <div className="contact__ledger-row contact__ledger-row--featured">
              <div className="contact__ledger-date">
                <span className="contact__ledger-day">31</span>
                <span className="contact__ledger-mon">DEC</span>
              </div>
              <div className="contact__ledger-body">
                <strong className="contact__ledger-title">Early Bird Discount</strong>
                <span className="contact__ledger-sub">Nursery to Std 5 · Valid till 31st Dec 2026</span>
              </div>
              <span className="contact__ledger-tag contact__ledger-tag--gold">
                THIS MONTH ONLY
              </span>
            </div>

            <a href="#scholarship" className="contact__ledger-row contact__ledger-row--snet">
              <div className="contact__ledger-date">
                <span className="contact__ledger-day">03</span>
                <span className="contact__ledger-mon">JAN</span>
              </div>
              <div className="contact__ledger-body">
                <strong className="contact__ledger-title">SNET Scholarship Test</strong>
                <span className="contact__ledger-sub">Entrance Exam 2027 · Up to 100% off school fees</span>
              </div>
              <span className="contact__ledger-tag contact__ledger-tag--snet">
                UP TO 100% OFF ↗
              </span>
            </a>
          </div>

          <div className="contact__info__item contact__info__item--split">
            <span className="contact__info__label">Call or WhatsApp</span>
            <a href="tel:+919537575959" className="contact__info__value contact__info__value--nowrap">
              95375 75959
            </a>
          </div>

          <div className="contact__info__item contact__info__item--split">
            <span className="contact__info__label">Official Instagram</span>
            <a
              href="https://instagram.com/shreenarayan.vidhyalay"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__info__value contact__info__value--nowrap"
              style={{ color: 'var(--gold-light)' }}
            >
              @shreenarayan.vidhyalay&nbsp;↗
            </a>
          </div>
        </div>

        <div className="contact__action-col">
          <div className="contact__action-card">
            <div>
              <span className="contact__info__label" style={{ marginBottom: '0.85rem' }}>
                Campus Visit &amp; Enquiries
              </span>
              <p className="contact__summary">
                Visit the school, meet our team and see where your child&apos;s big dreams can grow.
                Admissions open for Nursery to KG, Std 1–8, Std 9–10, and Std 11–12 Science &amp; Commerce.
              </p>
            </div>

            <div className="contact__meta-strip">
              <div>
                <span className="contact__info__label">Visiting Hours</span>
                <span className="contact__info__value">Mon – Sat · 8:00 AM – 4:00 PM</span>
              </div>
              <div>
                <span className="contact__info__label">Batch Cap</span>
                <span className="contact__info__value">20–25 Students / Class</span>
              </div>
            </div>

            <div className="contact__ctas">
              <a
                href="https://wa.me/919537575959?text=Hi%2C%20I%20want%20to%20enquire%20about%20admissions"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn contact-btn--primary contact-btn--full"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.313-.141.625.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
                </svg>
                WhatsApp Us
              </a>

              <a
                href="https://maps.google.com/?q=Shree+Narayan+Vidhyalay+Waghodia+Road+Vadodara"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn contact-btn--secondary"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Get Directions
              </a>

              <a href="tel:+919537575959" className="contact-btn contact-btn--secondary">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M13 10.5c-1 1-2.5.5-3.5-.5L6 6.5C5 5.5 4.5 4 5.5 3L6.5 2 9 4.5l-1 1.5 2.5 2.5L12 7.5 14.5 10l-1.5 1z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
