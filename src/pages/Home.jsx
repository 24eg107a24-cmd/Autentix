import React, { useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Reusable step card component using props
function WorkflowStepCard({ stepNumber, phase, title, description }) {
  return (
    <Col md={6} lg={3}>
      <div className="step-card h-100">
        <div className="step-card-header">
          <div className="step-number-badge">{stepNumber}</div>
          <span className="step-tag">{phase}</span>
        </div>
        <h3 className="h6 fw-bold mb-2">{title}</h3>
        <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>
          {description}
        </p>
      </div>
    </Col>
  );
}

const workflowSteps = [
  {
    stepNumber: '01',
    phase: 'Intake',
    title: 'Submit Drive Folder',
    description:
      'Faculty submits the subject-wise Google Drive folder link containing uploaded student course completion certificates.',
  },
  {
    stepNumber: '02',
    phase: 'Queue',
    title: 'Organize Submissions',
    description:
      'Certificate batches are grouped by subject and queued inside the centralized faculty administration portal.',
  },
  {
    stepNumber: '03',
    phase: 'Validate',
    title: 'Check Names & Codes',
    description:
      'Planned verification modules compare student names with records and inspect available QR or certificate codes.',
  },
  {
    stepNumber: '04',
    phase: 'Review',
    title: 'Faculty Oversight',
    description:
      'Faculty reviews clear status labels and focuses manual inspection only on mismatched or flagged entries.',
  },
];

const benefits = [
  {
    title: 'Centralized Academic Records',
    description:
      'Manage subject-wise Google Drive submissions and student certificate tracking records in a single structured university workspace.',
    iconClass: 'benefit-icon-navy',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <line x1="9" y1="8" x2="16" y2="8" />
        <line x1="9" y1="12" x2="14" y2="12" />
      </svg>
    ),
  },
  {
    title: 'Reduced Manual Workload',
    description:
      'Eliminate repetitive file-by-file checking by surfacing clear verification statuses and highlighting only records that require manual review.',
    iconClass: 'benefit-icon-teal',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    title: 'MERN-Ready Architecture',
    description:
      'Engineered with modular React.js and Bootstrap components so Node.js, Express.js, and MongoDB verification services can connect cleanly.',
    iconClass: 'benefit-icon-blue',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
];

// Simple deterministic pattern for the CSS QR block
const QR_PATTERN = [1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1];

function Home() {
  useEffect(() => {
    document.title = 'AUTHENTIX | Certificate Verification Portal';
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <Container className="hero-inner">
          <Row className="align-items-center g-5">
            <Col lg={7}>
              <div className="hero-brand-pill">
                <span className="hero-pill-dot" aria-hidden="true" />
                <span>AUTHENTIX &bull; Faculty Administration Portal</span>
              </div>

              <h1 className="hero-title display-5 mb-3">
                Certificate Verification Portal
              </h1>

              <p className="hero-subtitle mb-3">
                A Centralized Platform for Student Certificate Verification
              </p>

              <p className="hero-description mb-4">
                AUTHENTIX streamlines how university faculty collect, organize, and review student
                course completion certificates. Submit subject-wise Google Drive folders, monitor
                structured verification statuses, and quickly identify entries needing manual
                academic attention.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Button as={Link} to="/signin" size="lg" className="btn-teal px-4">
                  Faculty Login
                </Button>
                <Button as={Link} to="/about" size="lg" className="btn-outline-hero px-4">
                  About the System
                </Button>
              </div>

              <div className="hero-meta-strip">
                <div className="hero-meta-item">
                  <span className="hero-meta-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </span>
                  <span>Formal Faculty Workflow</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                  </span>
                  <span>Drive Folder Submissions</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 11 12 14 22 4" />
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                    </svg>
                  </span>
                  <span>Clear Review Flagging</span>
                </div>
              </div>
            </Col>

            {/* Right-side CSS Certificate Verification Visual */}
            <Col lg={5}>
              <div className="cert-visual-stage" aria-label="Certificate verification preview illustration">
                <div className="cert-backdrop-card" aria-hidden="true" />

                <div className="cert-main-card">
                  <div className="cert-top-bar">
                    <span className="cert-issuer-tag">Academic Certificate Preview</span>
                    <span className="cert-verified-pill">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Verified (Demo)
                    </span>
                  </div>

                  <div className="cert-body-frame">
                    <div className="cert-doc-label">Course Completion Record</div>
                    <div className="cert-doc-title">Machine Learning Foundations</div>
                    <div className="cert-placeholder-line medium" />
                    <div className="cert-placeholder-line short" />

                    <div className="cert-footer-row">
                      <div className="d-flex align-items-center gap-2">
                        <div className="cert-qr-box" aria-hidden="true">
                          {QR_PATTERN.map((cell, idx) => (
                            <span
                              key={idx}
                              className={`cert-qr-cell ${cell === 0 ? 'light' : ''}`}
                            />
                          ))}
                        </div>
                        <div className="small lh-sm">
                          <div className="fw-bold" style={{ color: 'var(--navy)', fontSize: '0.76rem' }}>
                            QR / Code Slot
                          </div>
                          <div style={{ color: 'var(--text-secondary)', fontSize: '0.7rem' }}>
                            ID: AX-2026-0418
                          </div>
                        </div>
                      </div>

                      <div className="cert-seal" aria-hidden="true">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          <polyline points="9 12 11 14 15 10" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="cert-checklist">
                    <div className="cert-check-row">
                      <span className="cert-check-label">
                        <span style={{ color: '#16a34a' }}>&#9679;</span>
                        Student Name Check
                      </span>
                      <span className="cert-check-status">Matched</span>
                    </div>
                    <div className="cert-check-row">
                      <span className="cert-check-label">
                        <span style={{ color: 'var(--primary-blue)' }}>&#9679;</span>
                        Verification Code Check
                      </span>
                      <span className="cert-check-status blue">Code Detected</span>
                    </div>
                    <div className="cert-check-row">
                      <span className="cert-check-label">
                        <span style={{ color: 'var(--accent-teal)' }}>&#9679;</span>
                        Faculty Review Status
                      </span>
                      <span className="cert-check-status">Portal Ready</span>
                    </div>
                  </div>
                </div>

                <div className="cert-floating-badge">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#42A6A0" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span>Structured Verification Prototype</span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* How AUTHENTIX Works — Pale Blue Section */}
      <section className="section-pale py-5">
        <Container className="py-2">
          <div className="text-center mb-5">
            <span className="section-eyebrow">Workflow Overview</span>
            <h2 className="section-heading h2 mb-2">How AUTHENTIX Works</h2>
            <p className="section-subtitle mx-auto mb-0">
              A disciplined four-step verification process designed for university faculty managing
              subject-level online course certificates.
            </p>
            <div className="section-divider" />
          </div>

          <Row className="g-4">
            {workflowSteps.map((step) => (
              <WorkflowStepCard
                key={step.stepNumber}
                stepNumber={step.stepNumber}
                phase={step.phase}
                title={step.title}
                description={step.description}
              />
            ))}
          </Row>
        </Container>
      </section>

      {/* Project Benefits — Light Grey-Blue Section */}
      <section className="section-light py-5">
        <Container className="py-2">
          <div className="text-center mb-5">
            <span className="section-eyebrow">Academic Value</span>
            <h2 className="section-heading h2 mb-2">Project Benefits</h2>
            <p className="section-subtitle mx-auto mb-0">
              Purpose-built for academic departments seeking transparent, consistent, and scalable
              certificate oversight.
            </p>
            <div className="section-divider" />
          </div>

          <Row className="g-4 mb-4">
            {benefits.map((benefit) => (
              <Col md={4} key={benefit.title}>
                <div className="benefit-card">
                  <div className={`benefit-icon-box ${benefit.iconClass}`}>
                    {benefit.icon}
                  </div>
                  <h3 className="h5 fw-bold mb-2">{benefit.title}</h3>
                  <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>
                    {benefit.description}
                  </p>
                </div>
              </Col>
            ))}
          </Row>

          <div className="home-prototype-banner d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mt-4">
            <div className="small" style={{ color: 'var(--navy)' }}>
              <strong>Prototype Notice:</strong> This application currently serves as the responsive
              frontend interface built with React.js and Bootstrap. Live Google Drive scanning, QR
              extraction, and backend database verification will be integrated in the next phase.
            </div>
            <div className="flex-shrink-0">
              <Button as={Link} to="/signin" size="sm" className="btn-navy px-3 py-2">
                Preview Dashboard
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Home;
