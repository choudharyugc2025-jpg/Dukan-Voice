const express = require('express');
const router = express.Router();
const parser = require('../services/parser');

router.post('/parse', async (req, res) => {
  try {
    const { text, lang } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Text input is required' });
    }

    const result = await parser.parseInput(text.trim(), lang || 'hi-IN');
    res.json(result);
  } catch (err) {
    console.error('[API Voice Parse Error]:', err);
    res.status(500).json({ error: err.message || 'Internal parsing error' });
  }
});

module.exports = router;
