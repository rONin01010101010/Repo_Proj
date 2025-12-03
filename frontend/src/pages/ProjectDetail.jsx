import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { projectService } from '../services/projectService';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import {
  Eye,
  Calendar,
  User,
  Building,
  Tag,
  Github,
  FileText,
  MessageSquare,
  Send,
  Edit,
  Trash2
} from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    fetchProjectDetails();
  }, [id]);

  const fetchProjectDetails = async () => {
    try {
      setLoading(true);
      const response = await projectService.getProjectById(id);
      setProject(response.data);
      // TODO: Fetch comments when API is ready
      // const commentsRes = await commentService.getProjectComments(id);
      // setComments(commentsRes.data.comments);
    } catch (error) {
      console.error('Error fetching project:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      setSubmittingComment(true);
      // TODO: Implement comment submission when API is ready
      // await commentService.addComment(id, { content: commentText });
      setCommentText('');
      // Refresh comments
      // await fetchProjectDetails();
    } catch (error) {
      console.error('Error submitting comment:', error);
    } finally {
      setSubmittingComment(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusClass = {
      approved: 'badge-success',
      pending: 'badge-warning',
      rejected: 'badge-danger'
    };
    return <span className={`badge ${statusClass[status]}`}>{status}</span>;
  };

  if (loading) {
    return <Loading fullScreen text="Loading project..." />;
  }

  if (!project) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>Project Not Found</h2>
          <p>The project you're looking for doesn't exist.</p>
          <Link to="/gallery">
            <Button variant="primary">Back to Gallery</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isOwner = user?.id === project.userId;
  const canEdit = isOwner || user?.role === 'admin';

  return (
    <div className="project-detail-page">
      <div className="container">
        {/* Header */}
        <div className="project-detail-header">
          <div>
            <h1 className="project-title">{project.title}</h1>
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
              <div className="meta-item">
                <Eye size={16} />
                <span>{project.views || 0} views</span>
              </div>
              <div className="meta-item">{getStatusBadge(project.status)}</div>
            </div>
          </div>

          {canEdit && (
            <div className="project-actions">
              <Button variant="outline" icon={<Edit size={18} />}>
                Edit
              </Button>
              {user?.role === 'admin' && (
                <Button variant="danger" icon={<Trash2 size={18} />}>
                  Delete
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="project-detail-grid">
          {/* Main Content */}
          <div className="project-main-content">
            <Card title="Description">
              <p className="project-description">{project.description}</p>
            </Card>

            {project.problem && (
              <Card title="Problem Statement">
                <p>{project.problem}</p>
              </Card>
            )}

            {project.solution && (
              <Card title="Solution">
                <p>{project.solution}</p>
              </Card>
            )}

            {project.impact && (
              <Card title="Expected Impact">
                <p>{project.impact}</p>
              </Card>
            )}

            {/* Links */}
            {(project.githubUrl || project.demoUrl || project.documentUrl) && (
              <Card title="Project Links">
                <div className="project-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <Github size={20} />
                      View on GitHub
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <Eye size={20} />
                      Live Demo
                    </a>
                  )}
                  {project.documentUrl && (
                    <a
                      href={project.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <FileText size={20} />
                      Documentation
                    </a>
                  )}
                </div>
              </Card>
            )}

            {/* Comments Section */}
            {project.status === 'approved' && (
              <Card
                title={
                  <div className="card-title-with-icon">
                    <MessageSquare size={20} />
                    Comments ({comments.length})
                  </div>
                }
              >
                {isAuthenticated ? (
                  <form onSubmit={handleCommentSubmit} className="comment-form">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Write a comment..."
                      className="comment-input"
                      rows="3"
                    />
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={!commentText.trim() || submittingComment}
                      loading={submittingComment}
                      icon={<Send size={18} />}
                    >
                      Post Comment
                    </Button>
                  </form>
                ) : (
                  <div className="comment-login-prompt">
                    <p>
                      <Link to="/login">Login</Link> to leave a comment
                    </p>
                  </div>
                )}

                <div className="comments-list">
                  {comments.length === 0 ? (
                    <p className="no-comments">No comments yet. Be the first to comment!</p>
                  ) : (
                    comments.map((comment) => (
                      <div key={comment.id} className="comment">
                        <div className="comment-header">
                          <strong>
                            {comment.user.firstName} {comment.user.lastName}
                          </strong>
                          <span className="comment-date">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="comment-content">{comment.content}</p>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="project-sidebar">
            <Card title="Project Details">
              <div className="detail-list">
                <div className="detail-item">
                  <Tag size={16} />
                  <div>
                    <label>Category</label>
                    <p>{project.category?.name || 'N/A'}</p>
                  </div>
                </div>

                <div className="detail-item">
                  <Building size={16} />
                  <div>
                    <label>Faculty</label>
                    <p>{project.faculty?.name || 'N/A'}</p>
                  </div>
                </div>

                {project.yearOfSubmission && (
                  <div className="detail-item">
                    <Calendar size={16} />
                    <div>
                      <label>Year</label>
                      <p>{project.yearOfSubmission}</p>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {project.technologies && project.technologies.length > 0 && (
              <Card title="Technologies Used">
                <div className="technologies-list">
                  {project.technologies.map((tech) => (
                    <span key={tech.id} className="tech-badge">
                      {tech.name}
                    </span>
                  ))}
                </div>
              </Card>
            )}

            {project.teamMembers && (
              <Card title="Team Members">
                <p>{project.teamMembers}</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
