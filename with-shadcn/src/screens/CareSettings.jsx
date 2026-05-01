import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const NOTIFICATIONS = [
  {
    id: "mood",
    label: "Mood drops below threshold",
    description: "Alert me when a rock's mood score falls under 6.0.",
  },
  {
    id: "missed",
    label: "Missed check-in",
    description: "Notify me if a scheduled check-in is skipped.",
  },
  {
    id: "weekly",
    label: "Weekly summary",
    description: "Send a digest of every rock's wellness on Sunday evenings.",
  },
  {
    id: "vet",
    label: "Vet reminders",
    description: "Remind me 48 hours before any upcoming vet appointment.",
  },
];

export default function CareSettings() {
  const [feeding, setFeeding] = useState({
    morning: { on: true, time: "08:00" },
    afternoon: { on: false, time: "13:00" },
    evening: { on: true, time: "19:00" },
  });

  const [notifications, setNotifications] = useState({
    mood: true,
    missed: true,
    weekly: false,
    vet: true,
  });

  const [carePlan, setCarePlan] = useState("plus");
  const [activityGoal, setActivityGoal] = useState(30);

  const updateFeeding = (key, patch) =>
    setFeeding((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));

  const handleSave = (e) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-background">
      <form
        onSubmit={handleSave}
        className="max-w-3xl mx-auto px-6 py-12 space-y-10"
      >
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Care Settings
          </h1>
          <p className="text-muted-foreground">
            Configure feeding times, notifications, and default care plans for
            every rock in your roster.
          </p>
        </header>

        {/* Feeding Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Feeding Schedule</CardTitle>
            <CardDescription>
              Choose when Geode should remind you to feed your rocks.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: "morning", label: "Morning" },
              { key: "afternoon", label: "Afternoon" },
              { key: "evening", label: "Evening" },
            ].map(({ key, label }, i) => (
              <div key={key}>
                {i > 0 && <Separator className="mb-4" />}
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-3">
                    <Switch
                      id={`feeding-${key}`}
                      checked={feeding[key].on}
                      onCheckedChange={(on) => updateFeeding(key, { on })}
                    />
                    <Label
                      htmlFor={`feeding-${key}`}
                      className="text-sm font-medium"
                    >
                      {label}
                    </Label>
                  </div>
                  {feeding[key].on && (
                    <Input
                      type="time"
                      value={feeding[key].time}
                      onChange={(e) =>
                        updateFeeding(key, { time: e.target.value })
                      }
                      className="w-36"
                      aria-label={`${label} feeding time`}
                    />
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Notifications</CardTitle>
            <CardDescription>
              Pick which events should send you an alert.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {NOTIFICATIONS.map((n, i) => (
              <div key={n.id}>
                {i > 0 && <Separator className="mb-4" />}
                <div className="flex items-start gap-3">
                  <Checkbox
                    id={`notif-${n.id}`}
                    checked={notifications[n.id]}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({
                        ...prev,
                        [n.id]: checked === true,
                      }))
                    }
                    className="mt-0.5"
                  />
                  <div className="space-y-1">
                    <Label
                      htmlFor={`notif-${n.id}`}
                      className="text-sm font-medium"
                    >
                      {n.label}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {n.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Default Care Plan */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Default Care Plan</CardTitle>
            <CardDescription>
              Applied to every newly added rock unless overridden.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="care-plan">Care plan</Label>
              <Select value={carePlan} onValueChange={setCarePlan}>
                <SelectTrigger id="care-plan" className="w-full">
                  <SelectValue placeholder="Select a plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="plus">Plus</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="activity-goal">
                Daily activity goal (minutes)
              </Label>
              <Input
                id="activity-goal"
                type="number"
                min={0}
                value={activityGoal}
                onChange={(e) => setActivityGoal(Number(e.target.value))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className={cn("border-destructive/40")}>
          <CardHeader>
            <CardTitle className="text-lg text-destructive">
              Danger Zone
            </CardTitle>
            <CardDescription>
              Irreversible actions. Proceed with care.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-md border border-destructive/30 bg-destructive/5 p-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  Delete all rocks and care history
                </p>
                <p className="text-sm text-muted-foreground">
                  Permanently remove every rock, schedule, and wellness record
                  from this account. This cannot be undone.
                </p>
              </div>
              <Button type="button" variant="destructive" className="shrink-0">
                Delete all rocks and care history
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </div>
  );
}
