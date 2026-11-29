'use client'

export default function AdmissionsTicker() {
  return (
    <div className="adm-ticker" role="complementary" aria-label="Admissions Live Alert">
      <div className="adm-ticker__inner">
        <div className="adm-ticker__pulse">
          <span className="adm-ticker__dot" aria-hidden="true" />
          <span className="adm-ticker__badge">ADMISSIONS OPEN</span>
        </div>
        <span className="adm-ticker__divider">|</span>
        <span className="adm-ticker__text">From 1st December 2026 · Nursery to Std 12</span>
        <span className="adm-ticker__divider">|</span>
        <span className="adm-ticker__highlight">No Extra Tuition Needed</span>
        <span className="adm-ticker__divider">|</span>
        <a href="tel:+919537575959" className="adm-ticker__phone">
          Call 95375 75959
        </a>
      </div>
    </div>
  )
}
