# Voice Survey Workshop Build Plan

## Summary

Implement the workshop as a branch-driven public starter repo. The app is one React Router v7 + Express project with a single `/demo` experience that evolves step-by-step from placeholder scaffold to a complete voice survey demo.

The workshop keeps Fly.io deployment and branch recovery in scope. The only intentional deviation from the original PDF is package management: use `pnpm`.

## Build Sequence

- `main`
  - Runnable SSR scaffold
  - Placeholder `/demo`
  - `GET /health`
  - Docker + Fly.io config
  - Presenter and branch-recovery docs
- `step-1-scaffold`
  - Hardcoded survey JSON with exactly 5 employee-satisfaction questions
  - Rendered survey header, question list, and visible `Talk to Interviewer` button
- `step-2-voice`
  - `POST /api/token`
  - Browser microphone flow
  - OpenAI Realtime connection via Agents SDK
  - Visible connection state
- `step-3-interview`
  - Interviewer system prompt
  - AI starts first
  - Live transcript for user and assistant turns
  - Prompt-driven question progression
- `step-4-insights`
  - Explicit completion signal
  - `POST /api/insights`
  - Zod-validated `summary`, `themes`, `quotes`
- `complete`
  - Polished loading and error states
  - Mobile-usable layout
  - Reliable fallback branch for the presenter

## Interfaces

- Route: `/demo`
- Health check: `GET /health`
- Realtime token bootstrap: `POST /api/token`
- Insights endpoint: `POST /api/insights`
- Survey JSON contract:
  - `title`
  - `description`
  - `questions: string[]`

## Verification

- `main`
  - `pnpm test`
  - `pnpm typecheck`
  - `pnpm build`
- `step-1-scaffold`
  - `/demo` shows title, 5 questions, and the talk button
- `step-2-voice`
  - missing `OPENAI_API_KEY` fails clearly
  - microphone denial stays non-crashing
  - successful token fetch enables connection
- `step-3-interview`
  - assistant greets first
  - transcript updates while speaking
- `step-4-insights`
  - completion fires once
  - malformed model output is rejected by schema validation
- `complete`
  - end-to-end local happy path works
  - Fly.io deployment is ready for the presenter fallback app
