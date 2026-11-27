const config = require('../config');
const ruleParser = require('./ruleParser');
const llmParser = require('./llmParser');

async function parseInput(text, lang = 'hi-IN') {
  if (config.geminiApiKey) {
    try {
      const llmResult = await llmParser.parse(text, lang);
      if (llmResult && llmResult.type && llmResult.amount) {
        return { ...llmResult, source: 'llm' };
      }
    } catch (err) {
      console.warn('[Parser] LLM parse failed, falling back to ruleParser:', err.message);
    }
  }

  // Always fall back to rule-based parser
  const ruleResult = ruleParser.parse(text, lang);
  return { ...ruleResult, source: 'rule' };
}

module.exports = {
  parseInput
};
