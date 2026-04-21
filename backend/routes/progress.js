const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress');
const authMiddleware = require('../middleware/authMiddleware');

// GET /api/progress
router.get('/', authMiddleware, async (req, res) => {
  try {
    const progress = await Progress.findOne({ userId: req.user.id });
    if (!progress) {
      return res.json({ checkedTopics: [], checkedPracticals: [] });
    }
    res.json(progress);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/progress
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { checkedTopics, checkedPracticals } = req.body;
    
    const progress = await Progress.findOneAndUpdate(
      { userId: req.user.id },
      { 
        $set: { 
          checkedTopics: checkedTopics || [], 
          checkedPracticals: checkedPracticals || [],
          updatedAt: Date.now()
        } 
      },
      { new: true, upsert: true }
    );
    
    res.json(progress);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
