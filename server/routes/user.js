const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Auth Middleware
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization').replace('Bearer ', '');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) throw new Error();
    req.user = user;
    next();
  } catch (e) {
    res.status(401).json({ message: 'Please authenticate' });
  }
};

// Get profile
router.get('/profile', auth, async (req, res, next) => {
  res.json(req.user);
});

// Update progress after quiz
router.post('/progress', auth, async (req, res, next) => {
  try {
    const { score, level, correct, total, category } = req.body;
    
    const user = req.user;
    user.score += score;
    user.experience += score / 10;
    user.questionsAnswered += total;
    user.correctAnswers += correct;
    user.accuracy = (user.correctAnswers / user.questionsAnswered) * 100;

    // Level up logic
    if (level >= user.level && score > 700) { // Assuming 70% to level up
      user.level = level + 1;
    }

    user.completedQuizzes.push({ category, score, date: new Date() });

    // Badge logic
    if (user.completedQuizzes.length === 1 && !user.badges.includes('First Quiz Complete')) {
      user.badges.push('First Quiz Complete');
    }
    if (user.accuracy >= 95 && user.questionsAnswered >= 50 && !user.badges.includes('Security Master')) {
      user.badges.push('Security Master');
    }
    if (score === 1000 && !user.badges.includes('Perfect Score')) {
      user.badges.push('Perfect Score');
    }

    await user.save();
    res.json(user);
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(400).json({ 
      success: false,
      message: error.message 
    });
  }
});

// Leaderboard
router.get('/leaderboard', async (req, res, next) => {
  try {
    const topUsers = await User.find()
      .sort({ score: -1 })
      .limit(10)
      .select('username score level accuracy');
    res.json(topUsers);
  } catch (error) {
    console.error('Leaderboard fetch error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
});

module.exports = router;
