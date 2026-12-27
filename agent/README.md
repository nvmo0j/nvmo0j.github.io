# jasmine.ai: the AI version of me

The chat on the intro section can run in two modes:

- **scripted** (default): keyword-matched replies in `main.js`. No server needed.
- **AI**: Claude answers as me, using `persona.md` as its instructions.
  This needs the small server in this folder (a Cloudflare Worker). The
  server holds the API key so it's never exposed on the public site.

If the AI server is ever down or slow, the chat quietly falls back to the
scripted replies.

## "training" = editing persona.md

There's no model training step. `persona.md` is the whole brain: my voice,
the facts it may state, and its limits. To change how it talks, edit that
file and redeploy (`npm run deploy`). The best upgrade is section 5: add
real messages written the way I actually text.

Note: `persona.md` is in the public repo, so anyone can read it. That's
fine; it only holds what's already on the site.

## one-time setup (about 15 minutes)

1. **Claude API key.** Sign in at https://platform.claude.com (a Console
   account, separate from claude.ai), add a little credit, create an API key,
   and **set a monthly spend limit** under Limits (e.g. $10).
2. **Cloudflare account.** Free at https://dash.cloudflare.com/sign-up.
3. **Deploy** (in Terminal):

   ```bash
   cd ~/Desktop/jasmine-portfolio/agent
   npm install
   npx wrangler login
   npx wrangler secret put ANTHROPIC_API_KEY
   npm run deploy
   ```

   `secret put` asks you to paste the key, which stays in Cloudflare.
   `deploy` prints a URL like `https://jasmine-ai.<you>.workers.dev`.
4. Paste that URL into `agentEndpoint` near the top of `main.js`, then push.

## guardrails already on

- only `nvmo0j.github.io` (and localhost for testing) can call the server
- 20 messages per minute per visitor (`wrangler.toml`)
- visitor messages capped at 600 characters, last 12 messages of history
- visitors can't inject their own system instructions
- if Claude declines a message for safety, the site falls back to scripted replies

## cost

About 1–2¢ per message on `claude-opus-5-5` (persona ≈ 2.3K tokens + chat).
To make it much cheaper, change `MODEL` in `worker.js` to `claude-haiku-5-5`.

## test locally

Create `agent/.dev.vars` (git-ignored) with `ANTHROPIC_API_KEY=...`, run
`npm run dev`, then temporarily set `agentEndpoint` to `http://127.0.0.1:8787`
and open the site at http://localhost:5173.

Wrangler here is pinned to 4.172 because newer versions need Node 22.19+.
