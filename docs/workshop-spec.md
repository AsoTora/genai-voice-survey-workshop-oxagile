# Workshop Spec: Voice Survey App

## Goal

Build a single public page at `/demo` where a participant can speak with an AI interviewer, answer 5 hardcoded survey questions, and receive structured insights after completion.

This spec follows the original workshop PDF, with `pnpm` replacing `npm`.

## Canonical Implementation Choices

- Framework: React Router v7 SSR with Express
- Styling: Tailwind CSS v4 with local shadcn-style UI primitives
- Voice path: OpenAI Agents SDK Realtime session in the browser
- Realtime bootstrap endpoint: `POST /api/token`
- Insights endpoint: `POST /api/insights`
- Completion signal: a Realtime tool call such as `survey_complete`
- Deployment target: Docker -> Fly.io

## Demo Behavior

1. The page renders survey framing and a visible `Talk to Interviewer` button.
2. Clicking the button requests an ephemeral Realtime client secret from the server.
3. The browser opens the voice session, the AI greets first, and the interview begins.
4. The transcript updates live for both participant and assistant turns.
5. After the fifth question is sufficiently answered, the interview completes once.
6. The client sends the final transcript to the server for structured analysis.
7. The UI renders:
   - summary
   - key themes
   - notable quotes

## Server Contracts

### `POST /api/token`

- Reads `OPENAI_API_KEY` on the server
- Calls OpenAI Realtime client secret bootstrap
- Returns the short-lived client secret only
- Fails clearly if the API key is missing or the upstream call fails

### `POST /api/insights`

Input:

- transcript
- survey title
- survey questions

Output:

- `summary: string`
- `themes: string[]`
- `quotes: Array<{ text: string; context: string }>`

Validation:

- use `zod`
- reject malformed model output

## Branch Expectations

- `main`: placeholder scaffold only
- `step-1-scaffold`: survey content rendered
- `step-2-voice`: voice connection works
- `step-3-interview`: conversation flow works
- `step-4-insights`: insights appear after completion
- `complete`: presenter fallback branch
