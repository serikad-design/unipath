ПОЗДРАВЛЯЮ! Это значит, что ваш ключ, сервер на Vercel и весь код подключились на 100% правильно!
Текст This model is currently experiencing high demand приходит уже напрямую от самой нейросети Google — ваш сервер успешно авторизовался и отправил запрос, просто именно сейчас бесплатная модель gemini-flash-latest временно перегружена.
Чтобы чат работал безотказно даже во время вашей защиты перед супервайзерами, добавьте в unipath/api/chat.js автоматическое переключение на запасную модель (gemini-2.5-flash-lite), если основная перегружена:
javascript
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

const MODELS = ['gemini-flash-latest', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = (process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(500).json({
      error: 'API key is not configured. Add it to Vercel Environment Variables.',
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

  const contents = messages
    .slice(-12)
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant'))
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content ?? '').slice(0, 4000) }],
    }));

  let lastError = 'Google API error';

  for (const model of MODELS) {
    try {
      const response = await fetch(
        'https://googleapis.com' + model + ':generateContent',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-goog-api-key': apiKey,
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: {
              maxOutputTokens: 900,
              temperature: 0.7,
            },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const firstCandidate = Array.isArray(data?.candidates) ? data.candidates.at(0) : null;
        const firstPart = Array.isArray(firstCandidate?.content?.parts) ? firstCandidate.content.parts.at(0) : null;
        const reply = (firstPart?.text || '').trim();

        if (reply) {
          return res.status(200).json({ reply });
        }
      } else {
        const errorData = await response.json().catch(() => ({}));
        lastError = errorData?.error?.message || 'Google API error: ' + response.status;
        if (response.status === 503 || response.status === 429) {
          continue;
        }
        return res.status(response.status).json({ error: lastError });
      }
    } catch (error) {
      lastError = 'Fetch failed: ' + (error?.cause?.message || error.message);
    }
  }

  return res.status(503).json({ error: lastError });
}
Используйте код с осторожностью.

Почему это круто (и для сайта, и для вашего отчета IB):

1. Если первая модель перегружена (503 High demand), сервер за доли секунды сам переключается на gemini-2.5-flash-lite или gemini-2.0-flash, и пользователь всё равно получает ответ без ошибки.
2. В Criterion B вашего отчета IB вы сможете описать это как инженерное решение проблемы отказоустойчивости (Fallback mechanism) при пиковых нагрузках на API!
Обновите unipath/api/chat.js этим кодом, подождите 30 секунд и напишите в чат — получите первый полноценный ответ консультанта!
Проверьте чат после этого обновления и сделайте скриншот первого ответа бота для вашего отчета — а дальше можем перейти к тексту отчета IB, если нужно.
