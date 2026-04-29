import { useState, useEffect } from 'react';

function SessionManagement() {
  const [sessions, setSessions] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    id: null,
    role: '',
    shortRole: '',
    avatar: '🌙',
    startingPrice: '',
    badges: '',
    prices: ''
  });

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = () => {
    try {
      const saved = localStorage.getItem('aether_sessions');
      if (saved) {
        setSessions(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error loading sessions:', e);
    }
  };

  const saveSessions = (updatedSessions) => {
    localStorage.setItem('aether_sessions', JSON.stringify(updatedSessions));
    setSessions(updatedSessions);
  };

  const handleAdd = () => {
    setEditingId('new');
    setFormData({
      id: Date.now(),
      role: '',
      shortRole: '',
      avatar: '🌙',
      startingPrice: 'from ₹',
      badges: '',
      prices: ''
    });
  };

  const handleEdit = (session) => {
    setEditingId(session.id);
    setFormData({
      ...session,
      badges: session.badges.join(', '),
      prices: session.prices.join(', ')
    });
  };

  const handleSave = () => {
    const sessionData = {
      ...formData,
      badges: formData.badges
        .split(',')
        .map((b) => b.trim())
        .filter(Boolean),
      prices: formData.prices
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
    };

    let updatedSessions;

    if (editingId === 'new') {
      updatedSessions = [...sessions, sessionData];
    } else {
      updatedSessions = sessions.map((s) =>
        s.id === editingId ? sessionData : s
      );
    }

    saveSessions(updatedSessions);
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this session?')) {
      const updatedSessions = sessions.filter((s) => s.id !== id);
      saveSessions(updatedSessions);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <div>
      <h2>Session Management</h2>

      <button onClick={handleAdd}>+ Add Session</button>

      {editingId && (
        <div>
          <input
            placeholder="Role"
            value={formData.role}
            onChange={(e) =>
              setFormData({ ...formData, role: e.target.value })
            }
          />

          <input
            placeholder="Short Role"
            value={formData.shortRole}
            onChange={(e) =>
              setFormData({ ...formData, shortRole: e.target.value })
            }
          />

          <input
            placeholder="Avatar"
            value={formData.avatar}
            onChange={(e) =>
              setFormData({ ...formData, avatar: e.target.value })
            }
          />

          <input
            placeholder="Starting Price"
            value={formData.startingPrice}
            onChange={(e) =>
              setFormData({
                ...formData,
                startingPrice: e.target.value
              })
            }
          />

          <input
            placeholder="Badges (comma separated)"
            value={formData.badges}
            onChange={(e) =>
              setFormData({ ...formData, badges: e.target.value })
            }
          />

          <input
            placeholder="Prices (comma separated)"
            value={formData.prices}
            onChange={(e) =>
              setFormData({ ...formData, prices: e.target.value })
            }
          />

          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      )}

      <ul>
        {sessions.map((s) => (
          <li key={s.id}>
            {s.avatar} {s.role} — {s.startingPrice}

            <button onClick={() => handleEdit(s)}>Edit</button>
            <button onClick={() => handleDelete(s.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SessionManagement;