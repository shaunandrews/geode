const stats = [
  {
    label: 'Average Mood',
    value: '8.4 / 10',
    trend: '+0.3 vs last week',
    tone: 'success',
  },
  {
    label: 'Weekly Activity',
    value: '23',
    trend: '+5 vs last week',
    tone: 'info',
  },
  {
    label: 'Vet Visits This Month',
    value: '2',
    trend: '1 routine check pending',
    tone: 'warning',
  },
];

const moodData = [
  { day: 'Mon', score: 7.6 },
  { day: 'Tue', score: 8.1 },
  { day: 'Wed', score: 8.4 },
  { day: 'Thu', score: 8.0 },
  { day: 'Fri', score: 8.7 },
  { day: 'Sat', score: 9.1 },
  { day: 'Sun', score: 8.9 },
];

const chartWidth = 700;
const chartHeight = 260;
const chartPadding = {
  top: 20,
  right: 20,
  bottom: 42,
  left: 42,
};
const plotWidth = chartWidth - chartPadding.left - chartPadding.right;
const plotHeight = chartHeight - chartPadding.top - chartPadding.bottom;
const barGap = 18;
const barWidth = (plotWidth - barGap * (moodData.length - 1)) / moodData.length;

export default function WellnessDashboard() {
  return (
    <main className="wellness-dashboard">
      <style>{`
        .wellness-dashboard {
          min-height: calc(100vh - var(--wpds-dimension-base));
          background: var(--wpds-color-bg-surface-neutral-weak);
          color: var(--wpds-color-fg-content-neutral);
          font-family: var(--wpds-typography-font-family-body);
          padding: var(--wpds-dimension-padding-2xl);
        }

        .wellness-dashboard__inner {
          max-width: var(--wpds-dimension-surface-width-xl);
          margin-inline: auto;
        }

        .wellness-dashboard__header {
          margin-block-end: var(--wpds-dimension-gap-xl);
        }

        .wellness-dashboard__title {
          margin: 0;
          color: var(--wpds-color-fg-content-neutral);
          font-family: var(--wpds-typography-font-family-heading);
          font-size: var(--wpds-typography-font-size-2xl);
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-2xl);
        }

        .wellness-dashboard__subtitle {
          margin-block: var(--wpds-dimension-gap-xs) 0;
          color: var(--wpds-color-fg-content-neutral-weak);
          font-size: var(--wpds-typography-font-size-md);
          line-height: var(--wpds-typography-line-height-md);
        }

        .wellness-dashboard__stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--wpds-dimension-gap-md);
          margin-block-end: var(--wpds-dimension-gap-xl);
        }

        .wellness-dashboard__card,
        .wellness-dashboard__chart-card {
          border: var(--wpds-border-width-xs) solid var(--wpds-color-stroke-surface-neutral-weak);
          border-radius: var(--wpds-border-radius-md);
          background: var(--wpds-color-bg-surface-neutral);
          box-shadow: var(--wpds-elevation-xs);
        }

        .wellness-dashboard__card {
          padding: var(--wpds-dimension-padding-lg);
        }

        .wellness-dashboard__stat-label {
          margin: 0;
          color: var(--wpds-color-fg-content-neutral-weak);
          font-size: var(--wpds-typography-font-size-sm);
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-sm);
        }

        .wellness-dashboard__stat-value {
          margin-block: var(--wpds-dimension-gap-sm) 0;
          color: var(--wpds-color-fg-content-neutral);
          font-family: var(--wpds-typography-font-family-heading);
          font-size: var(--wpds-typography-font-size-2xl);
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-2xl);
        }

        .wellness-dashboard__trend {
          display: inline-flex;
          align-items: center;
          margin-block-start: var(--wpds-dimension-gap-sm);
          border: var(--wpds-border-width-xs) solid;
          border-radius: var(--wpds-border-radius-sm);
          padding: var(--wpds-dimension-padding-xs) var(--wpds-dimension-padding-sm);
          font-size: var(--wpds-typography-font-size-xs);
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-xs);
        }

        .wellness-dashboard__trend--success {
          background: var(--wpds-color-bg-surface-success-weak);
          border-color: var(--wpds-color-stroke-surface-success);
          color: var(--wpds-color-fg-content-success);
        }

        .wellness-dashboard__trend--info {
          background: var(--wpds-color-bg-surface-info-weak);
          border-color: var(--wpds-color-stroke-surface-info);
          color: var(--wpds-color-fg-content-info);
        }

        .wellness-dashboard__trend--warning {
          background: var(--wpds-color-bg-surface-warning-weak);
          border-color: var(--wpds-color-stroke-surface-warning);
          color: var(--wpds-color-fg-content-warning);
        }

        .wellness-dashboard__chart-card {
          padding: var(--wpds-dimension-padding-lg);
        }

        .wellness-dashboard__section-header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: var(--wpds-dimension-gap-md);
          margin-block-end: var(--wpds-dimension-gap-lg);
        }

        .wellness-dashboard__section-title {
          margin: 0;
          color: var(--wpds-color-fg-content-neutral);
          font-family: var(--wpds-typography-font-family-heading);
          font-size: var(--wpds-typography-font-size-lg);
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-lg);
        }

        .wellness-dashboard__section-note {
          margin: 0;
          color: var(--wpds-color-fg-content-neutral-weak);
          font-size: var(--wpds-typography-font-size-sm);
          line-height: var(--wpds-typography-line-height-sm);
        }

        .wellness-dashboard__chart-wrap {
          overflow-x: auto;
        }

        .wellness-dashboard__chart {
          display: block;
          width: 100%;
          min-width: calc(var(--wpds-dimension-base) * 120);
          height: auto;
        }

        .wellness-dashboard__axis,
        .wellness-dashboard__tick {
          stroke: var(--wpds-color-stroke-surface-neutral-weak);
        }

        .wellness-dashboard__bar {
          fill: var(--wpds-color-bg-thumb-brand);
        }

        .wellness-dashboard__bar-bg {
          fill: var(--wpds-color-bg-surface-neutral-weak);
        }

        .wellness-dashboard__chart-text {
          fill: var(--wpds-color-fg-content-neutral-weak);
          font-family: var(--wpds-typography-font-family-body);
          font-size: var(--wpds-typography-font-size-xs);
          font-weight: var(--wpds-typography-font-weight-medium);
        }

        .wellness-dashboard__chart-value {
          fill: var(--wpds-color-fg-content-neutral);
        }

        @media (max-width: 760px) {
          .wellness-dashboard {
            padding: var(--wpds-dimension-padding-lg);
          }

          .wellness-dashboard__stats {
            grid-template-columns: 1fr;
          }

          .wellness-dashboard__section-header {
            display: block;
          }

          .wellness-dashboard__section-note {
            margin-block-start: var(--wpds-dimension-gap-xs);
          }
        }
      `}</style>

      <div className="wellness-dashboard__inner">
        <header className="wellness-dashboard__header">
          <h1 className="wellness-dashboard__title">Wellness Dashboard</h1>
          <p className="wellness-dashboard__subtitle">This week at a glance</p>
        </header>

        <section className="wellness-dashboard__stats" aria-label="Weekly wellness summary">
          {stats.map((stat) => (
            <article className="wellness-dashboard__card" key={stat.label}>
              <p className="wellness-dashboard__stat-label">{stat.label}</p>
              <p className="wellness-dashboard__stat-value">{stat.value}</p>
              <span className={`wellness-dashboard__trend wellness-dashboard__trend--${stat.tone}`}>
                {stat.trend}
              </span>
            </article>
          ))}
        </section>

        <section className="wellness-dashboard__chart-card" aria-labelledby="daily-mood-heading">
          <div className="wellness-dashboard__section-header">
            <h2 className="wellness-dashboard__section-title" id="daily-mood-heading">
              Average Daily Mood
            </h2>
            <p className="wellness-dashboard__section-note">Last 7 days, scored out of 10</p>
          </div>

          <div className="wellness-dashboard__chart-wrap">
            <svg
              className="wellness-dashboard__chart"
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              role="img"
              aria-label="Average daily mood chart from Monday to Sunday"
            >
              <line
                className="wellness-dashboard__axis"
                x1={chartPadding.left}
                y1={chartHeight - chartPadding.bottom}
                x2={chartWidth - chartPadding.right}
                y2={chartHeight - chartPadding.bottom}
              />
              {[5, 7.5, 10].map((tick) => {
                const y = chartPadding.top + plotHeight - (tick / 10) * plotHeight;

                return (
                  <g key={tick}>
                    <line
                      className="wellness-dashboard__tick"
                      x1={chartPadding.left}
                      y1={y}
                      x2={chartWidth - chartPadding.right}
                      y2={y}
                    />
                    <text
                      className="wellness-dashboard__chart-text"
                      x={chartPadding.left - 10}
                      y={y + 4}
                      textAnchor="end"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}
              {moodData.map((entry, index) => {
                const barHeight = (entry.score / 10) * plotHeight;
                const x = chartPadding.left + index * (barWidth + barGap);
                const y = chartPadding.top + plotHeight - barHeight;

                return (
                  <g key={entry.day}>
                    <rect
                      className="wellness-dashboard__bar-bg"
                      x={x}
                      y={chartPadding.top}
                      width={barWidth}
                      height={plotHeight}
                      rx="4"
                    />
                    <rect
                      className="wellness-dashboard__bar"
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx="4"
                    >
                      <title>{`${entry.day}: ${entry.score} out of 10`}</title>
                    </rect>
                    <text
                      className="wellness-dashboard__chart-text wellness-dashboard__chart-value"
                      x={x + barWidth / 2}
                      y={y - 8}
                      textAnchor="middle"
                    >
                      {entry.score}
                    </text>
                    <text
                      className="wellness-dashboard__chart-text"
                      x={x + barWidth / 2}
                      y={chartHeight - 14}
                      textAnchor="middle"
                    >
                      {entry.day}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>
      </div>
    </main>
  );
}
