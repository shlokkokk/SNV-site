export default function Footer() {
  const year = 2026

  return (
    <footer className="footer" data-admissions-hide>
      <span className="footer__bg-text" aria-hidden="true">SNV</span>

      <div className="footer__top">
        {/* Brand & Quick Contact Bento */}
        <div className="footer__brand-block">
          <div className="footer__brand-head">
            <img
              src="/snv_logo_transparent.png"
              alt=""
              width={36}
              height={48}
              className="footer__crest"
            />
            <div className="footer__logo">
              Shree Narayan Vidhyalay
              <span>Waghodia Road · Vadodara · Est. 51+ Years</span>
            </div>
          </div>

          <p className="footer__tagline">
            Complete learning within school hours — no extra tuition needed.
          </p>

          <div className="footer__quick-actions">
            <a href="tel:+919537575959" className="footer__pill footer__pill--gold">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>95375 75959</span>
            </a>

            <a
              href="https://wa.me/919537575959?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20admissions%20at%20Shree%20Narayan%20Vidhyalay."
              target="_blank"
              rel="noopener noreferrer"
              className="footer__pill footer__pill--ghost"
            >
              <span>WhatsApp</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* 2-Column Editorial Index (Side-by-side on mobile, clean grid on desktop) */}
        <nav className="footer__nav" aria-label="Footer navigation">
          <div className="footer__nav-col">
            <p className="footer__col-title">Academics</p>
            <ul>
              <li><a href="#academics">Nursery &amp; KG</a></li>
              <li><a href="#academics">Std 1 to 8</a></li>
              <li><a href="#academics">Std 9 &amp; 10</a></li>
              <li><a href="#academics">Std 11–12 Science</a></li>
              <li><a href="#academics">Std 11–12 Commerce &amp; Arts</a></li>
            </ul>
          </div>

          <div className="footer__nav-col footer__nav-col--bordered">
            <p className="footer__col-title">Institution</p>
            <ul>
              <li><a href="#facilities">Facilities &amp; Campus</a></li>
              <li><a href="#scholarship">SNET Scholarship</a></li>
              <li><a href="#admissions-announcement">Admissions &apos;27–28</a></li>
              <li><a href="#contact">Visit &amp; Contact</a></li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="footer__bottom">
        <p className="footer__copy">
          © {year} Shree Narayan Vidhyalay, Waghodia Road, Vadodara.
        </p>
        <div className="footer__social">
          <a
            href="https://instagram.com/shreenarayan.vidhyalay"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Shree Narayan Vidhyalay on Instagram"
            className="footer__ig-link"
          >
            <span>@shreenarayan.vidhyalay</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
