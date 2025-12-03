const projectService = require('../services/projectService');

class ProjectController {
  // Create new project
  async createProject(req, res, next) {
    try {
      const filePath = req.file ? req.file.path : null;
      const project = await projectService.createProject(
        req.user.id,
        req.body,
        filePath
      );

      res.status(201).json({
        success: true,
        message: 'Project created successfully',
        data: { project }
      });
    } catch (error) {
      next(error);
    }
  }

  // Get all projects with filters
  async getAllProjects(req, res, next) {
    try {
      const filters = {
        status: req.query.status,
        categoryId: req.query.categoryId,
        facultyId: req.query.facultyId,
        year: req.query.year,
        search: req.query.search,
        page: req.query.page,
        limit: req.query.limit
      };

      const result = await projectService.getAllProjects(filters);

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  // Get project by ID
  async getProjectById(req, res, next) {
    try {
      const project = await projectService.getProjectById(
        req.params.id,
        true // increment view count
      );

      res.status(200).json({
        success: true,
        data: { project }
      });
    } catch (error) {
      if (error.message === 'Project not found') {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }
      next(error);
    }
  }

  // Update project
  async updateProject(req, res, next) {
    try {
      const filePath = req.file ? req.file.path : null;
      const project = await projectService.updateProject(
        req.params.id,
        req.user.id,
        req.body,
        filePath
      );

      res.status(200).json({
        success: true,
        message: 'Project updated successfully',
        data: { project }
      });
    } catch (error) {
      if (error.message === 'Project not found') {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }
      if (error.message === 'Unauthorized to update this project') {
        return res.status(403).json({
          success: false,
          message: error.message
        });
      }
      next(error);
    }
  }

  // Delete project
  async deleteProject(req, res, next) {
    try {
      await projectService.deleteProject(
        req.params.id,
        req.user.id,
        req.user.role
      );

      res.status(200).json({
        success: true,
        message: 'Project deleted successfully'
      });
    } catch (error) {
      if (error.message === 'Project not found') {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }
      if (error.message === 'Unauthorized to delete this project') {
        return res.status(403).json({
          success: false,
          message: error.message
        });
      }
      next(error);
    }
  }

  // Update project status (approve/reject)
  async updateProjectStatus(req, res, next) {
    try {
      const project = await projectService.updateProjectStatus(
        req.params.id,
        req.user.id,
        req.body
      );

      res.status(200).json({
        success: true,
        message: `Project ${req.body.status} successfully`,
        data: { project }
      });
    } catch (error) {
      if (error.message === 'Project not found') {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }
      next(error);
    }
  }

  // Get user's projects
  async getUserProjects(req, res, next) {
    try {
      const projects = await projectService.getUserProjects(req.user.id);

      res.status(200).json({
        success: true,
        data: { projects }
      });
    } catch (error) {
      next(error);
    }
  }

  // Get pending projects for review
  async getPendingProjects(req, res, next) {
    try {
      const facultyId = req.user.role === 'supervisor' ? req.user.facultyId : null;
      const projects = await projectService.getPendingProjects(facultyId);

      res.status(200).json({
        success: true,
        data: { projects }
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ProjectController();
