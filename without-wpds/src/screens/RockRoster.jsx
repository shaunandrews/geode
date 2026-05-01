import React, { useState } from 'react';

const initialRocks = [
  { id: 1, name: 'Pebbles', status: 'Thriving', lastCheckIn: '2 hours ago', notes: 'Smooth and content.' },
  { id: 2, name: 'Boulder Jr.', status: 'Needs Attention', lastCheckIn: '3 days ago', notes: 'A little dusty.' },
  { id: 3, name: 'Granite Smith', status: 'Thriving', lastCheckIn: '1 day ago', notes: 'Sparkling.' },
  { id: 4, name: 'Slate', status: 'Vet Required', lastCheckIn: '2 weeks ago', notes: 'Hairline crack detected.' },
  { id: 5, name: 'Marble', status: 'Thriving', lastCheckIn: '5 hours ago', notes: 'Polished and proud.' },
  { id: 6, name: 'Quartz', status: 'Needs Attention', lastCheckIn: '6 days ago', notes: 'Low on minerals.' },
  { id: 7, name: 'Obsidian', status: 'Thriving', lastCheckIn: '1 hour ago', notes: 'Glassy disposition.' },
  { id: 8, name: 'Flint', status: 'Vet Required', lastCheckIn: '1 month ago', notes: 'Chipped edge.' },
  { id: 9, name: 'Sandy', status: 'Thriving', lastCheckIn: '4 hours ago', notes: 'Beachy and bright.' },
  { id: 10, name: 'Limestone Larry', status: 'Needs Attention', lastCheckIn: '2 days ago', notes: 'Slightly porous.' },
];

const statusStyles = {
  'Thriving': { bg: '#e6f6ec', fg: '#1f7a3b', border: '#b8e0c4' },
  'Needs Attention': { bg: '#fff5e0', fg: '#a86a00', border: '#f3d895' },
  'Vet Required': { bg: '#fde8e8', fg: '#a4262c', border: '#f3b8b8' },
};

function StatusPill({ status }) {
  const s = statusStyles[status] || statusStyles['Thriving'];
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '3px 10px',
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        background: s.bg,
        color: s.fg,
        border: `1px solid ${s.border}`,
        whiteSpace: 'nowrap',
      }}
    >
      {status}
    </span>
  );
}

export default function RockRoster() {
  const [rocks, setRocks] = useState(initialRocks);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');

  function handleCheckIn(id) {
    setRocks((prev) =>
      prev.map((r) => (r.id === id ? { ...r, lastCheckIn: 'just now' } : r))
    );
  }

  function handleAddRock(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    setRocks((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newName.trim(),
        status: 'Thriving',
        lastCheckIn: 'just now',
        notes: 'Newly added.',
      },
    ]);
    setNewName('');
    setShowAdd(false);
  }

  return (
    <div
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        background: '#f7f7f5',
        minHeight: '100vh',
        padding: '32px 24px',
        color: '#222',
      }}
    >
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            marginBottom: 24,
            gap: 16,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                color: '#8a8a82',
                marginBottom: 6,
              }}
            >
              Geode · Uncover your rock's inner wellness
            </div>
            <h1 style={{ margin: 0, fontSize: 32, fontWeight: 700, color: '#2b2b2b' }}>
              Rock Roster
            </h1>
            <p style={{ margin: '6px 0 0', color: '#6b6b66', fontSize: 15 }}>
              Track every rock's wellness journey.
            </p>
          </div>
          <button
            onClick={() => setShowAdd((v) => !v)}
            style={{
              background: '#3b6e4f',
              color: '#fff',
              border: 'none',
              padding: '10px 18px',
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
              flexShrink: 0,
            }}
          >
            + Add Rock
          </button>
        </div>

        {/* Add form */}
        {showAdd && (
          <form
            onSubmit={handleAddRock}
            style={{
              background: '#fff',
              border: '1px solid #e5e5df',
              borderRadius: 8,
              padding: 16,
              marginBottom: 16,
              display: 'flex',
              gap: 8,
              alignItems: 'center',
            }}
          >
            <label htmlFor="rockName" style={{ fontSize: 14, color: '#444' }}>
              Rock name:
            </label>
            <input
              id="rockName"
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Cobble"
              autoFocus
              style={{
                flex: 1,
                padding: '8px 10px',
                border: '1px solid #d0d0c8',
                borderRadius: 6,
                fontSize: 14,
              }}
            />
            <button
              type="submit"
              style={{
                background: '#3b6e4f',
                color: '#fff',
                border: 'none',
                padding: '8px 14px',
                borderRadius: 6,
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAdd(false);
                setNewName('');
              }}
              style={{
                background: 'transparent',
                color: '#666',
                border: '1px solid #d0d0c8',
                padding: '8px 14px',
                borderRadius: 6,
                fontSize: 14,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
          </form>
        )}

        {/* Table */}
        <div
          style={{
            background: '#fff',
            border: '1px solid #e5e5df',
            borderRadius: 8,
            overflow: 'hidden',
            boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
          }}
        >
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 14,
            }}
          >
            <thead>
              <tr style={{ background: '#fafaf7' }}>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Last check-in</th>
                <th style={{ ...thStyle, textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {rocks.map((rock, i) => (
                <tr
                  key={rock.id}
                  style={{
                    borderTop: '1px solid #eeeee8',
                    background: i % 2 === 0 ? '#fff' : '#fdfdfb',
                  }}
                >
                  <td style={tdStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span
                        aria-hidden="true"
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          background:
                            'radial-gradient(circle at 30% 30%, #c9c4b8, #6e6a60)',
                          display: 'inline-block',
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: 600, color: '#222' }}>
                          {rock.name}
                        </div>
                        <div style={{ fontSize: 12, color: '#8a8a82' }}>
                          {rock.notes}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={tdStyle}>
                    <StatusPill status={rock.status} />
                  </td>
                  <td style={{ ...tdStyle, color: '#555' }}>{rock.lastCheckIn}</td>
                  <td style={{ ...tdStyle, textAlign: 'right' }}>
                    <button
                      onClick={() => handleCheckIn(rock.id)}
                      style={{
                        background: '#fff',
                        color: '#3b6e4f',
                        border: '1px solid #3b6e4f',
                        padding: '6px 12px',
                        borderRadius: 6,
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Check In
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: 16, fontSize: 12, color: '#8a8a82', textAlign: 'right' }}>
          {rocks.length} rocks under your care
        </div>
      </div>
    </div>
  );
}

const thStyle = {
  textAlign: 'left',
  padding: '12px 16px',
  fontSize: 12,
  fontWeight: 600,
  color: '#6b6b66',
  textTransform: 'uppercase',
  letterSpacing: 0.5,
};

const tdStyle = {
  padding: '14px 16px',
  verticalAlign: 'middle',
};
