import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, User, LogOut, LayoutDashboard, Upload, Users } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-text">UCU Innovators Hub</span>
        </Link>

        {/* Desktop Menu */}
        <div className="nav-menu desktop-menu">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/gallery" className="nav-link">Gallery</Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-link">
                <LayoutDashboard size={18} />
                Dashboard
              </Link>

              {user?.role === 'student' && (
                <Link to="/submit-project" className="nav-link">
                  <Upload size={18} />
                  Submit Project
                </Link>
              )}

              {(user?.role === 'supervisor' || user?.role === 'admin') && (
                <Link to="/supervisor" className="nav-link">
                  <Users size={18} />
                  Review Projects
                </Link>
              )}

              {user?.role === 'admin' && (
                <Link to="/admin" className="nav-link">
                  <Users size={18} />
                  Admin Panel
                </Link>
              )}

              <div className="nav-user-menu">
                <Link to="/profile" className="nav-link">
                  <User size={18} />
                  {user?.firstName || 'Profile'}
                </Link>
                <button onClick={handleLogout} className="nav-link logout-btn">
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn btn-primary">Get Started</Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          <Link to="/gallery" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Gallery
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                Dashboard
              </Link>

              {user?.role === 'student' && (
                <Link to="/submit-project" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                  Submit Project
                </Link>
              )}

              {(user?.role === 'supervisor' || user?.role === 'admin') && (
                <Link to="/supervisor" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                  Review Projects
                </Link>
              )}

              {user?.role === 'admin' && (
                <Link to="/admin" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                  Admin Panel
                </Link>
              )}

              <Link to="/profile" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                Profile
              </Link>
              <button onClick={handleLogout} className="mobile-nav-link logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
