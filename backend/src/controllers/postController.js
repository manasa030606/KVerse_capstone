// FILE: backend/src/controllers/postController.js

const Post = require('../models/Post');
const Comment = require('../models/Comment');
const { awardPoints } = require('../utils/points');

exports.getPosts = async (req, res) => {
  try {
    const { page = 1, limit = 20, tags } = req.query;
    const query = tags ? { tags: { $in: tags.split(',') } } : {};

    const posts = await Post.find(query)
      .populate('author', 'username displayName profilePicUrl')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Post.countDocuments(query);

    res.json({
      posts,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { title, body, mediaUrls, tags } = req.body;

    const post = new Post({
      author: req.userId,
      title,
      body,
      mediaUrls,
      tags
    });

    await post.save();

    // Award points
    const basePoints = 10;
    const mediaBonus = mediaUrls && mediaUrls.length > 0 ? 5 : 0;
    await awardPoints(req.userId, 'create_post', basePoints + mediaBonus);

    await post.populate('author', 'username displayName profilePicUrl');
    
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username displayName profilePicUrl');

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { title, body, tags } = req.body;
    post.title = title || post.title;
    post.body = body || post.body;
    post.tags = tags || post.tags;

    await post.save();
    await post.populate('author', 'username displayName profilePicUrl');

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await post.deleteOne();
    await Comment.deleteMany({ post: req.params.id });

    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const likeIndex = post.likes.indexOf(req.userId);

    if (likeIndex > -1) {
      post.likes.splice(likeIndex, 1);
      post.likesCount -= 1;
    } else {
      post.likes.push(req.userId);
      post.likesCount += 1;
      await awardPoints(req.userId, 'like', 2);
    }

    await post.save();
    res.json({ likesCount: post.likesCount, isLiked: likeIndex === -1 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.id })
      .populate('author', 'username displayName profilePicUrl')
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;

    const comment = new Comment({
      post: req.params.id,
      author: req.userId,
      text
    });

    await comment.save();
    await Post.findByIdAndUpdate(req.params.id, { $inc: { commentsCount: 1 } });
    await awardPoints(req.userId, 'comment', 2);

    await comment.populate('author', 'username displayName profilePicUrl');
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};