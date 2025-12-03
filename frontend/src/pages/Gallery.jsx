import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectService } from '../services/projectService';
import { dataService } from '../services/dataService';
import Card from '../components/common/Card';
import Loading from '../components/common/Loading';
import { Search, Filter, Eye, Calendar, User } from 'lucide-react';

const Gallery = () => {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    faculty: '',
    year: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [filters]);

  const fetchInitialData = async () => {
    try {
      const [categoriesRes, facultiesRes] = await Promise.all([
        dataService.getCategories(),
        dataService.getFaculties()
      ]);
      setCategories(categoriesRes.data);
      setFaculties(facultiesRes.data);
    } catch (error) {
      console.error('Error fetching initial data:', error);
    }
  };

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const params = {
        status: 'approved', // Only show approved projects in gallery
        ...filters
      };
      const response = await projectService.getAllProjects(params);
      setProjects(response.data.projects);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearchChange = (e) => {
    setFilters({
      ...filters,
      search: e.target.value
    });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      faculty: '',
      year: ''
    });
  };

  return (
    <div className="gallery-page">
      <div className="container">
        {/* Header */}
        <div className="gallery-header">
          <h1 className="page-title">Project Gallery</h1>
          <p className="page-subtitle">
            Explore innovative projects from UCU students
          </p>
        </div>

        {/* Search and Filters */}
        <div className="gallery-controls">
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search projects..."
              value={filters.search}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>

          <button
            className="filter-toggle-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={20} />
            Filters
          </button>
        </div>

        {showFilters && (
          <Card className="filters-panel">
            <div className="filters-grid">
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                  className="form-control"
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Faculty</label>
                <select
                  name="faculty"
                  value={filters.faculty}
                  onChange={handleFilterChange}
                  className="form-control"
                >
                  <option value="">All Faculties</option>
                  {faculties.map((faculty) => (
                    <option key={faculty.id} value={faculty.id}>
                      {faculty.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Year</label>
                <select
                  name="year"
                  value={filters.year}
                  onChange={handleFilterChange}
                  className="form-control"
                >
                  <option value="">All Years</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                  <option value="2021">2021</option>
                </select>
              </div>

              <div className="form-group">
                <label>&nbsp;</label>
                <button onClick={clearFilters} className="btn btn-outline">
                  Clear Filters
                </button>
              </div>
            </div>
          </Card>
        )}

        {/* Results Count */}
        <div className="results-count">
          <p>Showing {projects.length} project{projects.length !== 1 ? 's' : ''}</p>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <Loading text="Loading projects..." />
        ) : projects.length === 0 ? (
          <div className="empty-state">
            <h3>No Projects Found</h3>
            <p>Try adjusting your filters or search terms</p>
          </div>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <Card key={project.id} className="project-card">
                <div className="project-card-header">
                  <h3 className="project-card-title">{project.title}</h3>
                  <span className="badge badge-primary">
                    {project.category?.name || 'Uncategorized'}
                  </span>
                </div>

                <p className="project-card-description">
                  {project.description?.substring(0, 150)}
                  {project.description?.length > 150 ? '...' : ''}
                </p>

                <div className="project-card-meta">
                  <div className="meta-item">
                    <User size={16} />
                    <span>{project.user?.firstName} {project.user?.lastName}</span>
                  </div>
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="meta-item">
                    <Eye size={16} />
                    <span>{project.views || 0} views</span>
                  </div>
                </div>

                {project.technologies && project.technologies.length > 0 && (
                  <div className="project-card-tags">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech.id} className="tag">
                        {tech.name}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="tag">+{project.technologies.length - 3}</span>
                    )}
                  </div>
                )}

                <Link to={`/projects/${project.id}`} className="project-card-link">
                  <button className="btn btn-outline btn-full-width">
                    View Details
                  </button>
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
