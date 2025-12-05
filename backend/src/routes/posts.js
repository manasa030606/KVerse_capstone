// FILE: backend/src/routes/posts.js

const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const auth = require('../middleware/auth');

router.get('/', postController.getPosts);
router.post('/', auth, postController.createPost);
router.get('/:id', postController.getPost);
router.put('/:id', auth, postController.updatePost);
router.delete('/:id', auth, postController.deletePost);
router.post('/:id/like', auth, postController.likePost);
router.get('/:id/comments', postController.getComments);
router.post('/:id/comments', auth, postController.addComment);

module.exports = router;