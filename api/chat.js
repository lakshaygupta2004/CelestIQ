// Server-only Gemini proxy. Never send the provider key or provider error body to a browser.
export function createChatHandler({ env = process.env, fetchImpl = fetch, now = Date.now } = {}) {
  const windows = new Map();
  return async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return res.status(405).json({ error: "Method not allowed." });
    }
    if (req.headers?.["sec-fetch-site"] === "cross-site") {
      return res.status(403).json({ error: "Cross-site request denied." });
    }
    const prompt = req.body?.prompt;
    if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 4000) {
      return res.status(400).json({ error: "Enter a prompt between 1 and 4000 characters." });
    }
    const model = env.GEMINI_MODEL;
    if (!env.GEMINI_API_KEY || !model || !/^[a-zA-Z0-9._-]+$/.test(model)) {
      return res.status(503).json({ error: "The AI service is not configured." });
    }
    // Best-effort per-instance throttling. Configure distributed/edge limits before public production.
    const time = now();
    for (const [ip, state] of windows) {
      if (state.expires <= time) windows.delete(ip);
    }
    const ip = String(req.headers?.["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
    const state = windows.get(ip) || { count: 0, expires: time + 60000 };
    if (state.count >= 10 || (!windows.has(ip) && windows.size >= 1000)) {
      return res.status(429).json({ error: "Too many requests. Try again shortly." });
    }
    state.count += 1;
    windows.set(ip, state);
    try {
      const response = await fetchImpl(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt.trim() }] }],
            generationConfig: { maxOutputTokens: 2048 },
          }),
          signal: AbortSignal.timeout(25000),
        }
      );
      if (!response.ok) {
        return res.status(502).json({ error: "The AI provider is unavailable. Please try again later." });
      }
      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("");
      if (!text) return res.status(502).json({ error: "The AI provider returned no response." });
      return res.status(200).json({ text });
    } catch {
      return res.status(502).json({ error: "The AI provider is temporarily unavailable." });
    }
  };
}

export default createChatHandler();
