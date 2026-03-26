import { Mic, Radio } from "lucide-react";

import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

type DemoSurvey = {
  title: string;
  description: string;
  questions: string[];
};

export function DemoSurveyPage({ survey }: { survey: DemoSurvey }) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-12 sm:px-10 lg:px-12">
      <Card className="overflow-hidden">
        <CardHeader className="border-b border-[var(--color-line)]">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Step 1</Badge>
            <Badge>Survey Scaffold</Badge>
          </div>
          <CardTitle>{survey.title}</CardTitle>
          <CardDescription>{survey.description}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 pt-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
              Interview questions
            </p>
            <ol className="space-y-3">
              {survey.questions.map((question, index) => (
                <li
                  className="rounded-[1.5rem] border border-[var(--color-line)] bg-white/70 px-5 py-4 text-sm leading-7 text-[var(--color-ink)]"
                  key={question}
                >
                  <span className="mr-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                    Q{index + 1}
                  </span>
                  {question}
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-[1.75rem] border border-[var(--color-line)] bg-white/70 p-6">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                Voice status
              </p>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                <Radio className="size-4" />
                Waiting for step-2
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
              The interviewer button is visible here on purpose. Step 2 will wire it to the
              Realtime token endpoint and browser audio session.
            </p>
            <Button className="mt-6 gap-2" disabled>
              <Mic className="size-4" />
              Talk to Interviewer
            </Button>
          </section>
        </CardContent>
      </Card>
    </main>
  );
}
