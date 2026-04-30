const stats = [
  {
    label: 'Average Mood',
    value: '8.4 / 10',
    trend: '+0.3 vs last week',
  },
  {
    label: 'Weekly Activity',
    value: '23',
    trend: '+5 vs last week',
  },
  {
    label: 'Vet Visits This Month',
    value: '2',
    trend: '1 routine, 1 follow-up',
  },
];

const moodData = [
  { day: 'Mon', score: 7.8 },
  { day: 'Tue', score: 8.2 },
  { day: 'Wed', score: 8.0 },
  { day: 'Thu', score: 8.6 },
  { day: 'Fri', score: 8.9 },
  { day: 'Sat', score: 8.3 },
  { day: 'Sun', score: 9.0 },
];

const chartHeight = 180;
const chartWidth = 640;
const chartPadding = 28;
const barGap = 18;
const plotHeight = chartHeight - chartPadding * 2;
const barWidth = (chartWidth - chartPadding * 2 - barGap * (moodData.length - 1)) / moodData.length;

export default function WellnessDashboard() {
  return (
    <main className="wellnessDashboardScreen">
      <style>{`
        .wellnessDashboardScreen {
          min-height: calc(100vh - 45px);
          background: #f6f4ef;
          color: #23201c;
          padding: 36px;
          box-sizing: border-box;
        }

        .dashboardShell {
          max-width: 1080px;
          margin: 0 auto;
        }

        .dashboardHeader {
          margin-bottom: 28px;
        }

        .dashboardTitle {
          margin: 0;
          font-size: 34px;
          line-height: 1.12;
          font-weight: 760;
          letter-spacing: 0;
        }

        .dashboardSubtitle {
          margin: 8px 0 0;
          color: #686057;
          font-size: 16px;
          line-height: 1.45;
        }

        .statGrid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 22px;
        }

        .statCard,
        .chartPanel {
          border: 1px solid #ddd6c8;
          border-radius: 8px;
          background: #fffdf8;
          box-shadow: 0 18px 46px rgba(58, 48, 35, 0.08);
          box-sizing: border-box;
        }

        .statCard {
          min-height: 146px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .statLabel {
          margin: 0;
          color: #5d574f;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.07em;
          line-height: 1.3;
          text-transform: uppercase;
        }

        .statValue {
          margin: 16px 0 0;
          color: #211f1a;
          font-size: 36px;
          font-weight: 800;
          line-height: 1;
          letter-spacing: 0;
        }

        .statTrend {
          margin: 18px 0 0;
          color: #21604a;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.35;
        }

        .chartPanel {
          padding: 22px;
        }

        .chartHeader {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 16px;
        }

        .chartTitle {
          margin: 0;
          font-size: 20px;
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: 0;
        }

        .chartCaption {
          margin: 5px 0 0;
          color: #686057;
          font-size: 14px;
          line-height: 1.4;
        }

        .chartBadge {
          flex: 0 0 auto;
          border: 1px solid #b8c8b7;
          border-radius: 999px;
          background: #e8ece6;
          color: #263f38;
          padding: 7px 11px;
          font-size: 13px;
          font-weight: 800;
          line-height: 1;
        }

        .chartWrap {
          overflow-x: auto;
          padding-bottom: 4px;
        }

        .moodChart {
          display: block;
          width: 100%;
          min-width: 620px;
          height: auto;
        }

        .chartAxis {
          stroke: #d8d0c1;
          stroke-width: 1;
        }

        .chartGridLine {
          stroke: #eee8dc;
          stroke-width: 1;
        }

        .chartBar {
          fill: #4e7666;
        }

        .chartBarTop {
          fill: #d6a94a;
        }

        .chartLabel {
          fill: #5d574f;
          font-size: 13px;
          font-weight: 750;
        }

        .chartScore {
          fill: #23201c;
          font-size: 13px;
          font-weight: 800;
        }

        @media (max-width: 760px) {
          .wellnessDashboardScreen {
            padding: 24px 16px;
          }

          .dashboardTitle {
            font-size: 29px;
          }

          .statGrid {
            grid-template-columns: 1fr;
          }

          .statCard {
            min-height: 126px;
          }

          .chartPanel {
            padding: 18px;
          }

          .chartHeader {
            display: block;
          }

          .chartBadge {
            display: inline-flex;
            margin-top: 12px;
          }
        }
      `}</style>

      <div className="dashboardShell">
        <header className="dashboardHeader">
          <h1 className="dashboardTitle">Wellness Dashboard</h1>
          <p className="dashboardSubtitle">This week at a glance</p>
        </header>

        <section className="statGrid" aria-label="Weekly wellness summary">
          {stats.map((stat) => (
            <article className="statCard" key={stat.label}>
              <div>
                <p className="statLabel">{stat.label}</p>
                <p className="statValue">{stat.value}</p>
              </div>
              <p className="statTrend">{stat.trend}</p>
            </article>
          ))}
        </section>

        <section className="chartPanel" aria-labelledby="moodChartTitle">
          <div className="chartHeader">
            <div>
              <h2 className="chartTitle" id="moodChartTitle">Average Daily Mood</h2>
              <p className="chartCaption">Last 7 days, scored from 1 to 10</p>
            </div>
            <span className="chartBadge">High point: 9.0</span>
          </div>

          <div className="chartWrap">
            <svg
              className="moodChart"
              viewBox={`0 0 ${chartWidth} ${chartHeight + 34}`}
              role="img"
              aria-label="Average mood scores over the last 7 days: Monday 7.8, Tuesday 8.2, Wednesday 8.0, Thursday 8.6, Friday 8.9, Saturday 8.3, Sunday 9.0."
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
                    <text className="chartLabel" x={0} y={y + 4}>{tick}</text>
                  </g>
                );
              })}
              <line
                className="chartAxis"
                x1={chartPadding}
                x2={chartWidth - chartPadding}
                y1={chartHeight - chartPadding}
                y2={chartHeight - chartPadding}
              />

              {moodData.map((entry, index) => {
                const x = chartPadding + index * (barWidth + barGap);
                const barHeight = (entry.score / 10) * plotHeight;
                const y = chartPadding + plotHeight - barHeight;

                return (
                  <g key={entry.day}>
                    <rect
                      className="chartBar"
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx="6"
                    />
                    <rect
                      className="chartBarTop"
                      x={x}
                      y={y}
                      width={barWidth}
                      height="6"
                      rx="3"
                    />
                    <text className="chartScore" x={x + barWidth / 2} y={y - 8} textAnchor="middle">
                      {entry.score.toFixed(1)}
                    </text>
                    <text
                      className="chartLabel"
                      x={x + barWidth / 2}
                      y={chartHeight + 20}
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
