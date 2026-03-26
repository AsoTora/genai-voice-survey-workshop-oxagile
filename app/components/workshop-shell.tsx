import { ArrowRight, Dot } from "lucide-react";
import { Link } from "react-router";

import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

export function WorkshopShell() {
  return (
    <main className="grain mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-12 sm:px-10 lg:px-12">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="space-y-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>React Router v7 + Express</Badge>
            <Badge>OpenAI Realtime Workshop</Badge>
          </div>
          <div className="space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.45em] text-[var(--color-accent)]">
              Live-coding blueprint
            </p>
            <h1 className="max-w-3xl text-5xl font-black tracking-[-0.06em] text-balance sm:text-6xl lg:text-7xl">
              Voice Survey Workshop
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[var(--color-muted)] sm:text-xl">
              Build the voice interviewer live, one branch at a time. The live
              workshop starts on the /demo route, and this shell stays intentionally
              lean on <code>main</code> so every workshop branch can reveal one
              clear step of the build.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white shadow-[0_14px_30px_rgba(31,143,106,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-ink)]"
              to="/demo"
            >
              Open Workshop Demo
              <ArrowRight className="size-4" />
            </Link>
            <a
              className="font-mono text-sm uppercase tracking-[0.22em] text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
              href="https://openai.github.io/openai-agents-js/guides/voice-agents/quickstart/"
              rel="noreferrer"
              target="_blank"
            >
              Voice Agents Quickstart
            </a>
          </div>
        </section>

        <Card className="overflow-hidden">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge>Workshop Shape</Badge>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                <Dot className="size-5 text-[var(--color-accent)]" />
                Starter State
              </span>
            </div>
            <CardTitle>What ships on main</CardTitle>
            <CardDescription>
              A runnable SSR app, a public <code>/demo</code> route placeholder, a health
              check, Docker, Fly.io deployment assets, and workshop docs aligned to the
              original PDF.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 font-mono text-sm text-[var(--color-muted)]">
            <div className="rounded-3xl border border-[var(--color-line)] bg-white/70 p-4">
              <p>main</p>
              <p className="mt-2 text-[13px] leading-6">
                Placeholder shell only. Step branches layer in survey content, voice
                transport, interview flow, and insights.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--color-line)] bg-white/70 p-4">
              <p>Recovery flow</p>
              <p className="mt-2 text-[13px] leading-6">
                If the live coding stalls, switch branches or open the fallback URL
                without changing the workshop narrative.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
