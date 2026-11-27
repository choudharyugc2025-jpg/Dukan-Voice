const express = require('express');
const router = express.Router();
const config = require('../config');

// GET /api/config -> { llmEnabled, languages }
router.get('/', (req, res) => {
  res.json({
    llmEnabled: Boolean(config.geminiApiKey),
    languages: config.supportedLanguages
  });
});

module.exports = router;
