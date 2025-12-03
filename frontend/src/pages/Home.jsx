import { Link } from 'react-router-dom';
import { Lightbulb, Users, TrendingUp, Eye } from 'lucide-react';
import Card from '../components/common/Card';

const Home = () => {
  const features = [
    {
      icon: <Lightbulb size={40} />,
      title: 'Showcase Innovations',
      description: 'Share your projects with the university community and potential investors.'
    },
    {
      icon: <Users size={40} />,
      title: 'Collaborate',
      description: 'Connect with fellow innovators across different faculties and departments.'
    },
    {
      icon: <TrendingUp size={40} />,
      title: 'Track Progress',
      description: 'Monitor your projects and see how they perform with real-time analytics.'
    },
    {
      icon: <Eye size={40} />,
      title: 'Public Gallery',
      description: 'Browse approved projects and discover innovative solutions from UCU students.'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to UCU Innovators Hub</h1>
          <p className="hero-subtitle">
            Empowering student innovation at Uganda Christian University
          </p>
          <p className="hero-description">
            A centralized platform to document, showcase, and celebrate student projects,
            research, and innovations across all faculties.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary btn-large">
              Get Started
            </Link>
            <Link to="/gallery" className="btn btn-outline btn-large">
              Explore Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose UCU Innovators Hub?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <Card key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <h2 className="section-title">Platform Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">100+</div>
              <div className="stat-label">Projects Submitted</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5</div>
              <div className="stat-label">Faculties</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">10+</div>
              <div className="stat-label">Categories</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">200+</div>
              <div className="stat-label">Innovators</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Ready to Showcase Your Innovation?</h2>
          <p className="cta-description">
            Join UCU Innovators Hub today and start sharing your projects with the world.
          </p>
          <Link to="/register" className="btn btn-primary btn-large">
            Register Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
