import Navbar from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useAuth } from "@/hooks/useAuth"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const navigate = useNavigate()
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="container mx-auto px-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Welcome{user?.email ? `, ${user.email}` : ""}. Track incident progress and take quick actions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => navigate("/report-incident")}>Report an Incident</Button>
            <Button variant="outline" onClick={() => navigate("/")}>Home</Button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Open Incidents</CardTitle>
              <CardDescription>Items awaiting action</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold">—</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Connect to your API to show counts.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>In Review</CardTitle>
              <CardDescription>Being verified or triaged</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold">—</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Statuses update as reports are processed.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resolved</CardTitle>
              <CardDescription>Closed incidents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold">—</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Keep a record for audits and follow-ups.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates will appear here</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border bg-card/40 p-4 text-sm text-muted-foreground">
                No activity yet. Submit a report to get started.
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" onClick={() => navigate("/report-incident")}>
                Report Incident
              </Button>
              <Button className="w-full" variant="outline" onClick={() => navigate("/")}>
                Back to Home
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
