import { useState } from "react"
import { useNavigate } from "react-router-dom"

import Navbar from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { apiRequest, apiUrlConfigured } from "@/services/api"

const categories = [
  "Traffic",
  "Accident",
  "Fire",
  "Medical",
  "Crime",
  "Infrastructure",
  "Other",
]

const severities = ["Low", "Medium", "High", "Critical"]

export default function ReportIncident() {
  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState(categories[0])
  const [severity, setSeverity] = useState(severities[1])
  const [locationText, setLocationText] = useState("")
  const [description, setDescription] = useState("")

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (isSubmitting) return
    setError("")
    setSuccess(false)

    setIsSubmitting(true)
    try {
      const payload = {
        title,
        category,
        severity,
        location: locationText,
        description,
        createdAt: new Date().toISOString(),
      }

      await apiRequest("/incidents", {
        method: "POST",
        body: JSON.stringify(payload),
      })

      setSuccess(true)
      setTitle("")
      setLocationText("")
      setDescription("")
      setCategory(categories[0])
      setSeverity(severities[1])
    } catch (err) {
      setError(err?.message || "Failed to submit incident report.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="container mx-auto px-6 py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Report an Incident</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Share what happened and where. Keep it short and clear.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" type="button" onClick={() => navigate(-1)}>
              Back
            </Button>
            <Button variant="outline" type="button" onClick={() => navigate("/dashboard")}>
              Dashboard
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Incident details</CardTitle>
              <CardDescription>
                Fields marked required must be filled.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="title">
                    Title <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="title"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    type="text"
                    placeholder="E.g., Road blocked near Main Street"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    autoComplete="off"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="category">
                      Category <span className="text-destructive">*</span>
                    </label>
                    <select
                      id="category"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                    >
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="severity">
                      Severity <span className="text-destructive">*</span>
                    </label>
                    <select
                      id="severity"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      value={severity}
                      onChange={(e) => setSeverity(e.target.value)}
                      required
                    >
                      {severities.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="location">
                    Location <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="location"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    type="text"
                    placeholder="E.g., Near City Mall, Gate 2"
                    value={locationText}
                    onChange={(e) => setLocationText(e.target.value)}
                    required
                    autoComplete="off"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="description">
                    Description <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    id="description"
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="What happened? Any hazards or injuries?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>

                {error && (
                  <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="rounded-md border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-primary">
                    Incident submitted successfully.
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting…" : "Submit Report"}
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    {apiUrlConfigured
                      ? "Your report will be sent to the server."
                      : "Set VITE_API_URL to enable submission."}
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tips</CardTitle>
              <CardDescription>Help responders act faster</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>Use a clear title and a specific location.</p>
              <p>Include hazards, injuries, and visible damage.</p>
              <p>If you’re unsure, choose “Other” and describe it.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
