import React, { useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const workflowSteps = [
  {
    number: '01',
    title: 'Drive Folder Submission',
    description:
      'Faculty submits the subject-specific Google Drive folder link containing uploaded student course certificates.',
    accentClass: '',
  },
  {
    number: '02',
    title: 'Certificate Identification',
    description:
      'Each file in the batch is parsed to identify the course title, certificate issuer details, and student name.',
    accentClass: 'step-blue',
  },
  {
    number: '03',
    title: 'Name & Code Validation',
    description:
      'Planned backend modules compare names against registered class lists and check QR or verification codes.',
    accentClass: 'step-teal',
  },
  {
    number: '04',
    title: 'Dashboard Review',
    description:
      'Results appear inside the Faculty Dashboard with clear statuses flagging entries requiring manual review.',
    accentClass: '',
  },
];

const technologies = [
  {
    monogram: 'Re',
    name: 'React.js',
    stage: 'Current Frontend',
    cardClass: 'tech-card-frontend',
    pillClass: 'pill-frontend',
    monoBg: '#e0f3f2',
    monoColor: '#216e69',
    description:
      'Component-driven UI library powering all pages, reusable cards, React Router navigation, and interactive state.',
  },
  {
    monogram: 'Bs',
    name: 'Bootstrap 5',
    stage: 'Current Frontend',
    cardClass: 'tech-card-frontend',
    pillClass: 'pill-frontend',
    monoBg: '#e0f3f2',
    monoColor: '#216e69',
    description:
      'Responsive grid system, forms, offcanvas sidebar, tables, and React-Bootstrap components styled with custom CSS.',
  },
  {
    monogram: 'No',
    name: 'Node.js',
    stage: 'Planned Backend',
    cardClass: 'tech-card-backend',
    pillClass: 'pill-backend',
    monoBg: '#e8f1f8',
    monoColor: '#2e6490',
    description:
      'Server-side runtime planned to execute certificate file processing, QR reading, and verification workflows.',
  },
  {
    monogram: 'Ex',
    name: 'Express.js',
    stage: 'Planned Backend',
    cardClass: 'tech-card-backend',
    pillClass: 'pill-backend',
    monoBg: '#e8f1f8',
    monoColor: '#2e6490',
    description:
      'Lightweight web framework planned for REST API endpoints connecting the faculty dashboard to backend services.',
  },
  {
    monogram: 'Md',
    name: 'MongoDB',
    stage: 'Planned Database',
    cardClass: 'tech-card-db',
    pillClass: 'pill-db',
    monoBg: '#e6ecf2',
    monoColor: '#173B5E',
    description:
      'Document database planned for persisting faculty accounts, subject submissions, and certificate review logs.',
  },
  {
    monogram: 'Mg',
    name: 'Mongoose',
    stage: 'Planned Database',
    cardClass: 'tech-card-db',
    pillClass: 'pill-db',
    monoBg: '#e6ecf2',
    monoColor: '#173B5E',
    description:
      'Object data modeling library planned for defining structured academic schemas and database validation rules.',
  },
];

function About() {
  useEffect(() => {
    document.title = 'About | AUTHENTIX';
  }, []);

  return (
    <div>
      {/* Navy-Blue Page Heading Section */}
      <section className="page-banner">
        <Container className="page-banner-inner">
          <span
            className="d-inline-block small fw-bold text-uppercase mb-2"
            style={{ color: '#8ee0db', letterSpacing: '0.1em' }}
          >
            System Documentation &amp; Overview
          </span>
          <h1 className="display-6 fw-bold text-white mb-2">About AUTHENTIX</h1>
          <p className="mb-0" style={{ color: 'rgba(232, 241, 248, 0.85)', maxWidth: '680px' }}>
            Centralized Student Certificate Verification Portal &mdash; developed for B.Tech
            Artificial Intelligence, Web Development with MERN Stack Lab.
          </p>
        </Container>
      </section>

      {/* Section 1 — Pale Blue: Project Overview */}
      <section className="section-pale py-5">
        <Container>
          <div className="about-overview-card p-4 p-md-5">
            <Row className="align-items-center g-4">
              <Col lg={7}>
                <span className="section-eyebrow">Project Overview</span>
                <h2 className="section-heading h3 mb-3">
                  Modernizing Academic Certificate Oversight
                </h2>
                <p className="mb-2" style={{ color: 'var(--text-main)' }}>
                  <strong>AUTHENTIX</strong> is a university faculty administration web application
                  designed to streamline the collection and review of student course completion
                  certificates submitted for academic subjects.
                </p>
                <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>
                  Currently, this repository delivers the responsive frontend portal prototype built
                  with React.js, React Router, and React-Bootstrap. Backend certificate scanning and
                  database integration are planned for the next stage of development.
                </p>
              </Col>

              <Col lg={5}>
                <Row className="g-3">
                  <Col sm={6}>
                    <div className="about-meta-box">
                      <div className="about-meta-label">Program</div>
                      <div className="about-meta-value">B.Tech AI</div>
                    </div>
                  </Col>
                  <Col sm={6}>
                    <div className="about-meta-box">
                      <div className="about-meta-label">Course Lab</div>
                      <div className="about-meta-value">MERN Stack</div>
                    </div>
                  </Col>
                  <Col sm={6}>
                    <div className="about-meta-box">
                      <div className="about-meta-label">Primary Users</div>
                      <div className="about-meta-value">University Faculty</div>
                    </div>
                  </Col>
                  <Col sm={6}>
                    <div className="about-meta-box">
                      <div className="about-meta-label">Current Stage</div>
                      <div className="about-meta-value">Frontend Prototype</div>
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      {/* Section 2 — Light Grey: Existing Problem & Proposed Solution */}
      <section className="section-light py-5">
        <Container className="py-2">
          <div className="text-center mb-4">
            <span className="section-eyebrow">Problem &amp; Approach</span>
            <h2 className="section-heading h3 mb-2">Why AUTHENTIX Is Needed</h2>
            <div className="section-divider" />
          </div>

          <Row className="g-4 mt-2">
            <Col md={6}>
              <div className="comparison-card">
                <div className="comparison-header-problem">
                  <span className="comparison-icon comparison-icon-problem" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                      <line x1="12" y1="9" x2="12" y2="13" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                  </span>
                  <div>
                    <div className="small fw-bold text-uppercase" style={{ color: '#92400e', fontSize: '0.7rem', letterSpacing: '0.07em' }}>
                      Current Challenge
                    </div>
                    <h3 className="h5 fw-bold mb-0" style={{ color: '#78350f' }}>
                      Existing Problem
                    </h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="small mb-3" style={{ color: 'var(--text-secondary)' }}>
                    When online courses are assigned for university subjects, faculty must manually
                    open, read, and verify each submitted certificate file individually.
                  </p>
                  <ul className="small mb-0 ps-3 d-flex flex-column gap-2" style={{ color: 'var(--text-main)' }}>
                    <li>Time-consuming manual review across large student batches.</li>
                    <li>Difficult to track pending, checked, and flagged certificates.</li>
                    <li>Risk of overlooking student name mismatches or missing details.</li>
                    <li>Lack of a unified subject-wise verification dashboard.</li>
                  </ul>
                </div>
              </div>
            </Col>

            <Col md={6}>
              <div className="comparison-card">
                <div className="comparison-header-solution">
                  <span className="comparison-icon comparison-icon-solution" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </span>
                  <div>
                    <div className="small fw-bold text-uppercase" style={{ color: '#216e69', fontSize: '0.7rem', letterSpacing: '0.07em' }}>
                      Platform Design
                    </div>
                    <h3 className="h5 fw-bold mb-0" style={{ color: 'var(--navy)' }}>
                      Proposed Solution
                    </h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="small mb-3" style={{ color: 'var(--text-secondary)' }}>
                    AUTHENTIX centralizes Google Drive folder submissions inside a formal faculty
                    dashboard with structured verification status tracking.
                  </p>
                  <ul className="small mb-0 ps-3 d-flex flex-column gap-2" style={{ color: 'var(--text-main)' }}>
                    <li>Single submission form for subject-wise Google Drive folder links.</li>
                    <li>Planned automated name comparison and QR/code verification.</li>
                    <li>Color-coded badges separating verified and flagged records.</li>
                    <li>Searchable and filterable table to speed up manual oversight.</li>
                  </ul>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Section 3 — Pale Blue: Connected 4-Step Verification Workflow */}
      <section className="section-pale py-5">
        <Container className="py-2">
          <div className="text-center mb-5">
            <span className="section-eyebrow">Planned Pipeline</span>
            <h2 className="section-heading h3 mb-2">Verification Workflow</h2>
            <p className="section-subtitle mx-auto mb-0">
              Four connected stages representing the planned end-to-end verification pipeline once
              backend services are integrated.
            </p>
            <div className="section-divider" />
          </div>

          <Row className="g-4">
            {workflowSteps.map((step, index) => (
              <Col md={6} lg={3} key={step.number} className="workflow-connected-col">
                <div className={`workflow-step-card ${step.accentClass}`}>
                  <div className="step-number-badge mb-3">{step.number}</div>
                  <h3 className="h6 fw-bold mb-2">{step.title}</h3>
                  <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>
                    {step.description}
                  </p>
                </div>
                {index < workflowSteps.length - 1 && (
                  <span className="workflow-connector-arrow" aria-hidden="true" />
                )}
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Section 4 — Light Grey: MERN Stack Technologies */}
      <section className="section-light py-5">
        <Container className="py-2">
          <div className="text-center mb-5">
            <span className="section-eyebrow">Technology Stack</span>
            <h2 className="section-heading h3 mb-2">MERN Technologies</h2>
            <p className="section-subtitle mx-auto mb-0">
              Built strictly using syllabus-aligned web technologies, clearly distinguishing active
              frontend components from planned backend services.
            </p>
            <div className="section-divider" />
          </div>

          <Row className="g-4">
            {technologies.map((tech) => (
              <Col sm={6} lg={4} key={tech.name}>
                <div className={`tech-card ${tech.cardClass}`}>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="tech-monogram"
                        style={{ backgroundColor: tech.monoBg, color: tech.monoColor }}
                        aria-hidden="true"
                      >
                        {tech.monogram}
                      </span>
                      <h3 className="h6 fw-bold mb-0">{tech.name}</h3>
                    </div>
                    <span className={`tech-stage-pill ${tech.pillClass}`}>{tech.stage}</span>
                  </div>
                  <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>
                    {tech.description}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Closing Section — Navy/Blue Project Objective */}
      <section className="about-closing-section">
        <Container>
          <Row className="align-items-center gy-4">
            <Col lg={8}>
              <span
                className="d-inline-block small fw-bold text-uppercase mb-2"
                style={{ color: '#8ee0db', letterSpacing: '0.1em' }}
              >
                Project Objective
              </span>
              <h2 className="h2 fw-bold text-white mb-3">
                Delivering Organized, Reliable Certificate Review for Faculty
              </h2>
              <p className="mb-0" style={{ color: 'rgba(232, 241, 248, 0.88)', maxWidth: '680px' }}>
                AUTHENTIX aims to reduce repetitive faculty workload, bring structure to subject-wise
                certificate submissions, and ensure every academic record can be reviewed accurately,
                transparently, and efficiently across the department.
              </p>
            </Col>
            <Col lg={4} className="text-lg-end">
              <Button as={Link} to="/signin" size="lg" className="btn-teal px-4">
                Access Faculty Portal
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default About;
