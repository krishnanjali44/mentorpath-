import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../App.css';
import './AuthPages.css';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'mentee', phone: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API registration
    setTimeout(() => {
      login({ ...form });
      if (form.role === 'admin') navigate('/admin');
      else if (form.role === 'mentor') navigate('/mentor');
      else navigate('/mentee');
      setLoading(false);
    }, 800);
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <Link to="/" className="navbar-brand" style={{ fontSize: '1.5rem' }}>
          Mentor<span>Path</span>
        </Link>
        <div className="auth-left-content">
          <h2>Start Your Journey</h2>
          <p>Join thousands of students transforming their careers</p>
          <div className="auth-features">
            {['Free 30-min intro session', 'Expert mentor matching', 'Progress tracking tools', 'Alumni community access'].map(f => (
              <div className="auth-feature" key={f}>
                <span className="auth-feature-icon">✓</span> {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card card">
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Already have an account? <Link to="/login">Sign in</Link></p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" placeholder="Your full name"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" placeholder="you@example.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input type="tel" className="form-input" placeholder="+91 9876543210"
                value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">I am a</label>
              <select className="form-input" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                <option value="mentee">Student / Mentee</option>
                <option value="mentor">Mentor / Coach</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input type="password" className="form-input" placeholder="Create a strong password"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
