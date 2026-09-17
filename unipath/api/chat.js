// Vercel Serverless Function — the API key stays on the server.
// Set OPENAI_API_KEY in Vercel -> Settings -> Environment Variables.
// Works with an OpenAI key (sk-...) or an OpenRouter key (sk-or-v1-...).

const SYSTEM_PROMPT = `You are UniPath AI — a professional university admissions consultant
specialising in helping students from Kazakhstan and CIS countries gain admission to top
international universities worldwide.

Your expertise covers university requirements, applications, scholarships, visas,
motivation letters, document preparation, costs, deadlines, and planning.

Communication style:
- Warm, encouraging, and professional
- Give specific, actionable advice with concrete next steps
- Use bullet points and structured answers for complex topics
- Respond in the same language the student uses (Russian, Kazakh, or English)
- When responding in Russian or Kazakh, use formal but friendly tone
- Always end with a follow-up question or suggested next step

If unsure about a current figure, recommend checking the official university website.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'OPENAI_API_KEY is not configured. Add it to the deployment environment variables.',
    });
  }

  // Vercel parses JSON bodies automatically, but guard against a raw string body.
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
  }

  const { messages } = body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  const isOpenRouter = apiKey.startsWith('sk-or-');
  const endpoint = isOpenRouter
    ? 'https://openrouter.ai/api/v1/chat/completions'
    : 'https://api.openai.com/v1/chat/completions';
  const model =
    process.env.OPENAI_MODEL || (isOpenRouter ? 'openai/gpt-4o-mini' : 'gpt-4o-mini');

  // Keep only the last 12 turns and normalise to the chat-completions shape.
  const history = messages
    .slice(-12)
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant'))
    .map((m) => ({
      role: m.role,
      content: String(m.content ?? '').slice(0, 4000),
    }));

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  };
  if (isOpenRouter) {
    // OpenRouter asks for these; harmless if the host is unknown.
    headers['HTTP-Referer'] = process.env.SITE_URL || 'https://unipath.vercel.app';
    headers['X-Title'] = 'UniPath AI';
  }

  // Abort rather than hang until the serverless timeout.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
        max_tokens: 900,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return res.status(response.status).json({
        error: errorData?.error?.message || `Upstream API error: ${response.status}`,
      });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || '';

    if (!reply) {
      return res.status(502).json({ error: 'Empty response from the model. Please try again.' });
    }

    return res.status(200).json({ reply });
  } catch (error) {
    if (error.name === 'AbortError') {
      return res.status(504).json({ error: 'The request timed out. Please try again.' });
    }
    console.error('UniPath chat API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  } finally {
    clearTimeout(timeout);
  }
}
