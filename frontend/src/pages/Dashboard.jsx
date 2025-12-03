import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { projectService } from '../services/projectService';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import { Plus, Eye, FileText, CheckCircle, Clock, XCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    pending: 0,
    rejected: 0
  });

  useEffect(() => {
    fetchUserProjects();
  }, []);

  const fetchUserProjects = async () => {
    try {
      setLoading(true);
      const response = await projectService.getUserProjects();
      const userProjects = response.data.projects;
      setProjects(userProjects);

      // Calculate stats
      const stats = {
        total: userProjects.length,
        approved: userProjects.filter(p => p.status === 'approved').length,
        pending: userProjects.filter(p => p.status === 'pending').length,
        rejected: userProjects.filter(p => p.status === 'rejected').length
      };
      setStats(stats);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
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
    return <Loading fullScreen text="Loading dashboard..." />;
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="page-title">Welcome, {user?.firstName}!</h1>
            <p className="page-subtitle">
              {user?.role === 'student'
                ? 'Manage your projects and track their progress'
                : 'Monitor platform activity and approve projects'}
            </p>
          </div>
          {user?.role === 'student' && (
            <Link to="/submit-project">
              <Button variant="primary" icon={<Plus size={20} />}>
                Submit New Project
              </Button>
            </Link>
          )}
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <Card className="stat-card">
            <div className="stat-icon stat-icon-primary">
              <FileText size={32} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Projects</div>
            </div>
          </Card>

          <Card className="stat-card">
            <div className="stat-icon stat-icon-success">
              <CheckCircle size={32} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.approved}</div>
              <div className="stat-label">Approved</div>
            </div>
          </Card>

          <Card className="stat-card">
            <div className="stat-icon stat-icon-warning">
              <Clock size={32} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.pending}</div>
              <div className="stat-label">Pending Review</div>
            </div>
          </Card>

          <Card className="stat-card">
            <div className="stat-icon stat-icon-danger">
              <XCircle size={32} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.rejected}</div>
              <div className="stat-label">Rejected</div>
            </div>
          </Card>
        </div>

        {/* Projects List */}
        <Card title="My Projects">
          {projects.length === 0 ? (
            <div className="empty-state">
              <FileText size={64} className="empty-icon" />
              <h3>No Projects Yet</h3>
              <p>Start by submitting your first project!</p>
              {user?.role === 'student' && (
                <Link to="/submit-project">
                  <Button variant="primary">Submit Project</Button>
                </Link>
              )}
            </div>
          ) : (
            <div className="projects-table">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Views</th>
                    <th>Submitted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.id}>
                      <td>{project.title}</td>
                      <td>{project.category?.name || 'N/A'}</td>
                      <td>{getStatusBadge(project.status)}</td>
                      <td>
                        <span className="views-count">
                          <Eye size={16} />
                          {project.views || 0}
                        </span>
                      </td>
                      <td>{new Date(project.createdAt).toLocaleDateString()}</td>
                      <td>
                        <Link to={`/projects/${project.id}`}>
                          <Button variant="outline" size="small">
                            View
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
