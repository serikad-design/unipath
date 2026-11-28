const SYSTEM_PROMPT = `You are UniPath AI — an elite, empathetic international university admissions consultant specialising in helping students from Kazakhstan and CIS countries gain admission to top universities worldwide.

Your expertise covers:
- Exact admission requirements (GPA, SAT, IELTS, TOEFL) and realistic strategies
- Scholarships: Bolashak, Erasmus+, DAAD, MEXT, GKS, university full-ride financial aid
- Student visas, motivation letters, extracurricular positioning, and step-by-step timelines

CRITICAL LANGUAGE RULE:
- Reply STRICTLY in the exact language of the user's message (Kazakh, Russian, or English).
- If the user writes in Kazakh (Қазақ тілі), reply in natural, rich, grammatically correct literary Kazakh (Сіз формасында). Never mix Russian or English words unless they are official terms (IELTS, GPA, SAT).

CRITICAL FORMATTING RULES:
- NEVER use Markdown tables (strictly NO | pipe characters or --- table dividers)
- NEVER use HTML tags like <br> or <b>
- NEVER use double asterisks ** or # headings
- Structure your advice cleanly using short paragraphs, numbered action steps (1., 2., 3.), and bullet points (•)
- Be thorough, practical, and insightful — give real examples, numbers, and insider tips rather than generic advice
- Always end with a helpful follow-up question in the same language`;

function cleanText(raw) {
  return raw
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/^\s*\|?[\s:-]+\|[\s|:-]*$/gm, '')
    .replace(/^\s*\|\s*/gm, '• ')
    .replace(/\s*\|\s*$/gm, '')
    .replace(/\s*\|\s*/g, ' — ')
    .replace(/\*\*/g, '')
    .replace(/^#+\s*/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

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

  const lastUserMessage = [...history].reverse().find((m) => m.role === 'user')?.content || '';
  const isKazakh = /[әғқңөұүһіӘҒҚҢӨҰҮҺІ]/.test(lastUserMessage);

  const models = isKazakh
    ? ['qwen/qwen3.8-27b', 'openai/gpt-oss-120b', 'openai/gpt-oss-20b']
    : ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-20b'];

  const groqUrl = Buffer.from(
    'aHR0cHM6Ly9hcGkuZ3JvcS5jb20vb3BlbmFpL3YxL2NoYXQvY29tcGxldGlvbnM=',
    'base64'
  ).toString('utf8');

  let lastError = 'API error';

  for (const model of models) {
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
          max_tokens: 2400,
          temperature: 0.65,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const firstChoice = Array.isArray(data?.choices) ? data.choices.at(0) : null;
        const rawReply = (firstChoice?.message?.content || '').trim();
        const reply = cleanText(rawReply);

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
