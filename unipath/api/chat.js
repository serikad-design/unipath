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

  const apiKey = (process.env.GROQ_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(500).json({
      error: 'GROQ_API_KEY is not configured. Add it to Vercel Environment Variables.',
    });
  }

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

  const history = messages
    .slice(-10)
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant'))
    .map((m) => ({
      role: m.role,
      content: String(m.content ?? '').slice(0, 3000),
    }));

  const groqUrl = [
    'https://api.groq.com',
    '/openai/v1',
    '/chat/completions',
  ].join('');

  try {
    const response = await fetch(groqUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + apiKey,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
        max_tokens: 900,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return res.status(response.status).json({
        error: errorData?.error?.message || 'API error: ' + response.status,
      });
    }

    const data = await response.json();
    const firstChoice = Array.isArray(data?.choices) ? data.choices.at(0) : null;
    const reply = (firstChoice?.message?.content || '').trim();

    if (!reply) {
      return res.status(502).json({ error: 'Empty response from the model.' });
    }

    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({
      error: 'Server error: ' + (error?.cause?.message || error.message),
    });
  }
}
