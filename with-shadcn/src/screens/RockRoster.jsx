import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const rocks = [
  { id: 1, name: "Pebbles", status: "Thriving", lastCheckIn: "2 hours ago" },
  { id: 2, name: "Boulder Jr.", status: "Needs Attention", lastCheckIn: "1 day ago" },
  { id: 3, name: "Granite Smith", status: "Thriving", lastCheckIn: "5 hours ago" },
  { id: 4, name: "Slate", status: "Vet Required", lastCheckIn: "3 days ago" },
  { id: 5, name: "Quartzy", status: "Thriving", lastCheckIn: "30 minutes ago" },
  { id: 6, name: "Marbles", status: "Needs Attention", lastCheckIn: "8 hours ago" },
  { id: 7, name: "Flint", status: "Thriving", lastCheckIn: "1 hour ago" },
  { id: 8, name: "Obsidian", status: "Vet Required", lastCheckIn: "5 days ago" },
  { id: 9, name: "Sandy", status: "Thriving", lastCheckIn: "yesterday" },
  { id: 10, name: "Cobble", status: "Needs Attention", lastCheckIn: "2 days ago" },
];

function StatusBadge({ status }) {
  const styles = {
    Thriving:
      "bg-green-100 text-green-900 border-green-200 hover:bg-green-100 dark:bg-green-950 dark:text-green-200 dark:border-green-900",
    "Needs Attention":
      "bg-amber-100 text-amber-900 border-amber-200 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-900",
    "Vet Required":
      "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/10",
  };

  return (
    <Badge
      variant="outline"
      className={cn("font-medium", styles[status])}
    >
      {status}
    </Badge>
  );
}

export default function RockRoster() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
        <header className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Rock Roster
            </h1>
            <p className="text-muted-foreground">
              Track every rock's wellness journey.
            </p>
          </div>
          <Button>Add Rock</Button>
        </header>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last check-in</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rocks.map((rock) => (
                  <TableRow key={rock.id}>
                    <TableCell className="font-medium text-foreground">
                      {rock.name}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={rock.status} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {rock.lastCheckIn}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        Check In
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
