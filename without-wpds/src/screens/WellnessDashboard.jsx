import React from 'react';

const moodData = [
  { day: 'Mon', score: 7.2 },
  { day: 'Tue', score: 8.0 },
  { day: 'Wed', score: 6.8 },
  { day: 'Thu', score: 8.6 },
  { day: 'Fri', score: 9.1 },
  { day: 'Sat', score: 8.9 },
  { day: 'Sun', score: 8.4 },
];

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
  cardRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    marginBottom: '28px',
  },
  card: {
    background: '#ffffff',
    border: '1px solid #e6e2da',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
  },
  cardLabel: {
    fontSize: '13px',
    color: '#6e6a63',
    margin: 0,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  cardValue: {
    fontSize: '32px',
    fontWeight: 600,
    margin: '8px 0 4px',
    letterSpacing: '-0.02em',
  },
  trendUp: {
    fontSize: '13px',
    color: '#2f7a48',
    margin: 0,
  },
  trendDown: {
    fontSize: '13px',
    color: '#a14a30',
    margin: 0,
  },
  trendNeutral: {
    fontSize: '13px',
    color: '#6e6a63',
    margin: 0,
  },
  chartCard: {
    background: '#ffffff',
    border: '1px solid #e6e2da',
    borderRadius: '10px',
    padding: '20px 24px 16px',
    boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
  },
  chartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '20px',
  },
  chartTitle: {
    fontSize: '16px',
    fontWeight: 600,
    margin: 0,
  },
  chartHint: {
    fontSize: '13px',
    color: '#6e6a63',
    margin: 0,
  },
  chart: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '12px',
    height: '180px',
    padding: '0 4px',
    borderBottom: '1px solid #ece8df',
  },
  barWrap: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
  },
  bar: {
    width: '100%',
    background: 'linear-gradient(180deg, #7a9d7e 0%, #4f7a5b 100%)',
    borderRadius: '6px 6px 0 0',
    position: 'relative',
  },
  barValue: {
    fontSize: '12px',
    color: '#2b2a27',
    marginBottom: '6px',
    fontWeight: 500,
  },
  axis: {
    display: 'flex',
    gap: '12px',
    marginTop: '8px',
    padding: '0 4px',
  },
  axisLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: '12px',
    color: '#6e6a63',
  },
};

function StatCard({ label, value, trend, trendKind }) {
  const trendStyle =
    trendKind === 'up' ? styles.trendUp : trendKind === 'down' ? styles.trendDown : styles.trendNeutral;
  const arrow = trendKind === 'up' ? '▲' : trendKind === 'down' ? '▼' : '•';
  return (
    <div style={styles.card}>
      <p style={styles.cardLabel}>{label}</p>
      <p style={styles.cardValue}>{value}</p>
      {trend && (
        <p style={trendStyle}>
          {arrow} {trend}
        </p>
      )}
    </div>
  );
}

export default function WellnessDashboard() {
  const max = 10;
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Wellness Dashboard</h1>
        <p style={styles.subtitle}>This week at a glance</p>
      </div>

      <div style={styles.cardRow}>
        <StatCard label="Average Mood" value="8.4 / 10" trend="+0.3 vs last week" trendKind="up" />
        <StatCard label="Weekly Activity" value="23" trend="+5 vs last week" trendKind="up" />
        <StatCard label="Vet Visits This Month" value="2" trend="Same as last month" trendKind="neutral" />
      </div>

      <div style={styles.chartCard}>
        <div style={styles.chartHeader}>
          <h2 style={styles.chartTitle}>Daily Mood — Last 7 Days</h2>
          <p style={styles.chartHint}>Score out of 10</p>
        </div>
        <div style={styles.chart}>
          {moodData.map((d) => {
            const heightPct = (d.score / max) * 100;
            return (
              <div key={d.day} style={styles.barWrap}>
                <span style={styles.barValue}>{d.score.toFixed(1)}</span>
                <div style={{ ...styles.bar, height: `${heightPct}%` }} />
              </div>
            );
          })}
        </div>
        <div style={styles.axis}>
          {moodData.map((d) => (
            <div key={d.day} style={styles.axisLabel}>{d.day}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
