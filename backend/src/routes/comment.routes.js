const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { authenticateToken } = require('../middleware/auth');

// All comment routes require authentication
router.use(authenticateToken);

/**
 * @route   POST /api/comments/project/:projectId
 * @desc    Add comment to a project
 * @access  Private
 */
router.post('/project/:projectId', commentController.addComment);

/**
 * @route   GET /api/comments/project/:projectId
 * @desc    Get all comments for a project
 * @access  Private
 */
router.get('/project/:projectId', commentController.getProjectComments);

/**
 * @route   GET /api/comments/my-comments
 * @desc    Get user's own comments
 * @access  Private
 */
router.get('/my-comments', commentController.getUserComments);

/**
 * @route   PATCH /api/comments/:id
 * @desc    Update a comment
 * @access  Private (own comment) or Admin
 */
router.patch('/:id', commentController.updateComment);

/**
 * @route   DELETE /api/comments/:id
 * @desc    Delete a comment
 * @access  Private (own comment, or project owner, or admin)
 */
router.delete('/:id', commentController.deleteComment);

module.exports = router;
