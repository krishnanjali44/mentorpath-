import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';
import './LandingPage.css';

const mentors = [
  { name: 'Dr. Priya Sharma', role: 'AI & Machine Learning', exp: '12 yrs', rating: 4.9, sessions: 320, avatar: 'PS', color: '#1a3c5e' },
  { name: 'Rajan Mehta', role: 'Full Stack Development', exp: '8 yrs', rating: 4.8, sessions: 210, avatar: 'RM', color: '#2e7d55' },
  { name: 'Anita Verma', role: 'Product Management', exp: '10 yrs', rating: 4.9, sessions: 185, avatar: 'AV', color: '#6b3fa0' },
  { name: 'Suresh Kumar', role: 'Data Science', exp: '9 yrs', rating: 4.7, sessions: 270, avatar: 'SK', color: '#c0392b' },
];

const testimonials = [
  { name: 'Kavitha R.', batch: 'Alumni 2023', text: 'MentorPath helped me land my dream job at Google. My mentor guided me through every step of interview prep and career planning.', stars: 5 },
  { name: 'Amit Singh', batch: 'Alumni 2023', text: 'The structured mentorship program gave me clarity on my career path. Went from confused student to confident professional in 3 months.', stars: 5 },
  { name: 'Deepa Nair', batch: 'Alumni 2022', text: 'The progress tracking feature helped me stay accountable. My mentor always knew where I stood and what to focus on next.', stars: 5 },
  { name: 'Rohan Gupta', batch: 'Alumni 2024', text: 'Best investment I made in my career. The sessions were practical, focused and life-changing. Highly recommend MentorPath!', stars: 5 },
];

const plans = [
  {
    name: 'Starter',
    price: '₹2,499',
    period: '/month',
    desc: 'Perfect for students just beginning their mentorship journey',
    features: ['4 sessions/month (1hr each)', '1 mentor match', 'Goal setting & tracking', 'Email support', 'Session recordings'],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '₹4,999',
    period: '/month',
    desc: 'Most popular for serious career development',
    features: ['8 sessions/month', 'Up to 2 mentor matches', 'Progress dashboard', 'Priority support', 'Resume & interview review', 'Alumni network access'],
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '₹8,999',
    period: '/month',
    desc: 'Intensive coaching for accelerated growth',
    features: ['Unlimited sessions', 'Up to 4 mentor matches', 'Dedicated coach', '24/7 support', 'Mock interviews', 'Job placement assistance', 'Alumni events access'],
    highlighted: false,
  },
];

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    { q: 'How does mentor matching work?', a: 'Our admin team carefully reviews your profile, goals, and interests to match you with the most suitable mentor from our expert pool.' },
    { q: 'Can I switch my mentor?', a: 'Yes! If you feel a mentor is not the right fit, you can request a rematch. We want you to have the best experience.' },
    { q: 'Are sessions conducted online?', a: 'All sessions are conducted online via video call. You can schedule them at your convenience within your mentor\'s available slots.' },
    { q: 'Is there a free trial?', a: 'We offer a free 30-minute introductory session so you can experience MentorPath before committing to a plan.' },
  ];

  return (
    <div className="landing">
      {/* Navbar */}
      <nav className="navbar">
        <a href="/" className="navbar-brand">Mentor<span>Path</span></a>
        <div className="navbar-links">
          <a href="#mentors" className="nav-link">Mentors</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#alumni" className="nav-link">Alumni</a>
          <Link to="/login" className="nav-link">Login</Link>
          <Link to="/signup" className="btn btn-primary btn-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge badge badge-accent">🎓 Trusted by 1200+ Students</div>
          <h1 className="hero-title">
            Unlock Your Potential<br />
            <em>With Expert Mentorship</em>
          </h1>
          <p className="hero-subtitle">
            Connect with industry professionals, schedule 1-on-1 coaching sessions,
            and track your growth — all in one platform built for your success.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-primary btn-lg">Start Your Journey →</Link>
            <Link to="/login" className="btn btn-outline btn-lg">View Demo</Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><strong>1,200+</strong><span>Students</span></div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><strong>150+</strong><span>Mentors</span></div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><strong>8,500+</strong><span>Sessions</span></div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><strong>4.9★</strong><span>Rating</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card-float card">
            <div className="mentor-mini">
              <div className="avatar" style={{ background: '#e8f0f8', color: '#1a3c5e' }}>PS</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Dr. Priya Sharma</div>
                <div style={{ fontSize: '0.78rem', color: '#8896a5' }}>AI & Machine Learning</div>
              </div>
            </div>
            <div style={{ marginTop: '1rem', fontSize: '0.82rem', color: '#4a5568' }}>Next available: <strong>Today 4:00 PM</strong></div>
            <button className="btn btn-primary btn-sm" style={{ marginTop: '0.75rem', width: '100%' }}>Book Session</button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="page-container">
          <div className="section-header">
            <h2>How MentorPath Works</h2>
            <p>Get started in 3 simple steps</p>
          </div>
          <div className="steps-grid">
            {[
              { step: '01', title: 'Create Your Profile', desc: 'Sign up and tell us about your goals, interests, and the skills you want to develop.' },
              { step: '02', title: 'Get Matched', desc: 'Our team matches you with the perfect mentor based on your profile and aspirations.' },
              { step: '03', title: 'Grow & Track Progress', desc: 'Attend sessions, set goals, and watch your progress with our tracking dashboard.' },
            ].map((s) => (
              <div className="step-card card" key={s.step}>
                <div className="step-num">{s.step}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Mentors */}
      <section className="section section-gray" id="mentors">
        <div className="page-container">
          <div className="section-header">
            <h2>Meet Our Expert Mentors</h2>
            <p>Industry professionals dedicated to your growth</p>
          </div>
          <div className="mentors-grid">
            {mentors.map((m) => (
              <div className="mentor-card card card-hover" key={m.name}>
                <div className="mentor-avatar" style={{ background: m.color + '22', color: m.color }}>
                  {m.avatar}
                </div>
                <h3 className="mentor-name">{m.name}</h3>
                <p className="mentor-role">{m.role}</p>
                <div className="mentor-meta">
                  <span>⭐ {m.rating}</span>
                  <span>📅 {m.sessions} sessions</span>
                  <span>💼 {m.exp} exp</span>
                </div>
                <Link to="/signup" className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: '0.75rem' }}>
                  Connect
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section" id="pricing">
        <div className="page-container">
          <div className="section-header">
            <h2>Transparent Fee Structure</h2>
            <p>Choose a plan that fits your goals and budget</p>
          </div>
          <div className="pricing-grid">
            {plans.map((p) => (
              <div className={`pricing-card card ${p.highlighted ? 'pricing-featured' : ''}`} key={p.name}>
                {p.highlighted && <div className="pricing-badge">Most Popular</div>}
                <div className="pricing-name">{p.name}</div>
                <div className="pricing-price">{p.price}<span>{p.period}</span></div>
                <p className="pricing-desc">{p.desc}</p>
                <hr className="divider" />
                <ul className="pricing-features">
                  {p.features.map((f) => (
                    <li key={f}><span className="check">✓</span> {f}</li>
                  ))}
                </ul>
                <Link to="/signup" className={`btn ${p.highlighted ? 'btn-primary' : 'btn-outline'} btn-sm`} style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alumni Feedback */}
      <section className="section section-gray" id="alumni">
        <div className="page-container">
          <div className="section-header">
            <h2>Alumni Success Stories</h2>
            <p>Hear from students who transformed their careers</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div className="testimonial-card card" key={t.name}>
                <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="avatar" style={{ background: '#e8f0f8', color: '#1a3c5e', fontSize: '0.75rem' }}>
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{t.name}</div>
                    <div style={{ fontSize: '0.78rem', color: '#8896a5' }}>{t.batch}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="page-container" style={{ maxWidth: 720 }}>
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
          </div>
          {faqs.map((f, i) => (
            <div className="faq-item card" key={i} style={{ marginBottom: '0.75rem' }}>
              <button className="faq-question" onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                {f.q}
                <span>{activeFaq === i ? '−' : '+'}</span>
              </button>
              {activeFaq === i && <p className="faq-answer">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="page-container" style={{ textAlign: 'center' }}>
          <h2>Ready to Transform Your Career?</h2>
          <p>Join 1,200+ students already growing with MentorPath</p>
          <Link to="/signup" className="btn btn-accent btn-lg" style={{ marginTop: '1.5rem' }}>
            Get Started Today →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="page-container">
          <div className="footer-grid">
            <div>
              <div className="navbar-brand" style={{ fontSize: '1.2rem' }}>Mentor<span style={{ color: '#e8a838' }}>Path</span></div>
              <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#8896a5' }}>Empowering students through expert mentorship and coaching.</p>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Platform</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <a href="#mentors" style={{ color: '#8896a5', textDecoration: 'none', fontSize: '0.85rem' }}>Find Mentors</a>
                <a href="#pricing" style={{ color: '#8896a5', textDecoration: 'none', fontSize: '0.85rem' }}>Pricing</a>
                <Link to="/login" style={{ color: '#8896a5', textDecoration: 'none', fontSize: '0.85rem' }}>Login</Link>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Contact</div>
              <div style={{ color: '#8896a5', fontSize: '0.85rem' }}>support@mentorpath.in</div>
              <div style={{ color: '#8896a5', fontSize: '0.85rem', marginTop: '0.3rem' }}>+91 98765 43210</div>
            </div>
          </div>
          <hr className="divider" />
          <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#8896a5' }}>© 2025 MentorPath. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
