// jasmine.ai backend: a tiny Cloudflare Worker that sits between the website
// and Claude. The API key lives here as a secret, never in the public site.
//
//   website  --POST {messages}-->  this worker  --persona.md + messages-->  Claude
//            <--{reply}---------                <--reply--------------
//
// Deploy steps are in agent/README.md.

import Anthropic from "@anthropic-ai/sdk";
import PERSONA from "./persona.md";

const MODEL = "claude-opus-5-5";
const MAX_TURNS = 12;        // how much chat history the model sees
const MAX_CHARS = 600;       // longest visitor message accepted
const ALLOWED_ORIGINS = [
  "https://nvmo0j.github.io",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

// strip the HTML comments (editing notes) out of the persona before sending it
const SYSTEM = PERSONA.replace(/<!--[\s\S]*?-->/g, "").trim();

const cors = (origin) => ({
  "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin",
});

const json = (body, status, origin) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...cors(origin) } });

// Only accept a clean user/assistant transcript: plain strings, alternating,
// starting and ending with the visitor. Anything else is dropped, so a visitor
// can't smuggle in their own "system" instructions.
function cleanHistory(raw) {
  if (!Array.isArray(raw)) return null;
  const msgs = raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .filter((m) => m.content)
    .slice(-MAX_TURNS);
  const out = [];
  for (const m of msgs) {
    if (out.length && out[out.length - 1].role === m.role) out[out.length - 1] = m; // keep the latest of a doubled role
    else out.push(m);
  }
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== "POST") return json({ error: "POST only" }, 405, origin);
    if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: "origin not allowed" }, 403, origin);

    // per-visitor rate limit (configured in wrangler.toml)
    if (env.CHAT_LIMIT) {
      const ip = request.headers.get("CF-Connecting-IP") || "anon";
      const { success } = await env.CHAT_LIMIT.limit({ key: ip });
      if (!success) return json({ error: "slow down" }, 429, origin);
    }

    let body;
    try { body = await request.json(); } catch { return json({ error: "bad json" }, 400, origin); }
    const messages = cleanHistory(body?.messages);
    if (!messages) return json({ error: "bad messages" }, 400, origin);

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: env.ANTHROPIC_BASE_URL || undefined, maxRetries: 1 });
    try {
      const response = await client.beta.messages.create({
        model: MODEL,
        max_tokens: 2000,                       // replies are 1–3 sentences; room left for brief thinking
        output_config: { effort: "low" },       // chat doesn't need deep reasoning; keeps it fast and cheap
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",                   // if a safety check declines, Anthropic retries on a fallback model
        system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
        messages,
      });

      if (response.stop_reason === "refusal") return json({ reply: null }, 200, origin);
      const reply = response.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
      return json({ reply: reply || null }, 200, origin);
    } catch (err) {
      if (err instanceof Anthropic.RateLimitError) return json({ error: "busy" }, 429, origin);
      if (err instanceof Anthropic.APIError) console.error("claude api error", err.status, err.message);
      else console.error("worker error", err);
      return json({ error: "upstream" }, 502, origin);
    }
  },
};
