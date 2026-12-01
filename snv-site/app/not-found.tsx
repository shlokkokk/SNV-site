import Link from 'next/link'
import Image from 'next/image'

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.5rem',
        textAlign: 'center',
        background: 'radial-gradient(ellipse at 50% 35%, #121829 0%, #080C14 70%, #05070B 100%)',
        color: '#F4EDE1',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Gold Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(90vw, 550px)',
          height: 'min(90vw, 550px)',
          background: 'radial-gradient(circle, rgba(200, 150, 62, 0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Official Crest */}
      <div style={{ marginBottom: '1.75rem', zIndex: 1 }}>
        <img
          src="/snv_logo_crest.webp"
          alt="Shree Narayan Vidhyalay"
          width={68}
          height={89}
          style={{
            height: 'clamp(4rem, 10vw, 5.5rem)',
            width: 'auto',
            display: 'block',
            margin: '0 auto',
            filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.6))',
          }}
        />
      </div>

      {/* Architectural Kicker */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.6rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          marginBottom: '1rem',
          zIndex: 1,
        }}
      >
        <span>◆</span>
        <span>ERROR 404 · PAGE NOT FOUND</span>
        <span>◆</span>
      </div>

      {/* Heading */}
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem, 6vw, 4.25rem)',
          fontWeight: 400,
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          color: '#FAF8F5',
          margin: '0 0 1rem 0',
          zIndex: 1,
        }}
      >
        Looking for Something at SNV?
      </h1>

      <p
        style={{
          maxWidth: '520px',
          margin: '0 auto 2.25rem',
          fontSize: 'clamp(0.95rem, 2vw, 1.05rem)',
          lineHeight: 1.6,
          color: 'rgba(244, 237, 225, 0.72)',
          zIndex: 1,
        }}
      >
        The page you are looking for may have moved or no longer exists. Explore our admissions, academics, and scholarships from the homepage or reach our administrative desk directly.
      </p>

      {/* Actions Grid */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1,
        }}
      >
        <Link
          href="/"
          className="btn-gold"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.85rem 1.6rem',
            fontSize: '0.82rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontWeight: 600,
            borderRadius: '4px',
            textDecoration: 'none',
          }}
        >
          <span>← Back to Homepage</span>
        </Link>

        <a
          href="tel:+919537575959"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.85rem 1.4rem',
            fontSize: '0.82rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontWeight: 500,
            borderRadius: '4px',
            border: '1px solid rgba(200, 150, 62, 0.4)',
            color: '#FAF8F5',
            background: 'rgba(255, 255, 255, 0.04)',
            backdropFilter: 'blur(8px)',
            textDecoration: 'none',
          }}
        >
          <span>Call 95375 75959</span>
        </a>

        <a
          href="https://wa.me/919537575959?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20admissions%20at%20Shree%20Narayan%20Vidhyalay."
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.85rem 1.25rem',
            fontSize: '0.82rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontWeight: 500,
            borderRadius: '4px',
            color: 'rgba(244, 237, 225, 0.7)',
            textDecoration: 'none',
          }}
        >
          <span>WhatsApp Enquiry ↗</span>
        </a>
      </div>
    </main>
  )
}
