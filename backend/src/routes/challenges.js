// FILE: backend/src/routes/challenges.js

const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const Challenge = require('../models/Challenge');
const Submission = require('../models/Submission');
const { awardPoints } = require('../utils/points');

// Get all challenges
router.get('/', async (req, res) => {
  try {
    const { status = 'active' } = req.query;
    const query = status !== 'all' ? { status } : {};
    
    const challenges = await Challenge.find(query)
      .sort({ startDate: -1 })
      .limit(20);
    
    res.json(challenges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get challenge by ID
router.get('/:id', async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }
    res.json(challenge);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Join challenge and submit entry
router.post('/:id/join', auth, upload.single('media'), async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    if (challenge.status !== 'active') {
      return res.status(400).json({ message: 'Challenge is not active' });
    }

    // Create submission
    const submission = new Submission({
      challenge: challenge._id,
      user: req.userId,
      mediaUrl: req.file.path,
      mediaType: req.file.mimetype.startsWith('video') ? 'video' : 'image',
      caption: req.body.caption
    });

    await submission.save();

    // Add user to participants
    if (!challenge.participants.includes(req.userId)) {
      challenge.participants.push(req.userId);
      await challenge.save();
    }

    // Award points
    await awardPoints(req.userId, 'challenge_submission', 20);

    res.status(201).json(submission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get challenge submissions
router.get('/:id/submissions', async (req, res) => {
  try {
    const submissions = await Submission.find({ challenge: req.params.id })
      .populate('user', 'username displayName profilePicUrl')
      .sort({ votesCount: -1, createdAt: -1 })
      .limit(50);
    
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Vote for submission
router.post('/:id/vote', auth, async (req, res) => {
  try {
    const { submissionId } = req.body;
    const submission = await Submission.findById(submissionId);

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    const voteIndex = submission.votes.indexOf(req.userId);
    
    if (voteIndex > -1) {
      submission.votes.splice(voteIndex, 1);
      submission.votesCount -= 1;
    } else {
      submission.votes.push(req.userId);
      submission.votesCount += 1;
    }

    await submission.save();
    res.json({ votesCount: submission.votesCount, voted: voteIndex === -1 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;