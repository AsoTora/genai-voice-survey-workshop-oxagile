# Voice Survey Workshop

## Purpose

This repo is a public live-coding workshop starter. The final outcome is a single-page voice survey app where a participant clicks `Talk to Interviewer`, answers 5 spoken survey questions, and receives AI-generated insights after the interview finishes.

The original source of truth is [docs/workshop_plan.pdf](docs/workshop_plan.pdf). The markdown docs in this repo are aligned to that PDF, with one deliberate change: use `pnpm` instead of `npm`.

## Workshop Branch Model

- `main`: runnable scaffold, placeholder `/demo`, `/health`, docs, Docker, Fly config
- `step-1-scaffold`: hardcoded survey content and rendered demo page
- `step-2-voice`: ephemeral token endpoint and browser voice connection
- `step-3-interview`: system prompt, first-question kickoff, live transcript
- `step-4-insights`: completion detection and structured post-interview insights
- `complete`: fully working fallback branch for the workshop host

Each branch should be independently runnable so attendees can recover by checking out the matching step.

## Architecture

```text
Browser (/demo)
  -> React Router v7 SSR UI
  -> OpenAI Realtime over WebRTC for live audio
  -> Express endpoints for token bootstrap and final insights

Express server
  -> POST /api/token
  -> POST /api/insights
  -> GET /health

OpenAI usage
  -> Realtime API for live interview turns
  -> Chat Completions with Zod validation for insights
```

Audio flows directly browser -> OpenAI. The server never proxies the microphone stream.

## Conventions

- Use `pnpm`
- Use Node 22+
- Keep survey content hardcoded in JSON for the workshop
- No auth, no database, no admin UI, no persistence
- English-only
- Use `zod` for schema validation
- Use the OpenAI Agents SDK as the canonical voice implementation path
- Keep the workshop docs and branch guide updated when the implementation changes

## Key Files And Contracts

- Public route: `/demo`
- Health check: `GET /health`
- Realtime bootstrap: `POST /api/token`
- Insights analysis: `POST /api/insights`
- Survey source of truth: one local JSON file with `title`, `description`, `questions`

## Environment

```bash
OPENAI_API_KEY=
```

Required for the voice and insights branches.
