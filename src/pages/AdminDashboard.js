import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const ICONS = {
  dashboard: '⊞', users: '👥', mentors: '🎓', sessions: '📅',
  progress: '📈', fees: '💰', logout: '⇥'
};

const mentees = [
  { id: 1, name: 'Rahul Verma', email: 'rahul@email.com', goal: 'Software Engineer', status: 'Active', mentor: 'Dr. Priya Sharma', progress: 75 },
  { id: 2, name: 'Sneha Patel', email: 'sneha@email.com', goal: 'Data Scientist', status: 'Active', mentor: 'Suresh Kumar', progress: 60 },
  { id: 3, name: 'Arjun Nair', email: 'arjun@email.com', goal: 'Product Manager', status: 'Pending', mentor: 'Unassigned', progress: 20 },
  { id: 4, name: 'Pooja Singh', email: 'pooja@email.com', goal: 'Full Stack Dev', status: 'Active', mentor: 'Rajan Mehta', progress: 88 },
];

const sessions = [
  { id: 1, mentor: 'Dr. Priya Sharma', mentee: 'Rahul Verma', date: '2025-06-15', time: '4:00 PM', status: 'Completed', topic: 'ML Project Review' },
  { id: 2, mentor: 'Rajan Mehta', mentee: 'Pooja Singh', date: '2025-06-16', time: '11:00 AM', status: 'Upcoming', topic: 'React Best Practices' },
  { id: 3, mentor: 'Suresh Kumar', mentee: 'Sneha Patel', date: '2025-06-17', time: '5:00 PM', status: 'Upcoming', topic: 'Data Analysis Techniques' },
  { id: 4, mentor: 'Anita Verma', mentee: 'Arjun Nair', date: '2025-06-14', time: '3:00 PM', status: 'Cancelled', topic: 'Career Roadmap' },
];

const mentorsList = [
  { id: 1, name: 'Dr. Priya Sharma', domain: 'AI & ML', mentees: 5, rating: 4.9, status: 'Active' },
  { id: 2, name: 'Rajan Mehta', domain: 'Full Stack', mentees: 4, rating: 4.8, status: 'Active' },
  { id: 3, name: 'Anita Verma', domain: 'Product', mentees: 3, rating: 4.9, status: 'Active' },
  { id: 4, name: 'Suresh Kumar', domain: 'Data Science', mentees: 6, rating: 4.7, status: 'Active' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [matchForm, setMatchForm] = useState({ mentee: '', mentor: '' });
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'mentees', label: 'Mentees' },
    { id: 'mentors', label: 'Mentors' },
    { id: 'sessions', label: 'Sessions' },
    { id: 'matching', label: 'Mentor Matching' },
    { id: 'progress', label: 'Progress Tracking' },
  ];

  const stats = [
    { label: 'Total Students', value: '1,248', change: '+12%' },
    { label: 'Active Mentors', value: '47', change: '+3%' },
    { label: 'Sessions This Month', value: '312', change: '+18%' },
    { label: 'Avg. Progress', value: '72%', change: '+5%' },
  ];

  const statusBadge = (status) => {
    const map = { Active: 'badge-success', Pending: 'badge-accent', Completed: 'badge-primary', Upcoming: 'badge-accent', Cancelled: 'badge-danger' };
    return <span className={`badge ${map[status] || 'badge-primary'}`}>{status}</span>;
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">Mentor<span>Path</span> <br /><small style={{ fontSize: '0.72rem', opacity: 0.6 }}>Admin Panel</small></div>
        <nav className="sidebar-menu">
          {menuItems.map(item => (
            <button key={item.id} className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`} onClick={() => setActiveTab(item.id)}>
              <span>{ICONS[item.id] || '•'}</span> {item.label}
            </button>
          ))}
          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '1rem 1.5rem' }} />
          <button className="sidebar-item" onClick={handleLogout}>
            <span>⇥</span> Logout
          </button>
        </nav>
      </aside>

      <main className="dashboard-main">

        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <>
            <div className="dashboard-header">
              <h1>Admin Dashboard</h1>
              <p>Welcome back! Here's what's happening on MentorPath today.</p>
            </div>

            <div className="stats-grid">
              {stats.map(s => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-change">↑ {s.change} this month</div>
                </div>
              ))}
            </div>

            <div className="grid-2">
              <div className="card">
                <div className="section-title">Recent Sessions</div>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Mentor</th><th>Mentee</th><th>Date</th><th>Status</th></tr></thead>
                    <tbody>
                      {sessions.slice(0, 3).map(s => (
                        <tr key={s.id}>
                          <td>{s.mentor}</td>
                          <td>{s.mentee}</td>
                          <td>{s.date}</td>
                          <td>{statusBadge(s.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card">
                <div className="section-title">Pending Matches</div>
                {mentees.filter(m => m.mentor === 'Unassigned').map(m => (
                  <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid #e2e8f0' }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{m.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#8896a5' }}>Goal: {m.goal}</div>
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => { setMatchForm({ mentee: m.name, mentor: '' }); setShowMatchModal(true); }}>
                      Assign Mentor
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* MENTEES */}
        {activeTab === 'mentees' && (
          <>
            <div className="dashboard-header">
              <h1>Manage Mentees</h1>
              <p>All registered students on the platform</p>
            </div>
            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Name</th><th>Email</th><th>Goal</th><th>Mentor</th><th>Progress</th><th>Status</th></tr></thead>
                  <tbody>
                    {mentees.map(m => (
                      <tr key={m.id}>
                        <td style={{ fontWeight: 500 }}>{m.name}</td>
                        <td style={{ color: '#8896a5' }}>{m.email}</td>
                        <td>{m.goal}</td>
                        <td>{m.mentor === 'Unassigned' ? <span style={{ color: '#e8a838' }}>Unassigned</span> : m.mentor}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ flex: 1, height: 6, background: '#e2e8f0', borderRadius: 3 }}>
                              <div style={{ width: `${m.progress}%`, height: '100%', background: '#2d6a9f', borderRadius: 3 }} />
                            </div>
                            <span style={{ fontSize: '0.78rem', color: '#4a5568' }}>{m.progress}%</span>
                          </div>
                        </td>
                        <td>{statusBadge(m.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* MENTORS */}
        {activeTab === 'mentors' && (
          <>
            <div className="dashboard-header">
              <h1>Manage Mentors</h1>
              <p>All active mentors on the platform</p>
            </div>
            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Name</th><th>Domain</th><th>Mentees</th><th>Rating</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    {mentorsList.map(m => (
                      <tr key={m.id}>
                        <td style={{ fontWeight: 500 }}>{m.name}</td>
                        <td><span className="badge badge-primary">{m.domain}</span></td>
                        <td>{m.mentees}</td>
                        <td>⭐ {m.rating}</td>
                        <td>{statusBadge(m.status)}</td>
                        <td><button className="btn btn-outline btn-sm">View Profile</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* SESSIONS */}
        {activeTab === 'sessions' && (
          <>
            <div className="dashboard-header">
              <h1>All Sessions</h1>
              <p>Manage and monitor all mentorship sessions</p>
            </div>
            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Mentor</th><th>Mentee</th><th>Topic</th><th>Date</th><th>Time</th><th>Status</th></tr></thead>
                  <tbody>
                    {sessions.map(s => (
                      <tr key={s.id}>
                        <td style={{ fontWeight: 500 }}>{s.mentor}</td>
                        <td>{s.mentee}</td>
                        <td>{s.topic}</td>
                        <td>{s.date}</td>
                        <td>{s.time}</td>
                        <td>{statusBadge(s.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* MATCHING */}
        {activeTab === 'matching' && (
          <>
            <div className="dashboard-header">
              <h1>Mentor Matching</h1>
              <p>Assign mentors to mentees based on their goals</p>
            </div>
            <div className="grid-2">
              <div className="card">
                <div className="section-title">Unmatched Mentees</div>
                {mentees.filter(m => m.mentor === 'Unassigned').map(m => (
                  <div key={m.id} style={{ padding: '1rem', background: '#fdf8f0', borderRadius: 8, marginBottom: '0.75rem', border: '1px solid #f5dfa0' }}>
                    <div style={{ fontWeight: 600 }}>{m.name}</div>
                    <div style={{ fontSize: '0.82rem', color: '#4a5568', margin: '0.25rem 0' }}>Goal: {m.goal}</div>
                    <button className="btn btn-accent btn-sm" onClick={() => { setMatchForm({ mentee: m.name, mentor: '' }); setShowMatchModal(true); }}>
                      Assign Mentor →
                    </button>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="section-title">Current Matches</div>
                {mentees.filter(m => m.mentor !== 'Unassigned').map(m => (
                  <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid #e2e8f0' }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{m.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#8896a5' }}>→ {m.mentor}</div>
                    </div>
                    <span className="badge badge-success">Matched</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* PROGRESS */}
        {activeTab === 'progress' && (
          <>
            <div className="dashboard-header">
              <h1>Progress Tracking</h1>
              <p>Monitor each student's development journey</p>
            </div>
            <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
              {mentees.map(m => (
                <div className="card" key={m.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{m.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#8896a5' }}>{m.goal}</div>
                    </div>
                    <span style={{ fontFamily: 'DM Serif Display', fontSize: '1.5rem', color: '#1a3c5e' }}>{m.progress}%</span>
                  </div>
                  <div style={{ height: 8, background: '#e2e8f0', borderRadius: 4, marginBottom: '0.75rem' }}>
                    <div style={{ width: `${m.progress}%`, height: '100%', background: m.progress >= 80 ? '#2e7d55' : m.progress >= 50 ? '#1a3c5e' : '#e8a838', borderRadius: 4, transition: 'width 0.5s' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#8896a5' }}>
                    <span>Mentor: {m.mentor}</span>
                    <span>{statusBadge(m.status)}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Match Modal */}
      {showMatchModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card" style={{ width: 400, padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Assign Mentor</h3>
            <div className="form-group">
              <label className="form-label">Mentee</label>
              <input className="form-input" value={matchForm.mentee} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">Select Mentor</label>
              <select className="form-input" value={matchForm.mentor} onChange={e => setMatchForm({ ...matchForm, mentor: e.target.value })}>
                <option value="">-- Choose Mentor --</option>
                {mentorsList.map(m => <option key={m.id} value={m.name}>{m.name} ({m.domain})</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <button className="btn btn-primary" onClick={() => setShowMatchModal(false)} style={{ flex: 1, justifyContent: 'center' }}>Confirm Match</button>
              <button className="btn btn-outline" onClick={() => setShowMatchModal(false)} style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
