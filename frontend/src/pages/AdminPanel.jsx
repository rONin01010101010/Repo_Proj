import { useState, useEffect } from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import Modal from '../components/common/Modal';
import { Users, TrendingUp, FileText, BarChart3, Eye, Edit, Trash2 } from 'lucide-react';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProjects: 0,
    totalViews: 0,
    approvedProjects: 0,
    pendingProjects: 0
  });
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetchOverviewStats();
  }, []);

  useEffect(() => {
    if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'analytics') {
      fetchAnalytics();
    }
  }, [activeTab]);

  const fetchOverviewStats = async () => {
    try {
      setLoading(true);
      // TODO: Implement analytics API call
      // const response = await analyticsService.getOverview();
      // setStats(response.data);

      // Mock data for now
      setStats({
        totalUsers: 125,
        totalProjects: 78,
        totalViews: 1234,
        approvedProjects: 45,
        pendingProjects: 15
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      // TODO: Implement user management API call
      // const response = await userService.getAllUsers();
      // setUsers(response.data.users);

      // Mock data for now
      setUsers([]);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      // TODO: Implement analytics API calls
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        // TODO: Implement user deletion
        // await userService.deleteUser(userId);
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const handleUpdateUserRole = async (userId, newRole) => {
    try {
      // TODO: Implement role update
      // await userService.updateUserRole(userId, { role: newRole });
      fetchUsers();
    } catch (error) {
      console.error('Error updating user role:', error);
    }
  };

  const renderOverviewTab = () => (
    <div className="admin-overview">
      <div className="stats-grid">
        <Card className="stat-card">
          <div className="stat-icon stat-icon-primary">
            <Users size={32} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-label">Total Users</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon stat-icon-success">
            <FileText size={32} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalProjects}</div>
            <div className="stat-label">Total Projects</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon stat-icon-info">
            <Eye size={32} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalViews}</div>
            <div className="stat-label">Total Views</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon stat-icon-warning">
            <TrendingUp size={32} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.pendingProjects}</div>
            <div className="stat-label">Pending Review</div>
          </div>
        </Card>
      </div>

      <div className="admin-grid">
        <Card title="Quick Stats">
          <div className="stats-list">
            <div className="stat-item">
              <span className="stat-label">Approved Projects</span>
              <span className="stat-value">{stats.approvedProjects}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Pending Projects</span>
              <span className="stat-value">{stats.pendingProjects}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Rejection Rate</span>
              <span className="stat-value">
                {stats.totalProjects > 0
                  ? ((stats.totalProjects - stats.approvedProjects - stats.pendingProjects) / stats.totalProjects * 100).toFixed(1)
                  : 0}%
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Avg Views per Project</span>
              <span className="stat-value">
                {stats.totalProjects > 0
                  ? Math.round(stats.totalViews / stats.totalProjects)
                  : 0}
              </span>
            </div>
          </div>
        </Card>

        <Card title="Platform Activity">
          <div className="activity-placeholder">
            <BarChart3 size={64} className="placeholder-icon" />
            <p>Analytics charts will be displayed here</p>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderUsersTab = () => (
    <div className="admin-users">
      <div className="tab-header">
        <h2>User Management</h2>
        <Button variant="primary" icon={<Users size={18} />}>
          Add User
        </Button>
      </div>

      {users.length === 0 ? (
        <Card>
          <div className="empty-state">
            <Users size={64} className="empty-icon" />
            <h3>No Users Found</h3>
            <p>User management features coming soon</p>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Faculty</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.firstName} {user.lastName}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`badge badge-${user.role === 'admin' ? 'danger' : user.role === 'supervisor' ? 'warning' : 'primary'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{user.faculty}</td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          onClick={() => handleEditUser(user)}
                          className="action-btn"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="action-btn action-btn-danger"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="admin-analytics">
      <h2>Analytics Dashboard</h2>

      <div className="analytics-grid">
        <Card title="Projects by Faculty">
          <div className="chart-placeholder">
            <BarChart3 size={64} className="placeholder-icon" />
            <p>Faculty distribution chart will be displayed here</p>
          </div>
        </Card>

        <Card title="Projects by Category">
          <div className="chart-placeholder">
            <BarChart3 size={64} className="placeholder-icon" />
            <p>Category distribution chart will be displayed here</p>
          </div>
        </Card>

        <Card title="Trending Technologies">
          <div className="chart-placeholder">
            <BarChart3 size={64} className="placeholder-icon" />
            <p>Technology trends chart will be displayed here</p>
          </div>
        </Card>

        <Card title="Projects Timeline">
          <div className="chart-placeholder">
            <BarChart3 size={64} className="placeholder-icon" />
            <p>Timeline chart will be displayed here</p>
          </div>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="admin-panel-page">
      <div className="container">
        <h1 className="page-title">Admin Panel</h1>
        <p className="page-subtitle">Manage users, projects, and monitor platform analytics</p>

        {/* Tabs */}
        <div className="admin-tabs">
          <button
            className={`admin-tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <TrendingUp size={18} />
            Overview
          </button>
          <button
            className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <Users size={18} />
            Users
          </button>
          <button
            className={`admin-tab ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart3 size={18} />
            Analytics
          </button>
        </div>

        {/* Tab Content */}
        {loading ? (
          <Loading text="Loading..." />
        ) : (
          <div className="admin-tab-content">
            {activeTab === 'overview' && renderOverviewTab()}
            {activeTab === 'users' && renderUsersTab()}
            {activeTab === 'analytics' && renderAnalyticsTab()}
          </div>
        )}

        {/* Edit User Modal */}
        <Modal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          title="Edit User"
        >
          <div className="edit-user-form">
            <div className="form-group">
              <label>Role</label>
              <select
                className="form-control"
                value={selectedUser?.role || ''}
                onChange={(e) => handleUpdateUserRole(selectedUser?.id, e.target.value)}
              >
                <option value="student">Student</option>
                <option value="supervisor">Supervisor</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="form-actions">
              <Button variant="primary">Save Changes</Button>
              <Button variant="outline" onClick={() => setShowEditModal(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default AdminPanel;
