import React from 'react';
import { Breadcrumb, Container, Row, Col, Button, Form } from 'react-bootstrap';

const Home = () => {
  return (
    <div className="mx-3 my-3">
      {/* Breadcrumb */}
      <Breadcrumb>
        <Breadcrumb.Item active>Home</Breadcrumb.Item>
      </Breadcrumb>

      {/* Hero Section */}
      <section className="hero text-white text-center d-flex align-items-center justify-content-center mb-5">
        <Container>
          <h1 className="display-4 fw-bold">Poultry Farm Tracker</h1>
          <p className="lead">Efficiently monitor, manage, and optimize your poultry farm operations.</p>
          <Button variant="secondary" size="lg">Get Started</Button>
        </Container>
      </section>

      {/* Features Section */}
      <section id="features" className="mb-5">
        <Container>
          <h2 className="text-center mb-4">Features</h2>
          <Row className="text-center g-4">
            <Col md={4}>
              <div className="feature-icon mb-2">🐔</div>
              <h5>Bird Tracking</h5>
              <p>Monitor each bird's growth, health, and feed efficiently.</p>
            </Col>
            <Col md={4}>
              <div className="feature-icon mb-2">🔔</div>
              <h5>Alerts & Notifications</h5>
              <p>Receive timely alerts for vaccinations, feed schedules, and more.</p>
            </Col>
          </Row>
        </Container>
      </section>
      {/* Custom Styles */}
      <style jsx>{`
        :root {
          --primary-color: #6a0dad;
          --secondary-color: #9b59b6;
          --accent-color: #d6b3ff;
        }
        .hero {
          background: url('https://images.unsplash.com/photo-1571066816321-8e476b6a01b6') no-repeat center center;
          background-size: cover;
          min-height: 400px;
          position: relative;
        }
        .hero::after {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(106, 13, 173, 0.6);
        }
        .hero > .container {
          position: relative;
          z-index: 2;
        }
        .feature-icon {
          font-size: 3rem;
          color: var(--primary-color);
        }
        .bg-light-violet {
          background-color: #f3e5ff;
        }
        .btn-secondary {
          background-color: var(--secondary-color);
          border: none;
        }
        .btn-secondary:hover {
          background-color: var(--accent-color);
        }
        footer {
          background-color: var(--primary-color);
        }
      `}</style>
    </div>
  );
};

export default Home;

