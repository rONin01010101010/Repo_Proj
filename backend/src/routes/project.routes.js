const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { authenticateToken, authorizeRoles, optionalAuth } = require('../middleware/auth');
const upload = require('../config/multer');
const { validate, createProjectSchema, updateProjectSchema, updateStatusSchema } = require('../validators/projectValidator');

// Public routes
router.get('/', optionalAuth, projectController.getAllProjects);
router.get('/:id', optionalAuth, projectController.getProjectById);

// Protected routes - Student
router.post(
  '/',
  authenticateToken,
  authorizeRoles('student'),
  upload.single('document'),
  validate(createProjectSchema),
  projectController.createProject
);

router.patch(
  '/:id',
  authenticateToken,
  authorizeRoles('student'),
  upload.single('document'),
  validate(updateProjectSchema),
  projectController.updateProject
);

router.delete(
  '/:id',
  authenticateToken,
  authorizeRoles('student', 'admin'),
  projectController.deleteProject
);

router.get(
  '/user/my-projects',
  authenticateToken,
  authorizeRoles('student'),
  projectController.getUserProjects
);

// Protected routes - Supervisor/Admin
router.get(
  '/review/pending',
  authenticateToken,
  authorizeRoles('supervisor', 'admin'),
  projectController.getPendingProjects
);

router.patch(
  '/:id/status',
  authenticateToken,
  authorizeRoles('supervisor', 'admin'),
  validate(updateStatusSchema),
  projectController.updateProjectStatus
);

module.exports = router;
