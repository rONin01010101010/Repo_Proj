import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectService } from '../services/projectService';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Loading from '../components/common/Loading';
import { CheckCircle, XCircle, Clock, Eye, User, Calendar } from 'lucide-react';

const SupervisorDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewAction, setReviewAction] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState('pending');

  useEffect(() => {
    fetchPendingProjects();
  }, [filter]);

  const fetchPendingProjects = async () => {
    try {
      setLoading(true);
      const response = await projectService.getPendingProjects();
      let filteredProjects = response.data.projects;

      // Apply filter
      if (filter !== 'all') {
        filteredProjects = filteredProjects.filter(p => p.status === filter);
      }

      setProjects(filteredProjects);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewClick = (project, action) => {
    setSelectedProject(project);
    setReviewAction(action);
    setShowReviewModal(true);
  };

  const handleReviewSubmit = async () => {
    if (!selectedProject || !reviewAction) return;

    try {
      setSubmitting(true);
      await projectService.updateProjectStatus(selectedProject.id, {
        status: reviewAction,
        reviewComment: reviewComment
      });

      // Refresh projects list
      await fetchPendingProjects();

      // Close modal and reset state
      setShowReviewModal(false);
      setSelectedProject(null);
      setReviewComment('');
      setReviewAction('');
    } catch (error) {
      console.error('Error updating project status:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      approved: { icon: <CheckCircle size={16} />, className: 'badge-success' },
      pending: { icon: <Clock size={16} />, className: 'badge-warning' },
      rejected: { icon: <XCircle size={16} />, className: 'badge-danger' }
    };

    const config = statusConfig[status] || statusConfig.pending;

    return (
      <span className={`badge ${config.className}`}>
        {config.icon}
        {status}
      </span>
    );
  };

  if (loading) {
    return <Loading fullScreen text="Loading projects..." />;
  }

  return (
    <div className="supervisor-dashboard-page">
      <div className="container">
        <h1 className="page-title">Project Review Dashboard</h1>
        <p className="page-subtitle">Review and approve student project submissions</p>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            <Clock size={18} />
            Pending ({projects.filter(p => p.status === 'pending').length})
          </button>
          <button
            className={`filter-tab ${filter === 'approved' ? 'active' : ''}`}
            onClick={() => setFilter('approved')}
          >
            <CheckCircle size={18} />
            Approved ({projects.filter(p => p.status === 'approved').length})
          </button>
          <button
            className={`filter-tab ${filter === 'rejected' ? 'active' : ''}`}
            onClick={() => setFilter('rejected')}
          >
            <XCircle size={18} />
            Rejected ({projects.filter(p => p.status === 'rejected').length})
          </button>
          <button
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Projects ({projects.length})
          </button>
        </div>

        {/* Projects List */}
        {projects.length === 0 ? (
          <Card>
            <div className="empty-state">
              <Clock size={64} className="empty-icon" />
              <h3>No Projects Found</h3>
              <p>There are no projects with status: {filter}</p>
            </div>
          </Card>
        ) : (
          <div className="projects-list">
            {projects.map((project) => (
              <Card key={project.id} className="project-review-card">
                <div className="project-review-header">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-meta">
                      <div className="meta-item">
                        <User size={16} />
                        <span>
                          {project.user?.firstName} {project.user?.lastName}
                        </span>
                      </div>
                      <div className="meta-item">
                        <Calendar size={16} />
                        <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  {getStatusBadge(project.status)}
                </div>

                <p className="project-description">
                  {project.description?.substring(0, 200)}
                  {project.description?.length > 200 ? '...' : ''}
                </p>

                <div className="project-details">
                  <div className="detail-item">
                    <strong>Category:</strong> {project.category?.name}
                  </div>
                  <div className="detail-item">
                    <strong>Faculty:</strong> {project.faculty?.name}
                  </div>
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="detail-item">
                      <strong>Technologies:</strong>
                      <div className="tech-tags">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span key={tech.id} className="tech-tag">
                            {tech.name}
                          </span>
                        ))}
                        {project.technologies.length > 5 && (
                          <span className="tech-tag">+{project.technologies.length - 5}</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="project-actions">
                  <Link to={`/projects/${project.id}`}>
                    <Button variant="outline" icon={<Eye size={18} />}>
                      View Details
                    </Button>
                  </Link>

                  {project.status === 'pending' && (
                    <>
                      <Button
                        variant="success"
                        icon={<CheckCircle size={18} />}
                        onClick={() => handleReviewClick(project, 'approved')}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="danger"
                        icon={<XCircle size={18} />}
                        onClick={() => handleReviewClick(project, 'rejected')}
                      >
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Review Modal */}
        <Modal
          isOpen={showReviewModal}
          onClose={() => setShowReviewModal(false)}
          title={`${reviewAction === 'approved' ? 'Approve' : 'Reject'} Project`}
          footer={
            <div className="modal-actions">
              <Button
                variant="primary"
                onClick={handleReviewSubmit}
                loading={submitting}
                disabled={submitting}
              >
                Confirm {reviewAction === 'approved' ? 'Approval' : 'Rejection'}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowReviewModal(false)}
                disabled={submitting}
              >
                Cancel
              </Button>
            </div>
          }
        >
          <div className="review-modal-content">
            <p>
              Are you sure you want to <strong>{reviewAction}</strong> the project "
              {selectedProject?.title}"?
            </p>

            <div className="form-group">
              <label>Review Comment (Optional)</label>
              <textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="form-control"
                rows="4"
                placeholder="Provide feedback to the student..."
              />
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default SupervisorDashboard;
