import React, { useState, useEffect } from 'react';
import { Row, Col, Form, Button, InputGroup, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

function SignIn() {
  const navigate = useNavigate();

  // State for form fields and UI behavior
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formMessage, setFormMessage] = useState('');

  useEffect(() => {
    document.title = 'Faculty Sign In | AUTHENTIX';
  }, []);

  const validateForm = () => {
    const newErrors = {};
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail) {
      newErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(trimmedEmail)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required.';
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormMessage('');

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // Frontend-only demo validation: navigate to Faculty Dashboard
      navigate('/dashboard');
    } else {
      setFormMessage('Please fix the highlighted fields before signing in.');
    }
  };

  return (
    <div className="signin-page">
      <Row className="g-0 w-100 flex-grow-1">
        {/* Left Column — Dark Navy Branding Panel */}
        <Col lg={6} className="signin-brand-panel">
          <div className="signin-geo-circle one" aria-hidden="true" />
          <div className="signin-geo-circle two" aria-hidden="true" />
          <div className="signin-geo-bar" aria-hidden="true" />

          {/* Top Brand */}
          <div className="signin-panel-content">
            <Link to="/" className="d-inline-flex align-items-center gap-3 text-decoration-none text-white mb-5">
              <span className="brand-mark-lg" aria-hidden="true">AX</span>
              <span className="d-flex flex-column lh-1">
                <span className="brand-wordmark fs-4">AUTHENTIX</span>
                <span className="brand-subtitle mt-1">University Administration Portal</span>
              </span>
            </Link>

            <div className="pe-lg-4 mt-lg-4">
              <span
                className="d-inline-block small fw-semibold text-uppercase mb-3"
                style={{ color: '#8ee0db', letterSpacing: '0.1em' }}
              >
                Secure Faculty Workspace
              </span>
              <h1 className="display-6 fw-bold text-white mb-3" style={{ lineHeight: 1.2 }}>
                Faculty Certificate Verification Portal
              </h1>
              <p className="mb-4" style={{ color: 'rgba(232, 241, 248, 0.84)', maxWidth: '480px' }}>
                Access subject-wise Google Drive certificate submissions, review verification status
                summaries, and manage entries that require manual academic inspection.
              </p>

              <div className="d-flex flex-column gap-3" style={{ maxWidth: '460px' }}>
                <div className="signin-feature-item">
                  <span className="signin-feature-icon" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                  </span>
                  <div>
                    <div className="fw-semibold small text-white">Centralized Folder Intake</div>
                    <div className="small" style={{ color: 'rgba(232, 241, 248, 0.72)' }}>
                      Organize online course certificate links by academic subject.
                    </div>
                  </div>
                </div>

                <div className="signin-feature-item">
                  <span className="signin-feature-icon" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                  </span>
                  <div>
                    <div className="fw-semibold small text-white">Structured Status Tracking</div>
                    <div className="small" style={{ color: 'rgba(232, 241, 248, 0.72)' }}>
                      Distinguish verified, pending, mismatched, and flagged records instantly.
                    </div>
                  </div>
                </div>

                <div className="signin-feature-item">
                  <span className="signin-feature-icon" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </span>
                  <div>
                    <div className="fw-semibold small text-white">Designed for University Faculty</div>
                    <div className="small" style={{ color: 'rgba(232, 241, 248, 0.72)' }}>
                      Built as a B.Tech AI MERN Stack Lab administration prototype.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="signin-panel-content pt-4 mt-4 d-flex flex-wrap justify-content-between align-items-center gap-2 small"
            style={{
              borderTop: '1px solid rgba(255, 255, 255, 0.14)',
              color: 'rgba(232, 241, 248, 0.7)',
            }}
          >
            <span>Department of Artificial Intelligence</span>
            <Link to="/about" className="text-decoration-none" style={{ color: '#cbe7e5' }}>
              About the Project &rarr;
            </Link>
          </div>
        </Col>

        {/* Right Column — Light Grey-Blue Form Panel */}
        <Col lg={6} className="signin-form-panel">
          <div className="signin-card">
            <div className="mb-4">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span
                  className="small fw-bold text-uppercase"
                  style={{ color: 'var(--primary-blue)', letterSpacing: '0.08em' }}
                >
                  Portal Access
                </span>
                <span
                  className="badge rounded-pill fw-semibold"
                  style={{
                    backgroundColor: 'var(--pale-blue)',
                    color: 'var(--navy)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.72rem',
                  }}
                >
                  Frontend Demo
                </span>
              </div>
              <h2 className="h3 fw-bold mb-1">Faculty Sign In</h2>
              <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>
                Sign in with your institutional credentials to open the Faculty Dashboard.
              </p>
            </div>

            <div className="signin-demo-note mb-3">
              <strong>Demo Access:</strong> Enter any valid email format and password to preview
              the Faculty Dashboard. Backend authentication is not connected yet.
            </div>

            {formMessage && (
              <Alert variant="danger" className="small py-2 px-3 mb-3">
                {formMessage}
              </Alert>
            )}

            <Form onSubmit={handleSubmit} noValidate>
              <Form.Group className="mb-3" controlId="facultyEmail">
                <Form.Label>Faculty Email Address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="faculty@university.edu"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors({ ...errors, email: '' });
                    }
                  }}
                  isInvalid={Boolean(errors.email)}
                  autoComplete="email"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-4" controlId="facultyPassword">
                <Form.Label>Password</Form.Label>
                <InputGroup hasValidation>
                  <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) {
                        setErrors({ ...errors, password: '' });
                      }
                    }}
                    isInvalid={Boolean(errors.password)}
                    autoComplete="current-password"
                  />
                  <Button
                    variant="outline-secondary"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    style={{ borderColor: '#cbd8e5', color: 'var(--navy)', fontSize: '0.84rem' }}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </Button>
                  <Form.Control.Feedback type="invalid">
                    {errors.password}
                  </Form.Control.Feedback>
                </InputGroup>
              </Form.Group>

              <div className="d-grid mb-3">
                <Button type="submit" className="btn-teal py-2">
                  Sign In
                </Button>
              </div>
            </Form>

            <div
              className="pt-3 mt-2 d-flex justify-content-between align-items-center"
              style={{ borderTop: '1px solid var(--border-color)' }}
            >
              <Link to="/" className="signin-back-link">
                <span aria-hidden="true">&larr;</span>
                <span>Back to Home</span>
              </Link>
              <Link to="/about" className="small text-decoration-none" style={{ color: 'var(--text-secondary)' }}>
                Learn more
              </Link>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default SignIn;
