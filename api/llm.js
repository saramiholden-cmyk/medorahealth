// Vercel serverless function: /api/llm
// This runs ON THE SERVER, not in the browser, so your ANTHROPIC_API_KEY
// stays secret. The browser calls this endpoint; this endpoint calls Anthropic.
//
// Set ANTHROPIC_API_KEY in your Vercel project's environment variables.

// Use Anthropic's Claude API. Free $5 of credits when you sign up at
// https://console.anthropic.com — that's enough for thousands of queries.

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-haiku-4-5-20251001'; // Fast + cheap; swap to opus/sonnet for higher quality

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'Server is missing ANTHROPIC_API_KEY' });
    return;
  }

  try {
    const { prompt, response_json_schema, image_base64, image_media_type } = req.body || {};

    if (!prompt) {
      res.status(400).json({ error: 'Missing prompt' });
      return;
    }

    // Build the user message content. If an image was provided, include it.
    const content = [];
    if (image_base64 && image_media_type) {
      content.push({
        type: 'image',
        source: {
          type: 'base64',
          media_type: image_media_type,
          data: image_base64,
        },
      });
    }
    content.push({
      type: 'text',
      text: response_json_schema
        ? `${prompt}\n\nRespond ONLY with valid JSON matching this schema, no prose, no markdown fences:\n${JSON.stringify(response_json_schema)}`
        : prompt,
    });

    const anthropicResponse = await fetch(ANTHROPIC_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 2048,
        messages: [{ role: 'user', content }],
      }),
    });

    if (!anthropicResponse.ok) {
      const errText = await anthropicResponse.text();
      res.status(anthropicResponse.status).json({ error: errText });
      return;
    }

    const data = await anthropicResponse.json();
    const text = data.content?.[0]?.text || '';

    // Strip any accidental markdown fences and parse JSON
    if (response_json_schema) {
      const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
      try {
        const parsed = JSON.parse(cleaned);
        res.status(200).json(parsed);
        return;
      } catch (e) {
        // Couldn't parse — return raw text so the client sees something useful
        res.status(500).json({
          error: 'Model did not return valid JSON',
          raw: text,
        });
        return;
      }
    }

    res.status(200).json({ text });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Unknown server error' });
  }
}
