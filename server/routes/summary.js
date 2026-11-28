const express = require('express');
const router = express.Router();
const summaryService = require('../services/summary');

// GET /api/summary
router.get('/', (req, res) => {
  try {
    const data = summaryService.getSummary();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
