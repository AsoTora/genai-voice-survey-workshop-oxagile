# Presenter Checklist

## Before The Workshop

- Verify each branch boots locally with `pnpm install && pnpm dev`.
- Pre-deploy the `complete` branch to a public Fly.io app.
- Record a 30-second happy-path fallback video and store it locally.
- Confirm Chrome microphone permissions are allowed for `localhost`.
- Test the complete voice flow once with a real `OPENAI_API_KEY`.

## Live Recovery

- If local coding slips: `git checkout step-N && pnpm dev`
- If local voice fails twice: open the deployed fallback URL
- If networking is unstable everywhere: play the recorded video and continue narrating from code

## Fill These In Before Going Live

- Fallback URL: `TODO`
- Recorded video path: `TODO`
- Presenter branch reset command: `git checkout main`
- Recovery branch shortcut: `git checkout complete`
