import { Mic, Radio, ShieldCheck } from "lucide-react";

import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const checklist = [
  "Talk button placeholder",
  "Voice transport arrives in step-2",
  "Insights panel lands in step-4",
];

export function DemoPlaceholder() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-12 sm:px-10 lg:px-12">
      <Card className="overflow-hidden">
        <CardHeader className="border-b border-[var(--color-line)]">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Main Branch</Badge>
            <Badge>Workshop Starter Route</Badge>
          </div>
          <CardTitle>Voice Survey Workshop</CardTitle>
          <CardDescription>
            This is the initial <code>/demo</code> placeholder. The live workshop will turn
            this frame into a voice interviewer with realtime audio, live transcripts, and
            structured insights.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 pt-8 lg:grid-cols-[1fr_0.8fr]">
          <section className="rounded-[1.75rem] border border-[var(--color-line)] bg-white/70 p-6">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--color-accent)]">
              Demo status
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button disabled className="gap-2">
                <Mic className="size-4" />
                Talk to Interviewer
              </Button>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                <Radio className="size-4" />
                Not connected
              </span>
            </div>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
              Step branches progressively unlock the actual survey, token bootstrap,
              microphone flow, interview transcript, and insights analysis.
            </p>
          </section>

          <section className="rounded-[1.75rem] border border-[var(--color-line)] bg-white/70 p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent-ink)]">
              <ShieldCheck className="size-4" />
              Build map
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-[var(--color-muted)]">
              {checklist.map((item) => (
                <li
                  className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel-strong)] px-4 py-3"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </CardContent>
      </Card>
    </main>
  );
}
