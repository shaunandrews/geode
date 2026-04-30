const moodSeries = [
  { day: 'Mon', score: 7.8 },
  { day: 'Tue', score: 8.1 },
  { day: 'Wed', score: 8.6 },
  { day: 'Thu', score: 8.3 },
  { day: 'Fri', score: 8.9 },
  { day: 'Sat', score: 8.2 },
  { day: 'Sun', score: 8.7 },
];

const stats = [
  {
    label: 'Average Mood',
    value: '8.4 / 10',
    trend: '+0.3 vs last week',
    tone: 'positive',
  },
  {
    label: 'Weekly Activity',
    value: '23',
    trend: '+5 vs last week',
    tone: 'positive',
  },
  {
    label: 'Vet Visits This Month',
    value: '2',
    trend: '1 routine, 1 follow-up',
    tone: 'neutral',
  },
];

const chartWidth = 720;
const chartHeight = 260;
const chartPadding = 34;
const barGap = 18;
const plotHeight = chartHeight - chartPadding * 2;
const barWidth = (chartWidth - chartPadding * 2 - barGap * (moodSeries.length - 1)) / moodSeries.length;

export default function WellnessDashboard() {
  return (
    <main className="wellnessDashboardScreen">
      <style>{`
        .wellnessDashboardScreen {
          min-height: calc(100vh - 49px);
          background:
            radial-gradient(circle at 8% 4%, rgba(132, 176, 160, 0.28), transparent 28rem),
            radial-gradient(circle at 92% 10%, rgba(205, 143, 106, 0.2), transparent 24rem),
            linear-gradient(135deg, #f5f1e9 0%, #edf3f2 46%, #e9eef5 100%);
          color: #24302b;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          padding: 40px clamp(18px, 4vw, 56px);
        }

        .dashboardShell {
          max-width: 1120px;
          margin: 0 auto;
        }

        .dashboardHeader {
          margin-bottom: 28px;
        }

        .dashboardEyebrow {
          margin: 0 0 8px;
          color: #66736c;
          font-size: 12px;
          font-weight: 850;
          letter-spacing: 0;
          text-transform: uppercase;
        }

        .dashboardTitle {
          margin: 0;
          color: #202b26;
          font-size: clamp(34px, 5vw, 54px);
          line-height: 1;
          letter-spacing: 0;
        }

        .dashboardSubtitle {
          margin: 12px 0 0;
          color: #596760;
          font-size: 17px;
          line-height: 1.45;
        }

        .statGrid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 18px;
        }

        .statCard,
        .chartPanel {
          border: 1px solid rgba(56, 75, 63, 0.16);
          border-radius: 8px;
          background: rgba(255, 252, 245, 0.82);
          box-shadow: 0 22px 60px rgba(56, 75, 63, 0.11);
        }

        .statCard {
          min-height: 132px;
          padding: 20px;
        }

        .statLabel {
          margin: 0;
          color: #65716a;
          font-size: 12px;
          font-weight: 850;
          letter-spacing: 0;
          text-transform: uppercase;
        }

        .statValue {
          margin: 16px 0 10px;
          color: #223029;
          font-size: clamp(30px, 4vw, 42px);
          font-weight: 850;
          line-height: 1;
          letter-spacing: 0;
        }

        .statTrend {
          display: inline-flex;
          align-items: center;
          min-height: 28px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 800;
          line-height: 1.2;
          padding: 7px 10px;
        }

        .statTrendPositive {
          background: #dcebd6;
          color: #295338;
        }

        .statTrendNeutral {
          background: #e4eaf1;
          color: #405365;
        }

        .chartPanel {
          overflow: hidden;
        }

        .chartHeader {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 18px;
          padding: 22px 24px 6px;
        }

        .chartTitle {
          margin: 0;
          color: #24302b;
          font-size: 21px;
          line-height: 1.2;
          letter-spacing: 0;
        }

        .chartSubtitle {
          margin: 7px 0 0;
          color: #627069;
          font-size: 14px;
          line-height: 1.4;
        }

        .chartBadge {
          flex: 0 0 auto;
          border-radius: 999px;
          background: #f1dfc7;
          color: #6a4b22;
          font-size: 13px;
          font-weight: 850;
          line-height: 1;
          padding: 9px 12px;
        }

        .moodChart {
          display: block;
          width: 100%;
          height: auto;
          padding: 6px 14px 18px;
          box-sizing: border-box;
        }

        .chartGridLine {
          stroke: rgba(69, 88, 76, 0.13);
          stroke-width: 1;
        }

        .chartAxisText {
          fill: #69766f;
          font-size: 13px;
          font-weight: 750;
        }

        .chartBar {
          fill: #4f7f78;
        }

        .chartBarSoft {
          fill: #71906a;
        }

        .chartMarker {
          fill: #c5704a;
        }

        .chartScore {
          fill: #2d3a34;
          font-size: 13px;
          font-weight: 850;
        }

        @media (max-width: 780px) {
          .wellnessDashboardScreen {
            padding: 28px 14px;
          }

          .statGrid {
            grid-template-columns: 1fr;
          }

          .statCard {
            min-height: 0;
          }

          .chartHeader {
            display: block;
            padding: 20px 18px 4px;
          }

          .chartBadge {
            display: inline-flex;
            margin-top: 14px;
          }

          .moodChart {
            padding: 2px 8px 14px;
          }
        }
      `}</style>

      <div className="dashboardShell">
        <header className="dashboardHeader">
          <p className="dashboardEyebrow">Geode Care</p>
          <h1 className="dashboardTitle">Wellness Dashboard</h1>
          <p className="dashboardSubtitle">This week at a glance</p>
        </header>

        <section className="statGrid" aria-label="Weekly wellness summary">
          {stats.map((stat) => (
            <article className="statCard" key={stat.label}>
              <p className="statLabel">{stat.label}</p>
              <p className="statValue">{stat.value}</p>
              <span className={`statTrend statTrend${stat.tone === 'positive' ? 'Positive' : 'Neutral'}`}>
                {stat.trend}
              </span>
            </article>
          ))}
        </section>

        <section className="chartPanel" aria-labelledby="mood-chart-title">
          <div className="chartHeader">
            <div>
              <h2 className="chartTitle" id="mood-chart-title">Average Daily Mood</h2>
              <p className="chartSubtitle">Seven-day mood score across all rocks under care</p>
            </div>
            <span className="chartBadge">Peak: 8.9 on Friday</span>
          </div>

          <svg
            className="moodChart"
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            role="img"
            aria-label="Bar chart of average daily mood for the last seven days, ranging from 7.8 to 8.9 out of 10."
          >
            {[6, 8, 10].map((tick) => {
              const y = chartPadding + plotHeight - (tick / 10) * plotHeight;
              return (
                <g key={tick}>
                  <line
                    className="chartGridLine"
                    x1={chartPadding}
                    x2={chartWidth - chartPadding}
                    y1={y}
                    y2={y}
                  />
                  <text className="chartAxisText" x={4} y={y + 4}>{tick}</text>
                </g>
              );
            })}

            {moodSeries.map((point, index) => {
              const x = chartPadding + index * (barWidth + barGap);
              const barHeight = (point.score / 10) * plotHeight;
              const y = chartPadding + plotHeight - barHeight;

              return (
                <g key={point.day}>
                  <rect
                    className={`chartBar ${index % 2 === 1 ? 'chartBarSoft' : ''}`}
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    rx="7"
                  />
                  <circle className="chartMarker" cx={x + barWidth / 2} cy={y} r="4" />
                  <text className="chartScore" x={x + barWidth / 2} y={y - 11} textAnchor="middle">
                    {point.score.toFixed(1)}
                  </text>
                  <text className="chartAxisText" x={x + barWidth / 2} y={chartHeight - 9} textAnchor="middle">
                    {point.day}
                  </text>
                </g>
              );
            })}
          </svg>
        </section>
      </div>
    </main>
  );
}
