import React, { useState } from 'react';

const styles = {
  page: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    background: '#f6f5f2',
    minHeight: '100vh',
    padding: '32px 40px',
    color: '#2b2a27',
    boxSizing: 'border-box',
  },
  header: {
    marginBottom: '28px',
  },
  title: {
    fontSize: '28px',
    fontWeight: 600,
    margin: 0,
    letterSpacing: '-0.01em',
  },
  subtitle: {
    margin: '6px 0 0',
    color: '#6e6a63',
    fontSize: '15px',
  },
  form: {
    maxWidth: '720px',
  },
  section: {
    background: '#ffffff',
    border: '1px solid #e6e2da',
    borderRadius: '10px',
    padding: '24px',
    marginBottom: '20px',
    boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: 600,
    margin: '0 0 4px',
  },
  sectionDesc: {
    margin: '0 0 18px',
    fontSize: '13px',
    color: '#6e6a63',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderTop: '1px solid #f0ede6',
  },
  rowFirst: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '4px 0 12px',
  },
  rowLabel: {
    fontSize: '14px',
    fontWeight: 500,
  },
  rowRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  timeInput: {
    fontFamily: 'inherit',
    fontSize: '14px',
    padding: '6px 10px',
    border: '1px solid #d8d3c8',
    borderRadius: '6px',
    background: '#fff',
  },
  timeInputDisabled: {
    fontFamily: 'inherit',
    fontSize: '14px',
    padding: '6px 10px',
    border: '1px solid #ece8df',
    borderRadius: '6px',
    background: '#f6f5f2',
    color: '#b8b3a8',
  },
  checkboxRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 0',
    borderTop: '1px solid #f0ede6',
    fontSize: '14px',
    cursor: 'pointer',
  },
  checkboxRowFirst: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '4px 0 10px',
    fontSize: '14px',
    cursor: 'pointer',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '16px',
  },
  fieldLabel: {
    fontSize: '13px',
    fontWeight: 500,
    color: '#4a4842',
  },
  select: {
    fontFamily: 'inherit',
    fontSize: '14px',
    padding: '8px 10px',
    border: '1px solid #d8d3c8',
    borderRadius: '6px',
    background: '#fff',
    maxWidth: '240px',
  },
  number: {
    fontFamily: 'inherit',
    fontSize: '14px',
    padding: '8px 10px',
    border: '1px solid #d8d3c8',
    borderRadius: '6px',
    background: '#fff',
    maxWidth: '120px',
  },
  dangerSection: {
    background: '#fff7f6',
    border: '1px solid #f1c7c1',
    borderRadius: '10px',
    padding: '24px',
    marginBottom: '20px',
  },
  dangerTitle: {
    fontSize: '16px',
    fontWeight: 600,
    margin: '0 0 4px',
    color: '#a4231a',
  },
  dangerDesc: {
    margin: '0 0 16px',
    fontSize: '13px',
    color: '#6e3a35',
  },
  dangerButton: {
    fontFamily: 'inherit',
    fontSize: '14px',
    fontWeight: 500,
    padding: '9px 16px',
    background: '#c0392b',
    color: '#fff',
    border: '1px solid #a4231a',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  saveBar: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    marginTop: '8px',
  },
  saveButton: {
    fontFamily: 'inherit',
    fontSize: '14px',
    fontWeight: 600,
    padding: '10px 20px',
    background: '#2b2a27',
    color: '#fff',
    border: '1px solid #2b2a27',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  cancelButton: {
    fontFamily: 'inherit',
    fontSize: '14px',
    fontWeight: 500,
    padding: '10px 18px',
    background: '#fff',
    color: '#2b2a27',
    border: '1px solid #d8d3c8',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  saved: {
    color: '#2f7a3a',
    fontSize: '13px',
    alignSelf: 'center',
    marginRight: 'auto',
  },
};

function Toggle({ on, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      aria-pressed={on}
      style={{
        position: 'relative',
        width: '40px',
        height: '22px',
        borderRadius: '999px',
        background: on ? '#2b2a27' : '#d8d3c8',
        border: 'none',
        cursor: 'pointer',
        transition: 'background 120ms ease',
        padding: 0,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '2px',
          left: on ? '20px' : '2px',
          width: '18px',
          height: '18px',
          borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
          transition: 'left 120ms ease',
        }}
      />
    </button>
  );
}

export default function CareSettings() {
  const [feedings, setFeedings] = useState({
    morning: { on: true, time: '08:00' },
    afternoon: { on: false, time: '13:00' },
    evening: { on: true, time: '19:00' },
  });

  const [notifications, setNotifications] = useState({
    moodDrop: true,
    missedCheckin: true,
    weekly: false,
    vet: true,
  });

  const [plan, setPlan] = useState('Plus');
  const [activityGoal, setActivityGoal] = useState(30);
  const [saved, setSaved] = useState(false);

  const updateFeeding = (key, patch) => {
    setFeedings((f) => ({ ...f, [key]: { ...f[key], ...patch } }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  const handleDelete = () => {
    const ok = window.confirm(
      'Delete all rocks and care history? This cannot be undone.'
    );
    if (ok) {
      // not implemented — fake product
    }
  };

  const feedingRows = [
    { key: 'morning', label: 'Morning' },
    { key: 'afternoon', label: 'Afternoon' },
    { key: 'evening', label: 'Evening' },
  ];

  const notifRows = [
    { key: 'moodDrop', label: 'Mood drops below threshold' },
    { key: 'missedCheckin', label: 'Missed check-in' },
    { key: 'weekly', label: 'Weekly summary' },
    { key: 'vet', label: 'Vet reminders' },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Care Settings</h1>
        <p style={styles.subtitle}>
          Tune how Geode looks after your rocks day-to-day.
        </p>
      </div>

      <form style={styles.form} onSubmit={handleSave}>
        {/* Feeding Schedule */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Feeding Schedule</h2>
          <p style={styles.sectionDesc}>
            Choose when your rocks receive their daily mineral feedings.
          </p>
          {feedingRows.map((row, i) => {
            const f = feedings[row.key];
            return (
              <div
                key={row.key}
                style={i === 0 ? styles.rowFirst : styles.row}
              >
                <span style={styles.rowLabel}>{row.label}</span>
                <div style={styles.rowRight}>
                  <input
                    type="time"
                    value={f.time}
                    disabled={!f.on}
                    onChange={(e) =>
                      updateFeeding(row.key, { time: e.target.value })
                    }
                    style={f.on ? styles.timeInput : styles.timeInputDisabled}
                  />
                  <Toggle
                    on={f.on}
                    onChange={(v) => updateFeeding(row.key, { on: v })}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Notifications */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Notifications</h2>
          <p style={styles.sectionDesc}>
            Decide when Geode should reach out.
          </p>
          {notifRows.map((row, i) => (
            <label
              key={row.key}
              style={i === 0 ? styles.checkboxRowFirst : styles.checkboxRow}
            >
              <input
                type="checkbox"
                checked={notifications[row.key]}
                onChange={(e) =>
                  setNotifications((n) => ({
                    ...n,
                    [row.key]: e.target.checked,
                  }))
                }
              />
              <span>{row.label}</span>
            </label>
          ))}
        </div>

        {/* Default Care Plan */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Default Care Plan</h2>
          <p style={styles.sectionDesc}>
            Applied to new rocks added to your collection.
          </p>
          <div style={styles.field}>
            <label style={styles.fieldLabel} htmlFor="plan">
              Plan tier
            </label>
            <select
              id="plan"
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              style={styles.select}
            >
              <option>Basic</option>
              <option>Plus</option>
              <option>Premium</option>
            </select>
          </div>
          <div style={{ ...styles.field, marginBottom: 0 }}>
            <label style={styles.fieldLabel} htmlFor="goal">
              Daily activity goal (minutes)
            </label>
            <input
              id="goal"
              type="number"
              min="0"
              max="240"
              value={activityGoal}
              onChange={(e) =>
                setActivityGoal(Number(e.target.value))
              }
              style={styles.number}
            />
          </div>
        </div>

        {/* Danger Zone */}
        <div style={styles.dangerSection}>
          <h2 style={styles.dangerTitle}>Danger Zone</h2>
          <p style={styles.dangerDesc}>
            Permanent actions. Tread carefully — rocks have long memories.
          </p>
          <button
            type="button"
            onClick={handleDelete}
            style={styles.dangerButton}
          >
            Delete all rocks and care history
          </button>
        </div>

        <div style={styles.saveBar}>
          {saved && <span style={styles.saved}>✓ Changes saved</span>}
          <button type="button" style={styles.cancelButton}>
            Cancel
          </button>
          <button type="submit" style={styles.saveButton}>
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
