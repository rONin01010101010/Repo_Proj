import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectService } from '../services/projectService';
import { dataService } from '../services/dataService';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Upload, Send } from 'lucide-react';

const ProjectSubmission = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    problem: '',
    solution: '',
    impact: '',
    categoryId: '',
    facultyId: '',
    technologies: [],
    githubUrl: '',
    demoUrl: '',
    teamMembers: '',
    yearOfSubmission: new Date().getFullYear().toString()
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchFormData();
  }, []);

  const fetchFormData = async () => {
    try {
      const [categoriesRes, facultiesRes, technologiesRes] = await Promise.all([
        dataService.getCategories(),
        dataService.getFaculties(),
        dataService.getTechnologies()
      ]);
      setCategories(categoriesRes.data);
      setFaculties(facultiesRes.data);
      setTechnologies(technologiesRes.data);
    } catch (error) {
      console.error('Error fetching form data:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleTechnologyChange = (e) => {
    const options = e.target.options;
    const selected = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selected.push(parseInt(options[i].value));
      }
    }
    setFormData({
      ...formData,
      technologies: selected
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (file.type !== 'application/pdf') {
        setErrors({
          ...errors,
          document: 'Only PDF files are allowed'
        });
        return;
      }
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setErrors({
          ...errors,
          document: 'File size must be less than 10MB'
        });
        return;
      }
      setSelectedFile(file);
      setErrors({
        ...errors,
        document: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!formData.categoryId) {
      newErrors.categoryId = 'Category is required';
    }
    if (!formData.facultyId) {
      newErrors.facultyId = 'Faculty is required';
    }
    if (formData.technologies.length === 0) {
      newErrors.technologies = 'Select at least one technology';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      // Create FormData for file upload
      const submitData = new FormData();
      submitData.append('title', formData.title);
      submitData.append('description', formData.description);
      submitData.append('problem', formData.problem);
      submitData.append('solution', formData.solution);
      submitData.append('impact', formData.impact);
      submitData.append('categoryId', formData.categoryId);
      submitData.append('facultyId', formData.facultyId);
      submitData.append('technologies', JSON.stringify(formData.technologies));
      submitData.append('githubUrl', formData.githubUrl);
      submitData.append('demoUrl', formData.demoUrl);
      submitData.append('teamMembers', formData.teamMembers);
      submitData.append('yearOfSubmission', formData.yearOfSubmission);

      if (selectedFile) {
        submitData.append('document', selectedFile);
      }

      const response = await projectService.createProject(submitData);

      // Redirect to dashboard on success
      navigate('/dashboard');
    } catch (error) {
      console.error('Error submitting project:', error);
      setErrors({
        submit: error.response?.data?.message || 'Failed to submit project. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="project-submission-page">
      <div className="container">
        <h1 className="page-title">Submit New Project</h1>
        <p className="page-subtitle">
          Share your innovation with the UCU community
        </p>

        <Card>
          <form onSubmit={handleSubmit} className="project-form">
            {/* Basic Information */}
            <div className="form-section">
              <h3 className="form-section-title">Basic Information</h3>

              <div className="form-group">
                <label>
                  Project Title <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={`form-control ${errors.title ? 'error' : ''}`}
                  placeholder="Enter project title"
                />
                {errors.title && <span className="error-message">{errors.title}</span>}
              </div>

              <div className="form-group">
                <label>
                  Description <span className="required">*</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className={`form-control ${errors.description ? 'error' : ''}`}
                  rows="4"
                  placeholder="Provide a brief description of your project"
                />
                {errors.description && <span className="error-message">{errors.description}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    Category <span className="required">*</span>
                  </label>
                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    className={`form-control ${errors.categoryId ? 'error' : ''}`}
                  >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {errors.categoryId && <span className="error-message">{errors.categoryId}</span>}
                </div>

                <div className="form-group">
                  <label>
                    Faculty <span className="required">*</span>
                  </label>
                  <select
                    name="facultyId"
                    value={formData.facultyId}
                    onChange={handleChange}
                    className={`form-control ${errors.facultyId ? 'error' : ''}`}
                  >
                    <option value="">Select Faculty</option>
                    {faculties.map((faculty) => (
                      <option key={faculty.id} value={faculty.id}>
                        {faculty.name}
                      </option>
                    ))}
                  </select>
                  {errors.facultyId && <span className="error-message">{errors.facultyId}</span>}
                </div>
              </div>

              <div className="form-group">
                <label>
                  Technologies Used <span className="required">*</span>
                </label>
                <select
                  multiple
                  name="technologies"
                  value={formData.technologies}
                  onChange={handleTechnologyChange}
                  className={`form-control form-control-multi ${errors.technologies ? 'error' : ''}`}
                  size="6"
                >
                  {technologies.map((tech) => (
                    <option key={tech.id} value={tech.id}>
                      {tech.name}
                    </option>
                  ))}
                </select>
                <small className="form-help">Hold Ctrl/Cmd to select multiple technologies</small>
                {errors.technologies && <span className="error-message">{errors.technologies}</span>}
              </div>
            </div>

            {/* Detailed Information */}
            <div className="form-section">
              <h3 className="form-section-title">Detailed Information</h3>

              <div className="form-group">
                <label>Problem Statement</label>
                <textarea
                  name="problem"
                  value={formData.problem}
                  onChange={handleChange}
                  className="form-control"
                  rows="3"
                  placeholder="What problem does this project solve?"
                />
              </div>

              <div className="form-group">
                <label>Solution</label>
                <textarea
                  name="solution"
                  value={formData.solution}
                  onChange={handleChange}
                  className="form-control"
                  rows="3"
                  placeholder="How does your project solve the problem?"
                />
              </div>

              <div className="form-group">
                <label>Expected Impact</label>
                <textarea
                  name="impact"
                  value={formData.impact}
                  onChange={handleChange}
                  className="form-control"
                  rows="3"
                  placeholder="What impact will this project have?"
                />
              </div>
            </div>

            {/* Project Links */}
            <div className="form-section">
              <h3 className="form-section-title">Project Links</h3>

              <div className="form-group">
                <label>GitHub Repository URL</label>
                <input
                  type="url"
                  name="githubUrl"
                  value={formData.githubUrl}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="https://github.com/username/repo"
                />
              </div>

              <div className="form-group">
                <label>Live Demo URL</label>
                <input
                  type="url"
                  name="demoUrl"
                  value={formData.demoUrl}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="https://your-project-demo.com"
                />
              </div>

              <div className="form-group">
                <label>Project Document (PDF)</label>
                <div className="file-upload">
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="file-input"
                    id="document"
                  />
                  <label htmlFor="document" className="file-label">
                    <Upload size={20} />
                    {selectedFile ? selectedFile.name : 'Choose PDF file (max 10MB)'}
                  </label>
                </div>
                {errors.document && <span className="error-message">{errors.document}</span>}
              </div>
            </div>

            {/* Additional Details */}
            <div className="form-section">
              <h3 className="form-section-title">Additional Details</h3>

              <div className="form-group">
                <label>Team Members</label>
                <textarea
                  name="teamMembers"
                  value={formData.teamMembers}
                  onChange={handleChange}
                  className="form-control"
                  rows="2"
                  placeholder="List team members (comma separated)"
                />
              </div>

              <div className="form-group">
                <label>Year of Submission</label>
                <input
                  type="number"
                  name="yearOfSubmission"
                  value={formData.yearOfSubmission}
                  onChange={handleChange}
                  className="form-control"
                  min="2020"
                  max={new Date().getFullYear() + 1}
                />
              </div>
            </div>

            {/* Submit Button */}
            {errors.submit && (
              <div className="alert alert-error">{errors.submit}</div>
            )}

            <div className="form-actions">
              <Button
                type="submit"
                variant="primary"
                loading={loading}
                disabled={loading}
                icon={<Send size={20} />}
              >
                Submit Project
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/dashboard')}
                disabled={loading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ProjectSubmission;
