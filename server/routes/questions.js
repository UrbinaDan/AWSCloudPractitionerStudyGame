const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Question = require('../models/Question');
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

// Admin Middleware
const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: 'Admin access denied' });
  }
};

// Get questions by level
router.get('/level/:level', auth, async (req, res, next) => {
  try {
    const questions = await Question.find({ level: req.params.level });
    res.json(questions);
  } catch (error) {
    console.error('Fetch questions error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
});

// Admin: Add question
router.post('/', [auth, admin], async (req, res, next) => {
  try {
    const question = new Question(req.body);
    await question.save();
    res.status(201).json({
      success: true,
      data: question
    });
  } catch (error) {
    console.error('Add question error:', error);
    res.status(400).json({ 
      success: false,
      message: error.message 
    });
  }
});

// Admin: Update question
router.put('/:id', [auth, admin], async (req, res, next) => {
  try {
    const question = await Question.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({
      success: true,
      data: question
    });
  } catch (error) {
    console.error('Update question error:', error);
    res.status(400).json({ 
      success: false,
      message: error.message 
    });
  }
});

// Admin: Delete question
router.delete('/:id', [auth, admin], async (req, res, next) => {
  try {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ 
      success: true,
      message: 'Question deleted' 
    });
  } catch (error) {
    console.error('Delete question error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
});

module.exports = router;
