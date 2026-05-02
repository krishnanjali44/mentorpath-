import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../App.css';
import './AuthPages.css';

// Demo credentials for review purposes
const DEMO_USERS = [
  { email: 'admin@mentorpath.in', password: 'admin123', role: 'admin', name: 'Admin User' },
  { email: 'mentor@mentorpath.in', password: 'mentor123', role: 'mentor', name: 'Dr. Priya Sharma' },
  { email: 'mentee@mentorpath.in', password: 'mentee123', role: 'mentee', name: 'Rahul Verma' },
];

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const user = DEMO_USERS.find(u => u.email === form.email && u.password === form.password);
      if (user) {
        login(user);
        if (user.role === 'admin') navigate('/admin');
        else if (user.role === 'mentor') navigate('/mentor');
        else navigate('/mentee');
      } else {
        setError('Invalid email or password. Try demo credentials below.');
      }
      setLoading(false);
    }, 800);
  };

  const fillDemo = (role) => {
    const user = DEMO_USERS.find(u => u.role === role);
    setForm({ email: user.email, password: user.password });
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <Link to="/" className="navbar-brand" style={{ fontSize: '1.5rem' }}>
          Mentor<span>Path</span>
        </Link>
        <div className="auth-left-content">
          <h2>Welcome Back</h2>
          <p>Sign in to continue your mentorship journey</p>
          <div className="auth-features">
            {['Connect with expert mentors', 'Schedule sessions easily', 'Track your progress', 'Access alumni network'].map(f => (
              <div className="auth-feature" key={f}>
                <span className="auth-feature-icon">✓</span> {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card card">
          <h2 className="auth-title">Sign In</h2>
          <p className="auth-subtitle">Don't have an account? <Link to="/signup">Sign up free</Link></p>

          {/* Demo credentials */}
          <div className="demo-section">
            <p className="demo-label">Quick Demo Login:</p>
            <div className="demo-buttons">
              {['admin', 'mentor', 'mentee'].map(r => (
                <button key={r} className="btn btn-outline btn-sm" onClick={() => fillDemo(r)}>
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            {error && <div className="auth-error">{error}</div>}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
