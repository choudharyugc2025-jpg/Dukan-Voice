// Gemini LLM Parser with strict JSON output & 5-second timeout
const config = require('../config');

async function parse(text, lang = 'hi-IN', knownNames = []) {
  if (!config.geminiApiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const prompt = `
You are a voice parser for an Indian shopkeeper's ledger (kirana bahi-khata).
Analyze this spoken input: "${text}"
Language context: ${lang}
Existing customer names: ${JSON.stringify(knownNames)}

Output ONLY valid JSON matching this schema:
{
  "kind": "txn" | "q" | "unclear",
  "type": "sale" | "credit" | "payment" | "expense" | "stock" | null,
  "amount": number (positive numeric value, e.g. 500, or 0 if missing),
  "name": string or null (customer name if udhaar/payment),
  "item": string or null (item name e.g. "Chai", "Aata", or empty),
  "candidates": string[] (if customer name is ambiguous among known customers)
}

Rules:
- "credit" is when shopkeeper gives udhaar to a customer (e.g. "Ramesh ko 500 udhaar diya").
- "payment" is when customer repays/deposits money (e.g. "Ramesh ne 200 jama kiye / wapas diye").
- "sale" is cash sales (e.g. "500 ki biki hui").
- "expense" is shop costs (e.g. "Chai ka 30 rupaye kharcha").
- "stock" is wholesale goods purchased for the shop (e.g. "2000 ka maal kharida").
- "q" is questions like "Ramesh ka kitna baaki hai?", "Aaj kitni sale hui?".
- Convert number words like "paanch sau" to 500, "do hazaar" to 2000.
Do not include markdown codeblocks or explanations, return ONLY the raw JSON.
  `.trim();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${config.geminiApiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: 'application/json'
        }
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Gemini API error: HTTP ${response.status}`);
    }

    const data = await response.json();
    const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) {
      throw new Error('No content returned from Gemini API');
    }

    const parsed = JSON.parse(candidateText.trim());
    return {
      kind: parsed.kind || 'txn',
      type: parsed.type || null,
      amount: Number(parsed.amount) || 0,
      name: parsed.name || null,
      item: parsed.item || null,
      candidates: Array.isArray(parsed.candidates) ? parsed.candidates : [],
      source: 'llm'
    };
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

module.exports = {
  parse
};
