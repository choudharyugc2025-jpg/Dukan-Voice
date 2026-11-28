const config = require('../config');
const ruleParser = require('./ruleParser');
const llmParser = require('./llmParser');
const { getDb } = require('../db');

function getKnownCustomerNames() {
  const db = getDb();
  if (!db) return [];
  try {
    const rows = db.prepare('SELECT name FROM customers WHERE name IS NOT NULL AND name != ""').all();
    return rows.map(r => r.name);
  } catch (err) {
    return [];
  }
}

async function parseInput(text, lang = 'hi-IN') {
  const knownNames = getKnownCustomerNames();

  // 1. If GEMINI_API_KEY is configured, try LLM parser
  if (config.geminiApiKey) {
    try {
      const llmResult = await llmParser.parse(text, lang, knownNames);
      if (llmResult && llmResult.kind) {
        return { ...llmResult, raw: text, source: 'llm' };
      }
    } catch (err) {
      console.warn('[Parser] LLM parse failed or timed out, falling back to ruleParser:', err.message);
    }
  }

  // 2. Always fall back to rule-based parser
  const ruleResult = ruleParser.parse(text, knownNames);
  return { ...ruleResult, raw: text, source: 'rules' };
}

module.exports = {
  parseInput
};
