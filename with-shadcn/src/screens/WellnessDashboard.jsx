import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Average Mood",
    value: "8.4",
    unit: "/ 10",
    trend: "+0.3 vs last week",
    direction: "up",
  },
  {
    label: "Weekly Activity",
    value: "23",
    unit: "sessions",
    trend: "+4 vs last week",
    direction: "up",
  },
  {
    label: "Vet Visits This Month",
    value: "2",
    unit: "visits",
    trend: "Next: May 14",
    direction: "neutral",
  },
];

const moodWeek = [
  { day: "Mon", score: 7.8 },
  { day: "Tue", score: 8.1 },
  { day: "Wed", score: 7.4 },
  { day: "Thu", score: 8.6 },
  { day: "Fri", score: 9.0 },
  { day: "Sat", score: 8.9 },
  { day: "Sun", score: 8.4 },
];

function TrendBadge({ direction, children }) {
  const arrow =
    direction === "up" ? "↑" : direction === "down" ? "↓" : "→";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-xs font-medium",
        direction === "up" && "text-emerald-600",
        direction === "down" && "text-destructive",
        direction === "neutral" && "text-muted-foreground"
      )}
    >
      <span aria-hidden>{arrow}</span>
      {children}
    </span>
  );
}

function MoodChart({ data }) {
  const max = 10;
  const width = 700;
  const height = 200;
  const padding = { top: 16, right: 16, bottom: 28, left: 16 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;
  const barGap = 16;
  const barWidth = (innerW - barGap * (data.length - 1)) / data.length;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-56"
      role="img"
      aria-label="Average daily mood for the last 7 days"
    >
      {[2.5, 5, 7.5, 10].map((tick) => {
        const y = padding.top + innerH - (tick / max) * innerH;
        return (
          <line
            key={tick}
            x1={padding.left}
            x2={width - padding.right}
            y1={y}
            y2={y}
            className="stroke-border"
            strokeDasharray="2 4"
            strokeWidth="1"
          />
        );
      })}

      {data.map((d, i) => {
        const x = padding.left + i * (barWidth + barGap);
        const h = (d.score / max) * innerH;
        const y = padding.top + innerH - h;
        return (
          <g key={d.day}>
            <rect
              x={x}
              y={padding.top}
              width={barWidth}
              height={innerH}
              rx="4"
              className="fill-muted"
            />
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={h}
              rx="4"
              className="fill-primary"
            />
            <text
              x={x + barWidth / 2}
              y={y - 6}
              textAnchor="middle"
              className="fill-foreground text-[10px] font-medium"
            >
              {d.score.toFixed(1)}
            </text>
            <text
              x={x + barWidth / 2}
              y={height - 8}
              textAnchor="middle"
              className="fill-muted-foreground text-[11px]"
            >
              {d.day}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function WellnessDashboard() {
  const weekAvg = (
    moodWeek.reduce((sum, d) => sum + d.score, 0) / moodWeek.length
  ).toFixed(1);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-10">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Wellness Dashboard
          </h1>
          <p className="text-muted-foreground">This week at a glance.</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardHeader>
                <CardDescription className="text-xs uppercase tracking-wide">
                  {s.label}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight text-foreground">
                    {s.value}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {s.unit}
                  </span>
                </div>
                <TrendBadge direction={s.direction}>{s.trend}</TrendBadge>
              </CardContent>
            </Card>
          ))}
        </section>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <CardTitle className="text-lg">Mood, last 7 days</CardTitle>
                <CardDescription>
                  Average daily mood score, out of 10.
                </CardDescription>
              </div>
              <Badge variant="secondary" className="shrink-0">
                Weekly avg {weekAvg}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Separator className="mb-4" />
            <MoodChart data={moodWeek} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
