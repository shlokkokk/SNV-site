export default function Footer() {
  const year = 2026

  return (
    <footer className="footer" data-admissions-hide>
      <span className="footer__bg-text" aria-hidden="true">SNV</span>

      <div className="footer__top">
        <div className="footer__logo">
          Shree Narayan Vidhyalay
          <span>Waghodia Road · Vadodara · Est. Legacy 51+ Years</span>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <div className="footer__nav-col">
            <h4>Academics</h4>
            <ul>
              <li><a href="#academics">Nursery & KG</a></li>
              <li><a href="#academics">Std 1 to 8</a></li>
              <li><a href="#academics">Std 9 & 10</a></li>
              <li><a href="#academics">Std 11–12 Science</a></li>
              <li><a href="#academics">Std 11–12 Commerce</a></li>
            </ul>
          </div>

          <div className="footer__nav-col">
            <h4>School</h4>
            <ul>
              <li><a href="#facilities">Facilities</a></li>
              <li><a href="#scholarship">SCOREX Scholarship</a></li>
              <li><a href="#contact">Admissions</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer__nav-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+919537575959">95375 75959</a></li>
              <li><a href="https://wa.me/919537575959" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="footer__bottom">
        <p className="footer__copy">
          © {year} Shree Narayan Vidhyalay, Waghodia Road, Vadodara. All rights reserved.
        </p>
        <div className="footer__social">
          <a href="https://instagram.com/shreenarayan.vidhyalay" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            Instagram (@shreenarayan.vidhyalay)
          </a>
        </div>
      </div>
    </footer>
  )
}
