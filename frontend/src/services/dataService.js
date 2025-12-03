import api from './api';

const dataService = {
  // Get all faculties
  getFaculties: async () => {
    return await api.get('/faculties');
  },

  // Get all categories
  getCategories: async () => {
    return await api.get('/categories');
  },

  // Get all technologies
  getTechnologies: async () => {
    return await api.get('/technologies');
  }
};

export default dataService;
