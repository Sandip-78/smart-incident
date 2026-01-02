import { Suspense, lazy, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { useNavigate } from "react-router-dom"
import Navbar from "@/components/Navbar"
import { cn } from "@/lib/utils"
import { Marquee } from "@/components/ui/marquee"
import { TypingAnimation } from "@/components/ui/typing-animation"

const LazyHighlighter = lazy(() =>
  import("@/components/ui/highlighter").then((m) => ({ default: m.Highlighter }))
)
const LazyDottedMap = lazy(() =>
  import("@/components/ui/dotted-map").then((m) => ({ default: m.DottedMap }))
)

function HighlightText({ children, ...props }) {
  return (
    <Suspense fallback={<>{children}</>}>
      <LazyHighlighter {...props}>{children}</LazyHighlighter>
    </Suspense>
  )
}

const markers = [
 
]

const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/john",
  },
  {
    name: "Jane",
    username: "@jane",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jane",
  },
  {
    name: "Jenny",
    username: "@jenny",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jenny",
  },
  {
    name: "James",
    username: "@james",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/james",
  },
]

const firstRow = reviews.slice(0, reviews.length / 2)
const secondRow = reviews.slice(reviews.length / 2)

function ReviewCard({ img, name, username, body }) {
  return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img
          className="rounded-full"
          width="32"
          height="32"
          alt=""
          src={img}
          loading="lazy"
          decoding="async"
        />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">{name}</figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  )
}





export default function Home() {
  const navigate = useNavigate()
  const [enableEffects, setEnableEffects] = useState(false)

  useEffect(() => {
    const enable = () => setEnableEffects(true)

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const id = window.requestIdleCallback(enable, { timeout: 1200 })
      return () => window.cancelIdleCallback?.(id)
    }

    const t = setTimeout(enable, 250)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-background text-foreground">
        <Navbar />
      </div>
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,transparent, hsl(var(--background))_70%)]" />
          {enableEffects && (
            <Suspense fallback={null}>
              <LazyDottedMap
                markers={markers}
                markerColor="hsl(var(--primary))"
                className={cn(
                  "absolute inset-0 h-full w-full",
                  "text-foreground/25",
                  "[mask-image:radial-gradient(320px_circle_at_center,white,transparent)]"
                )}
              />
            </Suspense>
          )}
        </div>
        <div className="container mx-auto px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              <span>Smart Incident </span>
              <TypingAnimation
                as="span"
                className="leading-tight tracking-tight"
                words={["Reporting", "Real-Time Alerts", "Tracking", "Live Updates", "Response"]}
                loop
              />
            </h1>
            <p className="mt-5 text-base sm:text-lg text-muted-foreground">
              Report and track incidents in your city in{" "}
              <HighlightText
                action="underline"
                color="hsl(var(--primary))"
                isView
                iterations={1}
                animationDuration={700}
                delay={150}
              >
                real time
              </HighlightText>
              . Help authorities and communities{" "}
              <HighlightText
                action="underline"
                color="hsl(var(--primary))"
                isView
                iterations={1}
                animationDuration={700}
                delay={250}
              >
                respond faster
              </HighlightText>
              .
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" onClick={() => navigate("/login")}>
                Get Started
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate("/report-incident")}
              >
                Report an Incident
              </Button>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border bg-muted/40 px-4 py-2 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Built for fast reporting and clear updates
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-12 sm:py-16">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            A simple flow, end to end
          </h2>
          <p className="mt-3 text-muted-foreground">
            Submit details, follow progress, and help responders prioritize.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="bg-card/60">
            <CardHeader>
              <CardTitle>Report</CardTitle>
              <CardDescription>
                Quickly submit incident details from anywhere.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Add location, category, and a short description.
            </CardContent>
          </Card>

          <Card className="bg-card/60">
            <CardHeader>
              <CardTitle>Track</CardTitle>
              <CardDescription>Follow incident updates in real time.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              See status changes and new information as it’s verified.
            </CardContent>
          </Card>

          <Card className="bg-card/60">
            <CardHeader>
              <CardTitle>Respond</CardTitle>
              <CardDescription>
                Help authorities and communities act faster.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Surface what matters most to speed up decision-making.
            </CardContent>
          </Card>
        </div>

        <div className="mt-12">
          <div className="mx-auto mb-6 max-w-2xl text-center">
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              What people are saying
            </h3>
            <p className="mt-2 text-muted-foreground">
              Trusted by communities to report, track, and respond faster.
            </p>
          </div>

          {enableEffects ? (
            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border bg-card/40 py-6">
              <Marquee pauseOnHover className="[--duration:20s]">
                {firstRow.map((review) => (
                  <ReviewCard key={review.username} {...review} />
                ))}
              </Marquee>
              <Marquee reverse pauseOnHover className="[--duration:20s]">
                {secondRow.map((review) => (
                  <ReviewCard key={review.username} {...review} />
                ))}
              </Marquee>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
            </div>
          ) : (
            <div className="relative w-full overflow-hidden rounded-xl border bg-card/40 py-6">
              <div className="mx-auto max-w-2xl px-6">
                <p className="text-center text-sm text-muted-foreground">
                  Loading reviews…
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-t bg-muted/30">
        <div className="container mx-auto px-6 py-12 sm:py-16">
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">
                Ready to make your city safer?
              </h3>
              <p className="mt-2 text-muted-foreground">
                Sign in to start reporting and tracking incidents.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => navigate("/login")}>
                Sign In
              </Button>
              <Button onClick={() => navigate("/register")}>Create Account</Button>
            </div>
          </div>
        </div>
      </section>

    <footer className="border-t bg-background">
      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium">Smart Incident</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Report, track, and respond faster.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => navigate("/")}
            >
              Home
            </button>
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => navigate("/report-incident")}
            >
              Report
            </button>
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => navigate("/register")}
            >
              Sign Up
            </button>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Smart Incident. All rights reserved.</p>
          <p className="sm:text-right">Built with Vite + React</p>
        </div>
      </div>
    </footer>
    </div>
  )
}
