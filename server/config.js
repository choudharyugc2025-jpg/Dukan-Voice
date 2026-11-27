require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  host: process.env.HOST || '0.0.0.0',
  nodeEnv: process.env.NODE_ENV || 'development',
  dbPath: process.env.DB_PATH || './data/dukaanvoice.db',
  geminiApiKey: process.env.GEMINI_API_KEY || null,
  supportedLanguages: ['hi-IN', 'en-IN', 'en-US']
};
