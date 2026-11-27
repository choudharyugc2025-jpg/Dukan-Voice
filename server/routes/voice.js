const express = require('express');
const router = express.Router();
const parser = require('../services/parser');

// POST /api/voice/parse
router.post('/parse', async (req, res) => {
  try {
    const { text, lang } = req.body;
    if (!text) {
      return res.status(400).json({ error: 'Voice input text is required' });
    }
    const parsed = await parser.parseInput(text, lang);
    res.json({ success: true, data: parsed });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
