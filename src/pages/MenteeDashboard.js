import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const myGoals = [
  { id: 1, title: 'Complete React Course', deadline: '2025-07-01', done: true },
  { id: 2, title: 'Build Portfolio Project', deadline: '2025-07-15', done: false },
  { id: 3, title: 'Crack 3 Mock Interviews', deadline: '2025-07-30', done: false },
  { id: 4, title: 'Get LinkedIn Profile Reviewed', deadline: '2025-06-20', done: true },
];

const mySessionsData = [
  { id: 1, mentor: 'Dr. Priya Sharma', topic: 'ML Fundamentals', date: '2025-06-10', status: 'Completed', notes: 'Covered linear regression and feature selection.' },
  { id: 2, mentor: 'Dr. Priya Sharma', topic: 'Deep Learning Intro', date: '2025-06-17', status: 'Upcoming', notes: '' },
  { id: 3, mentor: 'Dr. Priya Sharma', topic: 'Career Roadmap', date: '2025-06-05', status: 'Completed', notes: 'Discussed 6-month plan for job readiness.' },
];

const availableMentors = [
  { id: 1, name: 'Dr. Priya Sharma', domain: 'AI & ML', rating: 4.9, slots: ['Mon 4PM', 'Wed 5PM', 'Fri 3PM'], avatar: 'PS', color: '#1a3c5e' },
  { id: 2, name: 'Rajan Mehta', domain: 'Full Stack', rating: 4.8, slots: ['Tue 11AM', 'Thu 2PM'], avatar: 'RM', color: '#2e7d55' },
  { id: 3, name: 'Anita Verma', domain: 'Product Mgmt', rating: 4.9, slots: ['Mon 10AM', 'Wed 4PM', 'Sat 11AM'], avatar: 'AV', color: '#6b3fa0' },
];

export default function MenteeDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [goals, setGoals] = useState(myGoals);
  const [showBookModal, setShowBookModal] = useState(false);
  const [bookForm, setBookForm] = useState({ mentor: '', slot: '', topic: '' });
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };
  const toggleGoal = (id) => setGoals(goals.map(g => g.id === id ? { ...g, done: !g.done } : g));
  const completedGoals = goals.filter(g => g.done).length;
  const progress = Math.round((completedGoals / goals.length) * 100);

  const statusBadge = (status) => {
    const map = { Completed: 'badge-primary', Upcoming: 'badge-accent' };
    return <span className={`badge ${map[status] || 'badge-primary'}`}>{status}</span>;
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">Mentor<span>Path</span><br /><small style={{ fontSize: '0.72rem', opacity: 0.6 }}>Student Portal</small></div>
        <nav className="sidebar-menu">
          {[
            { id: 'dashboard', label: 'My Dashboard' },
            { id: 'mentor', label: 'My Mentor' },
            { id: 'sessions', label: 'Sessions' },
            { id: 'goals', label: 'My Goals' },
            { id: 'progress', label: 'Progress' },
            { id: 'find', label: 'Find Mentors' },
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
              <h1>Hello, {user?.name || 'Student'} 👋</h1>
              <p>Keep going! You're {progress}% through your goals this month.</p>
            </div>

            <div className="stats-grid">
              {[
                { label: 'Goals Completed', value: `${completedGoals}/${goals.length}` },
                { label: 'Sessions Done', value: 2 },
                { label: 'Upcoming Sessions', value: 1 },
                { label: 'Overall Progress', value: `${progress}%` },
              ].map(s => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-value">{s.value}</div>
                </div>
              ))}
            </div>

            <div className="grid-2">
              <div className="card">
                <div className="section-title">My Progress</div>
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <div style={{ fontFamily: 'DM Serif Display', fontSize: '3rem', color: '#1a3c5e' }}>{progress}%</div>
                  <div style={{ fontSize: '0.85rem', color: '#8896a5', marginBottom: '1rem' }}>Overall completion</div>
                </div>
                <div style={{ height: 12, background: '#e2e8f0', borderRadius: 6 }}>
                  <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, #1a3c5e, #2d6a9f)', borderRadius: 6, transition: 'width 0.5s' }} />
                </div>

                <div style={{ marginTop: '1.5rem' }}>
                  {goals.map(g => (
                    <div key={g.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0', borderBottom: '1px solid #e2e8f0', cursor: 'pointer' }} onClick={() => toggleGoal(g.id)}>
                      <div style={{ width: 18, height: 18, borderRadius: 4, border: '2px solid', borderColor: g.done ? '#2e7d55' : '#e2e8f0', background: g.done ? '#2e7d55' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.7rem', flexShrink: 0 }}>
                        {g.done ? '✓' : ''}
                      </div>
                      <span style={{ fontSize: '0.88rem', textDecoration: g.done ? 'line-through' : 'none', color: g.done ? '#8896a5' : '#1a1f2e', flex: 1 }}>{g.title}</span>
                      <span style={{ fontSize: '0.75rem', color: '#8896a5' }}>{g.deadline}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <div className="section-title">Upcoming Sessions</div>
                {mySessionsData.filter(s => s.status === 'Upcoming').map(s => (
                  <div key={s.id} style={{ background: '#f0f5fc', borderRadius: 8, padding: '1rem', marginBottom: '0.75rem' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.topic}</div>
                    <div style={{ fontSize: '0.78rem', color: '#8896a5', margin: '0.2rem 0' }}>with {s.mentor}</div>
                    <div style={{ fontSize: '0.82rem', color: '#1a3c5e', fontWeight: 500 }}>📅 {s.date}</div>
                  </div>
                ))}

                <div className="section-title" style={{ marginTop: '1rem' }}>My Mentor</div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '0.75rem', background: '#f8f9fb', borderRadius: 8 }}>
                  <div className="avatar" style={{ background: '#e8f0f8', color: '#1a3c5e', width: 48, height: 48, fontSize: '0.9rem' }}>PS</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>Dr. Priya Sharma</div>
                    <div style={{ fontSize: '0.78rem', color: '#8896a5' }}>AI & Machine Learning</div>
                    <div style={{ fontSize: '0.78rem', color: '#2e7d55', marginTop: '0.2rem' }}>⭐ 4.9 • Available Mon & Wed</div>
                  </div>
                </div>
                <button className="btn btn-primary btn-sm" style={{ marginTop: '0.75rem', width: '100%', justifyContent: 'center' }} onClick={() => setShowBookModal(true)}>
                  Book Next Session
                </button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'sessions' && (
          <>
            <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div><h1>My Sessions</h1><p>All your mentorship sessions</p></div>
              <button className="btn btn-primary" onClick={() => setShowBookModal(true)}>+ Book Session</button>
            </div>
            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Mentor</th><th>Topic</th><th>Date</th><th>Status</th><th>Notes</th></tr></thead>
                  <tbody>
                    {mySessionsData.map(s => (
                      <tr key={s.id}>
                        <td style={{ fontWeight: 500 }}>{s.mentor}</td>
                        <td>{s.topic}</td>
                        <td>{s.date}</td>
                        <td>{statusBadge(s.status)}</td>
                        <td style={{ fontSize: '0.82rem', color: '#8896a5', maxWidth: 200 }}>{s.notes || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === 'goals' && (
          <>
            <div className="dashboard-header">
              <h1>My Goals</h1>
              <p>Track your personal development milestones</p>
            </div>
            <div className="card" style={{ maxWidth: 600 }}>
              {goals.map(g => (
                <div key={g.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 0', borderBottom: '1px solid #e2e8f0', cursor: 'pointer' }} onClick={() => toggleGoal(g.id)}>
                  <div style={{ width: 22, height: 22, borderRadius: 5, border: '2px solid', borderColor: g.done ? '#2e7d55' : '#e2e8f0', background: g.done ? '#2e7d55' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.8rem', flexShrink: 0 }}>
                    {g.done ? '✓' : ''}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500, textDecoration: g.done ? 'line-through' : 'none', color: g.done ? '#8896a5' : '#1a1f2e' }}>{g.title}</div>
                    <div style={{ fontSize: '0.78rem', color: '#8896a5' }}>Deadline: {g.deadline}</div>
                  </div>
                  {g.done && <span className="badge badge-success">Done</span>}
                </div>
              ))}
              <div style={{ padding: '0.75rem 0', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <input className="form-input" placeholder="Add a new goal..." style={{ flex: 1 }} />
                <button className="btn btn-primary btn-sm">Add</button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'progress' && (
          <>
            <div className="dashboard-header">
              <h1>My Progress</h1>
              <p>Track your development journey</p>
            </div>
            <div className="grid-2">
              <div className="card">
                <div className="section-title">Overall Progress</div>
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <div style={{ fontFamily: 'DM Serif Display', fontSize: '4rem', color: '#1a3c5e' }}>{progress}%</div>
                  <div style={{ color: '#8896a5', fontSize: '0.9rem' }}>Goals completed this month</div>
                </div>
                <div style={{ height: 10, background: '#e2e8f0', borderRadius: 5 }}>
                  <div style={{ width: `${progress}%`, height: '100%', background: '#1a3c5e', borderRadius: 5 }} />
                </div>
              </div>
              <div className="card">
                <div className="section-title">Session History</div>
                {mySessionsData.map(s => (
                  <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid #e2e8f0' }}>
                    <div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{s.topic}</div>
                      <div style={{ fontSize: '0.75rem', color: '#8896a5' }}>{s.date}</div>
                    </div>
                    {statusBadge(s.status)}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'find' && (
          <>
            <div className="dashboard-header">
              <h1>Find Mentors</h1>
              <p>Browse and connect with expert mentors</p>
            </div>
            <div className="grid-2">
              {availableMentors.map(m => (
                <div className="card card-hover" key={m.id}>
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <div className="avatar" style={{ background: m.color + '22', color: m.color, width: 52, height: 52, fontSize: '1rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {m.avatar}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '1rem' }}>{m.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#8896a5' }}>{m.domain}</div>
                      <div style={{ fontSize: '0.8rem', color: '#e8a838', marginTop: '0.2rem' }}>⭐ {m.rating}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#4a5568', marginBottom: '0.75rem' }}>
                    <strong>Available:</strong> {m.slots.join(' • ')}
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => { setBookForm({ mentor: m.name, slot: '', topic: '' }); setShowBookModal(true); }}>
                    Book Session
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'mentor' && (
          <>
            <div className="dashboard-header">
              <h1>My Mentor</h1>
            </div>
            <div className="card" style={{ maxWidth: 500 }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div className="avatar" style={{ background: '#e8f0f8', color: '#1a3c5e', width: 72, height: 72, fontSize: '1.2rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>PS</div>
                <div>
                  <h2 style={{ fontSize: '1.3rem' }}>Dr. Priya Sharma</h2>
                  <div style={{ color: '#8896a5', fontSize: '0.88rem' }}>AI & Machine Learning Expert</div>
                  <div style={{ color: '#e8a838', fontSize: '0.85rem', marginTop: '0.3rem' }}>⭐ 4.9 • 12 years experience</div>
                </div>
              </div>
              <hr className="divider" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#8896a5' }}>Email</span>
                  <span>priya.sharma@mentorpath.in</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#8896a5' }}>Sessions Together</span>
                  <span>3 sessions</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#8896a5' }}>Available Slots</span>
                  <span>Mon, Wed, Fri</span>
                </div>
              </div>
              <button className="btn btn-primary" style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }} onClick={() => setShowBookModal(true)}>
                Book a Session
              </button>
            </div>
          </>
        )}
      </main>

      {/* Book Session Modal */}
      {showBookModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card" style={{ width: 420, padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Book a Session</h3>
            <div className="form-group">
              <label className="form-label">Mentor</label>
              <select className="form-input" value={bookForm.mentor} onChange={e => setBookForm({ ...bookForm, mentor: e.target.value })}>
                <option value="">-- Select Mentor --</option>
                {availableMentors.map(m => <option key={m.id}>{m.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Topic</label>
              <input className="form-input" placeholder="What do you want to discuss?" value={bookForm.topic} onChange={e => setBookForm({ ...bookForm, topic: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Preferred Date</label>
              <input type="date" className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Preferred Time</label>
              <select className="form-input">
                <option>9:00 AM</option><option>11:00 AM</option><option>2:00 PM</option><option>4:00 PM</option><option>5:00 PM</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-primary" onClick={() => setShowBookModal(false)} style={{ flex: 1, justifyContent: 'center' }}>Confirm Booking</button>
              <button className="btn btn-outline" onClick={() => setShowBookModal(false)} style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
