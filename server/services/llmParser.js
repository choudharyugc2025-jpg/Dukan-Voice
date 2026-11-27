const config = require('../config');

async function parse(text, lang = 'hi-IN') {
  if (!config.geminiApiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  // Gemini API call implementation goes here
  // Returns structured transaction object: { type, amount, customer, item, notes }
  return {
    raw: text,
    type: 'sale',
    amount: 0,
    customer: null,
    item: null,
    notes: ''
  };
}

module.exports = {
  parse
};
