import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const myMentees = [
  { id: 1, name: 'Rahul Verma', goal: 'Software Engineer', progress: 75, sessions: 8, nextSession: '2025-06-16 4:00 PM' },
  { id: 2, name: 'Meera Rao', goal: 'ML Engineer', progress: 55, sessions: 5, nextSession: '2025-06-17 5:00 PM' },
  { id: 3, name: 'Karan Joshi', goal: 'AI Researcher', progress: 40, sessions: 3, nextSession: '2025-06-18 3:00 PM' },
];

const mySessions = [
  { id: 1, mentee: 'Rahul Verma', date: '2025-06-16', time: '4:00 PM', topic: 'ML Project Review', status: 'Upcoming' },
  { id: 2, mentee: 'Meera Rao', date: '2025-06-14', time: '5:00 PM', topic: 'Interview Prep', status: 'Completed' },
  { id: 3, mentee: 'Karan Joshi', date: '2025-06-13', time: '3:00 PM', topic: 'Research Papers', status: 'Completed' },
  { id: 4, mentee: 'Rahul Verma', date: '2025-06-18', time: '4:00 PM', topic: 'Resume Review', status: 'Upcoming' },
];

export default function MentorDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [note, setNote] = useState({ mentee: '', text: '' });
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  const statusBadge = (status) => {
    const map = { Completed: 'badge-primary', Upcoming: 'badge-accent', Cancelled: 'badge-danger' };
    return <span className={`badge ${map[status] || 'badge-primary'}`}>{status}</span>;
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">Mentor<span>Path</span><br /><small style={{ fontSize: '0.72rem', opacity: 0.6 }}>Mentor Portal</small></div>
        <nav className="sidebar-menu">
          {[
            { id: 'dashboard', label: 'Overview' },
            { id: 'mentees', label: 'My Mentees' },
            { id: 'sessions', label: 'Sessions' },
            { id: 'availability', label: 'Availability' },
            { id: 'progress', label: 'Track Progress' },
          ].map(item => (
            <button key={item.id} className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`} onClick={() => setActiveTab(item.id)}>
              • {item.label}
            </button>
          ))}
          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '1rem 1.5rem' }} />
          <button className="sidebar-item" onClick={handleLogout}>⇥ Logout</button>
        </nav>
      </aside>

      <main className="dashboard-main">
        {activeTab === 'dashboard' && (
          <>
            <div className="dashboard-header">
              <h1>Welcome, {user?.name || 'Mentor'}</h1>
              <p>You have {mySessions.filter(s => s.status === 'Upcoming').length} upcoming sessions this week</p>
            </div>
            <div className="stats-grid">
              {[
                { label: 'My Mentees', value: myMentees.length },
                { label: 'Total Sessions', value: 16 },
                { label: 'Completed', value: 12 },
                { label: 'Avg. Rating', value: '4.9★' },
              ].map(s => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-value">{s.value}</div>
                </div>
              ))}
            </div>

            <div className="grid-2">
              <div className="card">
                <div className="section-title">Upcoming Sessions</div>
                {mySessions.filter(s => s.status === 'Upcoming').map(s => (
                  <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem 0', borderBottom: '1px solid #e2e8f0' }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{s.mentee}</div>
                      <div style={{ fontSize: '0.78rem', color: '#8896a5' }}>{s.topic}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 500 }}>{s.date}</div>
                      <div style={{ fontSize: '0.78rem', color: '#8896a5' }}>{s.time}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="section-title">Mentee Progress Overview</div>
                {myMentees.map(m => (
                  <div key={m.id} style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                      <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{m.name}</span>
                      <span style={{ fontSize: '0.82rem', color: '#4a5568' }}>{m.progress}%</span>
                    </div>
                    <div style={{ height: 6, background: '#e2e8f0', borderRadius: 3 }}>
                      <div style={{ width: `${m.progress}%`, height: '100%', background: '#1a3c5e', borderRadius: 3 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'mentees' && (
          <>
            <div className="dashboard-header">
              <h1>My Mentees</h1>
              <p>Students currently under your mentorship</p>
            </div>
            <div className="grid-2">
              {myMentees.map(m => (
                <div className="card card-hover" key={m.id}>
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <div className="avatar" style={{ background: '#e8f0f8', color: '#1a3c5e', width: 44, height: 44, fontSize: '0.85rem' }}>
                      {m.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{m.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#8896a5' }}>Goal: {m.goal}</div>
                    </div>
                  </div>
                  <div style={{ height: 6, background: '#e2e8f0', borderRadius: 3, marginBottom: '0.5rem' }}>
                    <div style={{ width: `${m.progress}%`, height: '100%', background: '#2d6a9f', borderRadius: 3 }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#8896a5', marginBottom: '0.75rem' }}>
                    <span>{m.progress}% complete</span>
                    <span>{m.sessions} sessions done</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#4a5568', marginBottom: '0.75rem' }}>
                    Next: {m.nextSession}
                  </div>
                  <button className="btn btn-outline btn-sm" onClick={() => { setNote({ mentee: m.name, text: '' }); setShowNoteModal(true); }}>
                    Add Progress Note
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'sessions' && (
          <>
            <div className="dashboard-header">
              <h1>My Sessions</h1>
              <p>All your mentorship sessions</p>
            </div>
            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Mentee</th><th>Topic</th><th>Date</th><th>Time</th><th>Status</th></tr></thead>
                  <tbody>
                    {mySessions.map(s => (
                      <tr key={s.id}>
                        <td style={{ fontWeight: 500 }}>{s.mentee}</td>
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

        {activeTab === 'availability' && (
          <>
            <div className="dashboard-header">
              <h1>Set Availability</h1>
              <p>Define your available time slots for sessions</p>
            </div>
            <div className="card" style={{ maxWidth: 560 }}>
              <div className="section-title">Weekly Schedule</div>
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
                <div key={day} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 0', borderBottom: '1px solid #e2e8f0' }}>
                  <span style={{ width: 100, fontWeight: 500, fontSize: '0.9rem' }}>{day}</span>
                  <select className="form-input" style={{ flex: 1 }}>
                    <option>Not Available</option>
                    <option>9:00 AM - 12:00 PM</option>
                    <option>2:00 PM - 5:00 PM</option>
                    <option>5:00 PM - 8:00 PM</option>
                    <option>All Day</option>
                  </select>
                </div>
              ))}
              <button className="btn btn-primary" style={{ marginTop: '1.25rem' }}>Save Availability</button>
            </div>
          </>
        )}

        {activeTab === 'progress' && (
          <>
            <div className="dashboard-header">
              <h1>Track Progress</h1>
              <p>Update and monitor each mentee's development</p>
            </div>
            {myMentees.map(m => (
              <div className="card" key={m.id} style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '1rem' }}>{m.name}</div>
                    <div style={{ fontSize: '0.82rem', color: '#8896a5' }}>{m.goal} • {m.sessions} sessions</div>
                  </div>
                  <span style={{ fontFamily: 'DM Serif Display', fontSize: '1.8rem', color: '#1a3c5e' }}>{m.progress}%</span>
                </div>
                <div style={{ height: 8, background: '#e2e8f0', borderRadius: 4, margin: '0.75rem 0' }}>
                  <div style={{ width: `${m.progress}%`, height: '100%', background: '#1a3c5e', borderRadius: 4 }} />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-primary btn-sm">Update Progress</button>
                  <button className="btn btn-outline btn-sm">View History</button>
                </div>
              </div>
            ))}
          </>
        )}
      </main>

      {/* Note Modal */}
      {showNoteModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card" style={{ width: 420, padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Add Progress Note</h3>
            <div className="form-group">
              <label className="form-label">Mentee</label>
              <input className="form-input" value={note.mentee} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">Note</label>
              <textarea className="form-input" rows={4} placeholder="Enter progress note..." value={note.text} onChange={e => setNote({ ...note, text: e.target.value })} />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-primary" onClick={() => setShowNoteModal(false)} style={{ flex: 1, justifyContent: 'center' }}>Save Note</button>
              <button className="btn btn-outline" onClick={() => setShowNoteModal(false)} style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
