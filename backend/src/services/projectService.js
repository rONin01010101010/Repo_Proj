const { Project, User, Faculty, Category, Technology, ProjectTechnology, Comment, sequelize } = require('../models');
const { Op } = require('sequelize');

class ProjectService {
  // Create new project
  async createProject(userId, projectData, filePath) {
    const transaction = await sequelize.transaction();

    try {
      // Get user's faculty
      const user = await User.findByPk(userId);

      // Create project
      const project = await Project.create({
        user_id: userId,
        faculty_id: user.faculty_id,
        category_id: projectData.categoryId,
        title: projectData.title,
        description: projectData.description,
        github_link: projectData.githubLink,
        live_demo_link: projectData.liveDemoLink,
        document_path: filePath,
        year: projectData.year,
        status: 'pending'
      }, { transaction });

      // Add technologies
      if (projectData.technologies && projectData.technologies.length > 0) {
        const techAssociations = projectData.technologies.map(techId => ({
          project_id: project.id,
          technology_id: techId
        }));
        await ProjectTechnology.bulkCreate(techAssociations, { transaction });
      }

      await transaction.commit();

      // Return project with associations
      return await this.getProjectById(project.id);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  // Get all projects with filters
  async getAllProjects(filters = {}) {
    const {
      status,
      categoryId,
      facultyId,
      year,
      search,
      page = 1,
      limit = 12
    } = filters;

    const where = {};

    if (status) where.status = status;
    if (categoryId) where.category_id = categoryId;
    if (facultyId) where.faculty_id = facultyId;
    if (year) where.year = year;
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }

    const offset = (page - 1) * limit;

    const { count, rows } = await Project.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'first_name', 'last_name', 'email']
        },
        {
          model: Faculty,
          as: 'faculty',
          attributes: ['id', 'name', 'abbreviation']
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'icon']
        },
        {
          model: Technology,
          as: 'technologies',
          attributes: ['id', 'name', 'category'],
          through: { attributes: [] }
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['created_at', 'DESC']]
    });

    return {
      projects: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit),
        limit: parseInt(limit)
      }
    };
  }

  // Get project by ID
  async getProjectById(projectId, incrementView = false) {
    const project = await Project.findByPk(projectId, {
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'first_name', 'last_name', 'email', 'student_id']
        },
        {
          model: User,
          as: 'approver',
          attributes: ['id', 'first_name', 'last_name']
        },
        {
          model: Faculty,
          as: 'faculty',
          attributes: ['id', 'name', 'abbreviation']
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'icon']
        },
        {
          model: Technology,
          as: 'technologies',
          attributes: ['id', 'name', 'category'],
          through: { attributes: [] }
        },
        {
          model: Comment,
          as: 'comments',
          include: [
            {
              model: User,
              as: 'user',
              attributes: ['id', 'first_name', 'last_name']
            }
          ],
          order: [['created_at', 'DESC']]
        }
      ]
    });

    if (!project) {
      throw new Error('Project not found');
    }

    // Increment view count
    if (incrementView) {
      await project.increment('view_count');
    }

    return project;
  }

  // Update project
  async updateProject(projectId, userId, updateData, filePath) {
    const transaction = await sequelize.transaction();

    try {
      const project = await Project.findByPk(projectId);

      if (!project) {
        throw new Error('Project not found');
      }

      // Check ownership
      if (project.user_id !== userId) {
        throw new Error('Unauthorized to update this project');
      }

      // Update basic fields
      const updates = {};
      if (updateData.title) updates.title = updateData.title;
      if (updateData.description) updates.description = updateData.description;
      if (updateData.categoryId) updates.category_id = updateData.categoryId;
      if (updateData.githubLink !== undefined) updates.github_link = updateData.githubLink;
      if (updateData.liveDemoLink !== undefined) updates.live_demo_link = updateData.liveDemoLink;
      if (filePath) updates.document_path = filePath;

      await project.update(updates, { transaction });

      // Update technologies if provided
      if (updateData.technologies) {
        await ProjectTechnology.destroy({
          where: { project_id: projectId },
          transaction
        });

        if (updateData.technologies.length > 0) {
          const techAssociations = updateData.technologies.map(techId => ({
            project_id: projectId,
            technology_id: techId
          }));
          await ProjectTechnology.bulkCreate(techAssociations, { transaction });
        }
      }

      await transaction.commit();

      return await this.getProjectById(projectId);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  // Delete project
  async deleteProject(projectId, userId, userRole) {
    const project = await Project.findByPk(projectId);

    if (!project) {
      throw new Error('Project not found');
    }

    // Only owner or admin can delete
    if (project.user_id !== userId && userRole !== 'admin') {
      throw new Error('Unauthorized to delete this project');
    }

    await project.destroy();
    return { message: 'Project deleted successfully' };
  }

  // Update project status (approve/reject)
  async updateProjectStatus(projectId, approverId, statusData) {
    const project = await Project.findByPk(projectId);

    if (!project) {
      throw new Error('Project not found');
    }

    const updates = {
      status: statusData.status,
      approved_by: approverId
    };

    if (statusData.status === 'approved') {
      updates.approved_at = new Date();
      updates.rejection_reason = null;
    } else if (statusData.status === 'rejected') {
      updates.rejection_reason = statusData.rejectionReason;
      updates.approved_at = null;
    }

    await project.update(updates);

    return await this.getProjectById(projectId);
  }

  // Get projects by user
  async getUserProjects(userId) {
    return await Project.findAll({
      where: { user_id: userId },
      include: [
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'icon']
        },
        {
          model: Technology,
          as: 'technologies',
          attributes: ['id', 'name'],
          through: { attributes: [] }
        }
      ],
      order: [['created_at', 'DESC']]
    });
  }

  // Get pending projects for supervisors
  async getPendingProjects(facultyId = null) {
    const where = { status: 'pending' };
    if (facultyId) where.faculty_id = facultyId;

    return await Project.findAll({
      where,
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'first_name', 'last_name', 'email', 'student_id']
        },
        {
          model: Faculty,
          as: 'faculty',
          attributes: ['id', 'name', 'abbreviation']
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name']
        },
        {
          model: Technology,
          as: 'technologies',
          attributes: ['id', 'name'],
          through: { attributes: [] }
        }
      ],
      order: [['created_at', 'ASC']]
    });
  }
}

module.exports = new ProjectService();
