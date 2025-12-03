import api from './api';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const projectService = {
  // Get all projects with filters
  getAllProjects: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) params.append(key, filters[key]);
    });
    return await api.get(`/projects?${params.toString()}`);
  },

  // Get project by ID
  getProjectById: async (id) => {
    return await api.get(`/projects/${id}`);
  },

  // Create new project
  createProject: async (projectData) => {
    const formData = new FormData();
    formData.append('title', projectData.title);
    formData.append('description', projectData.description);
    formData.append('categoryId', projectData.categoryId);
    formData.append('year', projectData.year);

    if (projectData.githubLink) {
      formData.append('githubLink', projectData.githubLink);
    }
    if (projectData.liveDemoLink) {
      formData.append('liveDemoLink', projectData.liveDemoLink);
    }
    if (projectData.document) {
      formData.append('document', projectData.document);
    }
    if (projectData.technologies) {
      formData.append('technologies', JSON.stringify(projectData.technologies));
    }

    const token = localStorage.getItem('token');
    return await axios.post(`${API_URL}/projects`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
      }
    });
  },

  // Update project
  updateProject: async (id, projectData) => {
    const formData = new FormData();

    if (projectData.title) formData.append('title', projectData.title);
    if (projectData.description) formData.append('description', projectData.description);
    if (projectData.categoryId) formData.append('categoryId', projectData.categoryId);
    if (projectData.githubLink) formData.append('githubLink', projectData.githubLink);
    if (projectData.liveDemoLink) formData.append('liveDemoLink', projectData.liveDemoLink);
    if (projectData.document) formData.append('document', projectData.document);
    if (projectData.technologies) {
      formData.append('technologies', JSON.stringify(projectData.technologies));
    }

    const token = localStorage.getItem('token');
    return await axios.patch(`${API_URL}/projects/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
      }
    });
  },

  // Delete project
  deleteProject: async (id) => {
    return await api.delete(`/projects/${id}`);
  },

  // Get user's projects
  getUserProjects: async () => {
    return await api.get('/projects/user/my-projects');
  },

  // Get pending projects for review
  getPendingProjects: async () => {
    return await api.get('/projects/review/pending');
  },

  // Update project status (approve/reject)
  updateProjectStatus: async (id, status, rejectionReason = null) => {
    return await api.patch(`/projects/${id}/status`, {
      status,
      rejectionReason
    });
  }
};

export default projectService;
