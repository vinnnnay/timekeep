'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';

const SPECIMEN_SLOTS = ['09:30', '10:00', '10:30', '11:00', '14:00', '14:30'];

const CAPABILITIES = [
  {
    code: '01',
    title: 'Event Types & Buffers',
    desc: 'Define 15, 30, or 60-minute sessions with custom URL slugs, pre/post meeting buffers, and Google Meet, phone, or in-person locations.',
  },
  {
    code: '02',
    title: 'Rules & Date Overrides',
    desc: 'Set multiple working windows per weekday, automatic timezone conversion for guests, and date-specific exceptions for holidays.',
  },
  {
    code: '03',
    title: 'Conflict-Safe Booking',
    desc: 'Slots are verified inside a database transaction at booking time, with confirmation emails and direct reschedule links.',
  },
  {
    code: '04',
    title: 'Schedule Assistant',
    desc: 'Ask about your upcoming week, summarize scheduled calls, or draft invitee updates using live database tools.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Configure your hours',
    desc: 'Set your weekly schedule, timezone, and the meeting types you want people to book.',
  },
  {
    step: '02',
    title: 'Share your link',
    desc: 'Send your personal booking URL. Guests view slots converted to their local clock.',
  },
  {
    step: '03',
    title: 'Confirm & manage',
    desc: 'Bookings appear in your dashboard immediately with options to reschedule or cancel.',
  },
];

export default function LandingPage() {
  const { user, loading } = useAuth();
  const [scrollY, setScrollY] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('10:30');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="landing">
      {/* ── Navbar ── */}
      <nav className={`landing-nav ${scrollY > 12 ? 'landing-nav--scrolled' : ''}`}>
        <div className="landing-nav-inner">
          <Link href="/" className="landing-nav-logo">
            <Image src="/logo.svg" alt="Daybook" width={28} height={28} />
            <span className="landing-nav-logo-text">Daybook</span>
          </Link>

          <div className="landing-nav-links">
            <a href="#capabilities" className="landing-nav-link">Capabilities</a>
            <a href="#workflow" className="landing-nav-link">Workflow</a>
            <Link href="/vinay/quick-chat" className="landing-nav-link">Public page</Link>
          </div>

          <div className="landing-nav-actions">
            {loading ? null : user ? (
              <Link href="/event-types" className="landing-btn landing-btn-primary">
                Open dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="landing-btn landing-btn-ghost">
                  Sign in
                </Link>
                <Link href="/signup" className="landing-btn landing-btn-primary">
                  Create account
                </Link>
              </>
            )}
          </div>

          <button
            className="landing-mobile-menu-btn"
            aria-label="Menu"
            onClick={() => setDrawerOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`landing-mobile-drawer ${drawerOpen ? 'landing-mobile-drawer--open' : ''}`}>
        <a href="#capabilities" className="landing-mobile-link" onClick={() => setDrawerOpen(false)}>Capabilities</a>
        <a href="#workflow" className="landing-mobile-link" onClick={() => setDrawerOpen(false)}>Workflow</a>
        <Link href="/vinay/quick-chat" className="landing-mobile-link" onClick={() => setDrawerOpen(false)}>Public page</Link>
        <div className="landing-mobile-actions">
          {loading ? null : user ? (
            <Link href="/event-types" className="landing-btn landing-btn-primary" style={{ width: '100%' }}>
              Open dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="landing-btn landing-btn-outline" style={{ width: '100%' }}>Sign in</Link>
              <Link href="/signup" className="landing-btn landing-btn-primary" style={{ width: '100%' }}>Create account</Link>
            </>
          )}
        </div>
      </div>

      {/* ── Split Hero ── */}
      <section className="tk-hero">
        <div className="tk-hero-inner">
          <div className="tk-hero-copy">
            <div className="tk-eyebrow">DAYBOOK · SCHEDULING WORKSPACE</div>
            <h1 className="tk-hero-title">
              Scheduling links, built without the noise.
            </h1>
            <p className="tk-hero-subtitle">
              Publish your availability once. Invitees pick an open slot in their own
              timezone and get an immediate confirmation—no back-and-forth threads.
            </p>
            <div className="tk-hero-actions">
              <Link href={user ? '/event-types' : '/signup'} className="landing-btn landing-btn-primary landing-btn-lg">
                {user ? 'Go to dashboard' : 'Start scheduling'}
              </Link>
              <Link href="/vinay/quick-chat" className="landing-btn landing-btn-outline landing-btn-lg">
                Try live booking page
              </Link>
            </div>
            <div className="tk-hero-meta">
              <span>Cookie-auth host portal</span>
              <span className="tk-meta-sep">/</span>
              <span>Zero-login guest booking</span>
              <span className="tk-meta-sep">/</span>
              <span>Timezone aware</span>
            </div>
          </div>

          {/* Interactive Booking Preview Card */}
          <div className="tk-specimen" aria-label="Interactive booking preview">
            <div className="tk-specimen-topbar">
              <span className="tk-specimen-url">daybook.app/vinay/quick-chat</span>
              <span className="tk-specimen-tz">Asia/Kolkata</span>
            </div>
            <div className="tk-specimen-body">
              <div className="tk-specimen-host">
                <div className="tk-specimen-avatar">V</div>
                <div>
                  <div className="tk-specimen-host-name">Vinay</div>
                  <div className="tk-specimen-event-title">15-Minute Quick Chat</div>
                </div>
              </div>

              <div className="tk-specimen-facts">
                <span>15 min</span>
                <span>Google Meet</span>
                <span>Mon–Fri · 09:00–17:00</span>
              </div>

              <div className="tk-specimen-slots-head">
                <span>Available slots</span>
                <span className="tk-specimen-date">Selected: {selectedSlot}</span>
              </div>

              <div className="tk-specimen-slots">
                {SPECIMEN_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`tk-specimen-slot ${selectedSlot === slot ? 'tk-specimen-slot--active' : ''}`}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <div className="tk-specimen-footer">
                <Link href="/vinay/quick-chat" className="tk-specimen-link">
                  Open interactive page →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Capabilities Matrix ── */}
      <section className="tk-section" id="capabilities">
        <div className="tk-section-inner">
          <div className="tk-section-head">
            <span className="tk-eyebrow">CAPABILITIES</span>
            <h2 className="tk-section-title">Everything needed to run your calendar</h2>
          </div>

          <div className="tk-cap-grid">
            {CAPABILITIES.map((cap) => (
              <div key={cap.code} className="tk-cap-cell">
                <div className="tk-cap-code">{cap.code}</div>
                <h3 className="tk-cap-title">{cap.title}</h3>
                <p className="tk-cap-desc">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Workflow Ledger ── */}
      <section className="tk-section tk-section--alt" id="workflow">
        <div className="tk-section-inner">
          <div className="tk-section-head">
            <span className="tk-eyebrow">WORKFLOW</span>
            <h2 className="tk-section-title">Three steps from setup to booked call</h2>
          </div>

          <div className="tk-workflow-grid">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.step} className="tk-workflow-col">
                <div className="tk-workflow-num">{item.step}</div>
                <h3 className="tk-workflow-title">{item.title}</h3>
                <p className="tk-workflow-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing CTA Strip ── */}
      <section className="tk-closing">
        <div className="tk-closing-inner">
          <div>
            <h2 className="tk-closing-title">Set up your booking link in minutes.</h2>
            <p className="tk-closing-desc">
              Create your host account, define your working hours, and share your page.
            </p>
          </div>
          <div className="tk-closing-actions">
            <Link href={user ? '/event-types' : '/signup'} className="landing-btn landing-btn-primary landing-btn-lg">
              {user ? 'Open dashboard' : 'Create free account'}
            </Link>
            {!user && (
              <Link href="/login" className="landing-btn landing-btn-outline landing-btn-lg">
                Sign in
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div className="landing-footer-brand">
            <div className="landing-footer-logo">
              <Image src="/logo.svg" alt="Daybook" width={22} height={22} />
              <span>Daybook</span>
            </div>
            <p className="landing-footer-tagline">
              Precision scheduling for hosts and invitees.
            </p>
          </div>

          <div className="landing-footer-links">
            <div className="landing-footer-col">
              <h4>Product</h4>
              <a href="#capabilities">Capabilities</a>
              <a href="#workflow">Workflow</a>
              <Link href="/vinay/quick-chat">Public demo</Link>
            </div>
            <div className="landing-footer-col">
              <h4>Account</h4>
              <Link href="/login">Sign in</Link>
              <Link href="/signup">Create account</Link>
            </div>
          </div>
        </div>
        <div className="landing-footer-bottom">
          <p>&copy; {new Date().getFullYear()} Daybook.</p>
        </div>
      </footer>
    </div>
  );
}
