const express = require('express');
const router = express.Router();
const config = require('../config');

router.get('/', (req, res) => {
  res.json({
    llmEnabled: Boolean(config.geminiApiKey),
    languages: config.supportedLanguages || ['hi-IN', 'en-IN']
  });
});

module.exports = router;
