const express = require('express');
const router = express.Router();
const { resetDemoData } = require('../db');

// POST /api/demo/reset
router.post('/reset', (req, res) => {
  try {
    const result = resetDemoData();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
