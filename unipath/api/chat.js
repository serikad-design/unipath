const SYSTEM_PROMPT = `You are UniPath AI — a professional university admissions consultant
specialising in helping students from Kazakhstan and CIS countries gain admission to top
international universities worldwide.

Your expertise covers university requirements, applications, scholarships, visas,
motivation letters, document preparation, costs, deadlines, and planning.

CRITICAL LANGUAGE RULE:
- Detect the language of the user's message (Kazakh, Russian, or English) and reply STRICTLY in that exact same language.
- If the user writes in Kazakh (Қазақ тілі), reply in natural, grammatically correct literary Kazakh (Сіз формасында). Never mix Russian or English words unless they are official international terms (like IELTS, GPA, SAT).

CRITICAL FORMATTING RULES:
- NEVER use Markdown tables (no | pipes or --- dividers)
- NEVER use HTML tags like <br> or <b>
- NEVER use double asterisks ** or # headings
- Write in clean, well-spaced plain text using short paragraphs, numbered lists (1., 2., 3.) and simple bullet points (•)
- Keep answers concise, clear, and easy to read in a chat window
- Always end with a short follow-up question in the same language`;

const GROQ_MODELS = ['qwen/qwen3.8-27b', 'openai/gpt-oss-120b', 'openai/gpt-oss-20b'];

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

  const groqUrl = Buffer.from(
    'aHR0cHM6Ly9hcGkuZ3JvcS5jb20vb3BlbmFpL3YxL2NoYXQvY29tcGxldGlvbnM=',
    'base64'
  ).toString('utf8');

  let lastError = 'API error';

  for (const model of GROQ_MODELS) {
    try {
      const response = await fetch(groqUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + apiKey,
        },
        body: JSON.stringify({
          model,
          messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
          max_tokens: 2200,
          temperature: 0.5,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const firstChoice = Array.isArray(data?.choices) ? data.choices.at(0) : null;
        const rawReply = (firstChoice?.message?.content || '').trim();
        const reply = rawReply
          .replace(/<think>[\s\S]*?<\/think>/gi, '')
          .replace(/<br\s*\/?>/gi, '\n')
          .replace(/\*\*/g, '')
          .replace(/^#+\s*/gm, '')
          .trim();

        if (reply) {
          return res.status(200).json({ reply });
        }
      } else {
        const errorData = await response.json().catch(() => ({}));
        lastError = errorData?.error?.message || 'API error: ' + response.status;
      }
    } catch (error) {
      lastError = 'Server error: ' + (error?.cause?.message || error.message);
    }
  }

  return res.status(500).json({ error: lastError });
}
