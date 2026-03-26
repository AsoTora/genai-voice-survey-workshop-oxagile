# Voice Survey Workshop

![Oxagile logo](public/oxagile-logo.svg)

Public starter repo for a 60-minute live workshop that builds a voice-powered survey app with OpenAI Realtime, React Router v7, and Express.

## What This Repo Is

- `main` is intentionally lean: a runnable SSR scaffold, a placeholder `/demo` route, a `/health` endpoint, Docker, Fly.io config, and workshop docs.
- The workshop is taught branch-by-branch. Each named branch represents a checkpoint attendees can jump to if they fall behind.
- The final app is a single-page voice interviewer: talk to an AI voice, answer 5 survey questions, then view structured insights.

## What The Complete Branch Includes

- A hardcoded 5-question employee-experience survey in JSON
- Browser-side OpenAI Realtime voice connection using the Agents SDK
- Prompt-driven interview flow with live transcript rendering
- Explicit survey completion signaling via `survey_complete`
- Server-side insights generation with Zod-validated structured output
- Docker and Fly.io deployment assets for the presenter fallback app

## Architecture

```text
┌────────────────────────────────────────────────────────────┐
│ Browser                                                    │
│                                                            │
│  React Router /demo page                                   │
│  ├─ survey content + talk control                          │
│  ├─ transcript panel                                       │
│  └─ insights panel                                         │
│                                                            │
│  RealtimeSession (@openai/agents/realtime)                 │
│  ├─ microphone input                                       │
│  ├─ speaker output                                         │
│  └─ event/history stream                                   │
└───────────────┬───────────────────────────────┬────────────┘
                │                               │
                │ POST /api/token               │ WebRTC audio + events
                │ POST /api/insights            │
                ▼                               ▼
┌─────────────────────────────┐     ┌────────────────────────┐
│ Express Server              │     │ OpenAI Realtime API    │
│                             │     │                        │
│  GET /health                │     │  live speech-to-speech │
│  POST /api/token            │     │  interview behavior    │
│  POST /api/insights         │     │  tool calls            │
└───────────────┬─────────────┘     └────────────────────────┘
                │
                │ Chat Completions + Zod parsing
                ▼
       ┌────────────────────────────┐
       │ OpenAI Chat Completions    │
       │                            │
       │  summary                   │
       │  themes[]                  │
       │  quotes[]                  │
       └────────────────────────────┘
```

Audio never passes through the Express server. The server only mints the short-lived Realtime client secret and performs the final transcript analysis.

## Request Flow

1. `/demo` loads the survey definition from local JSON.
2. The user clicks `Talk to Interviewer`.
3. The client requests `POST /api/token`.
4. The browser opens an OpenAI Realtime session with the returned client secret.
5. The assistant interviews the participant and updates the transcript view from session history.
6. The assistant calls `survey_complete` after all 5 questions are sufficiently answered.
7. The client sends the final transcript to `POST /api/insights`.
8. The server validates the structured result and the UI renders summary, themes, and quotes.

## Branch Guide

- `main`: bare scaffold and placeholder `/demo`
- `step-1-scaffold`: survey JSON and rendered demo page
- `step-2-voice`: ephemeral token endpoint and browser voice connection
- `step-3-interview`: prompt-driven interview flow and live transcript
- `step-4-insights`: interview completion detection and structured insights
- `complete`: full working demo and workshop fallback branch

Prompt packs for the workshop steps live in [docs/agent-prompts.md](docs/agent-prompts.md).

## Local Setup

Requirements:

- Node.js 22+
- `pnpm`
- `OPENAI_API_KEY` with Realtime API access for the voice branches

Install and run:

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Open:

- [http://localhost:5173/](http://localhost:5173/)
- [http://localhost:5173/demo](http://localhost:5173/demo)
- [http://localhost:5173/health](http://localhost:5173/health)

## Workshop Flow

1. Start on `main`.
2. Live-code each phase in sequence.
3. If the workshop falls behind, jump to the matching branch.
4. If local voice or network fails, switch to the deployed fallback from `complete`.

Branch recovery examples:

```bash
git checkout step-2-voice
pnpm install
pnpm dev
```

```bash
git checkout complete
pnpm install
pnpm dev
```

## Verification

Run the lean smoke checks:

```bash
pnpm test
pnpm typecheck
pnpm build
```

## Deploying to Fly.io

Install the Fly.io CLI (`flyctl`): <https://fly.io/docs/flyctl/install/>

This repo includes a starter `fly.toml`. Update the Fly app name before the first deploy if needed.

```bash
fly launch --copy-config --no-deploy
fly secrets set OPENAI_API_KEY=...
fly deploy
```

The workshop presenter should pre-deploy the `complete` branch as the public fallback app before the live session.

## Presenter Notes

See [docs/presenter-checklist.md](docs/presenter-checklist.md) for the branch recovery flow, fallback asset checklist, and pre-workshop runbook.

## Relevant Files

- [app/routes/demo.tsx](/Users/asotora/Work/oxa/voice-interview-workshop/app/routes/demo.tsx)
- [app/lib/interviewer-prompt.ts](/Users/asotora/Work/oxa/voice-interview-workshop/app/lib/interviewer-prompt.ts)
- [server/token.ts](/Users/asotora/Work/oxa/voice-interview-workshop/server/token.ts)
- [server/insights.ts](/Users/asotora/Work/oxa/voice-interview-workshop/server/insights.ts)
- [docs/agent-prompts.md](docs/agent-prompts.md)
